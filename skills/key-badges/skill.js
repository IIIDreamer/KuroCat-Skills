(function () {
  const TEXT = {
    zh: {
      title: '敲键成就徽章墙',
      sub: '今天的每一次敲击，都算一枚勋章',
      keys: '今日击键',
      clicks: '今日点击',
      unlocked: '已解锁',
      next: '下一枚',
      noneNext: '全部解锁，收下这面墙',
      saved: '徽章墙已保存',
      copied: '已复制到剪贴板',
      fail: '保存失败，请重试',
      note: '100% 本地离线 · 只读汇总次数 · 不记录你打了什么字',
      cardTitle: '键鼠成就徽章墙',
    },
    en: {
      title: 'Typing Badge Wall',
      sub: 'Every keystroke today earns a medal',
      keys: 'Keys today',
      clicks: 'Clicks today',
      unlocked: 'Unlocked',
      next: 'Next badge',
      noneNext: 'Full house, take the wall with you',
      saved: 'Badge wall saved',
      copied: 'Copied to clipboard',
      fail: 'Save failed, try again',
      note: '100% local and offline · aggregate counts only · never records what you type',
      cardTitle: 'Keyboard Badge Wall',
    },
  };

  const BADGES = [
    { id: 'hundred', ico: '🐾', zh: '百键起步', en: 'First Hundred', noteZh: '今日击键满 100', noteEn: '100 keys today', target: 100, pick: 'todayKeys' },
    { id: 'thousand', ico: '⌨️', zh: '千键手速', en: 'Thousand Keys', noteZh: '今日击键满 1,000', noteEn: '1,000 keys today', target: 1000, pick: 'todayKeys' },
    { id: 'grind', ico: '⚡', zh: '五千耐力', en: 'Five Thousand', noteZh: '今日击键满 5,000', noteEn: '5,000 keys today', target: 5000, pick: 'todayKeys' },
    { id: 'king', ico: '👑', zh: '万键之王', en: 'Ten-K King', noteZh: '今日击键满 10,000', noteEn: '10,000 keys today', target: 10000, pick: 'todayKeys' },
    { id: 'clicker', ico: '🖱️', zh: '鼠标狂人', en: 'Click Maniac', noteZh: '今日点击满 1,000', noteEn: '1,000 clicks today', target: 1000, pick: 'todayClicks' },
    { id: 'streak7', ico: '🔥', zh: '七日连击', en: 'Seven-Day Streak', noteZh: '连续 7 天有输入记录', noteEn: '7 days in a row', target: 7, pick: 'streakDays' },
    { id: 'total', ico: '🏆', zh: '十万累计', en: 'Hundred-K Total', noteZh: '累计击键满 100,000', noteEn: '100,000 lifetime keys', target: 100000, pick: 'totalKeys' },
    { id: 'weekend', ico: '☕', zh: '周末打工', en: 'Weekend Shift', noteZh: '最近 30 天有周末记录', noteEn: 'A weekend entry in 30 days', target: 1, pick: 'weekendDays' },
  ];

  const state = {
    lang: 'zh',
    todayKeys: 0,
    todayClicks: 0,
    streakDays: 0,
    totalKeys: 0,
    weekendDays: 0,
    history: [],
    catSnap: null,
    catMeta: null,
    live: false,
  };

  function d() {
    return TEXT[state.lang] || TEXT.zh;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function todayIso() {
    const now = new Date();
    const p = (n) => (n < 10 ? '0' + n : '' + n);
    return now.getFullYear() + '-' + p(now.getMonth() + 1) + '-' + p(now.getDate());
  }

  function num(n) {
    const v = Math.max(0, Math.round(n || 0));
    return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function dayKeys(item) {
    if (!item) return 0;
    if (typeof item.totalKeys === 'number') return item.totalKeys;
    if (typeof item.keys === 'number') return item.keys;
    return 0;
  }

  function dayClicks(item) {
    if (!item) return 0;
    if (typeof item.totalClicks === 'number') return item.totalClicks;
    if (typeof item.clicks === 'number') return item.clicks;
    return 0;
  }

  function isoOf(dt) {
    const p = (n) => (n < 10 ? '0' + n : '' + n);
    return dt.getFullYear() + '-' + p(dt.getMonth() + 1) + '-' + p(dt.getDate());
  }

  function computeStreak(history) {
    const map = {};
    if (Array.isArray(history)) {
      for (let i = 0; i < history.length; i++) {
        const h = history[i];
        if (h && h.date) map[h.date] = dayKeys(h);
      }
    }
    map[todayIso()] = Math.max(map[todayIso()] || 0, state.todayKeys);
    let streak = 0;
    const cursor = new Date(todayIso() + 'T00:00:00');
    for (let i = 0; i < 400; i++) {
      const iso = isoOf(cursor);
      if ((map[iso] || 0) > 0) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function computeWeekend(history) {
    if (!Array.isArray(history)) return 0;
    let count = 0;
    for (let i = 0; i < history.length; i++) {
      const iso = String((history[i] && history[i].date) || '');
      if (!iso) continue;
      const dt = new Date(iso + 'T00:00:00');
      const wd = dt.getDay();
      if ((wd === 0 || wd === 6) && dayKeys(history[i]) > 0) count += 1;
    }
    return count;
  }

  function computeTotal(history) {
    let sum = state.todayKeys;
    for (let i = 0; i < history.length; i++) {
      const iso = String((history[i] && history[i].date) || '');
      if (iso === todayIso()) continue;
      sum += dayKeys(history[i]);
    }
    return sum;
  }

  function valueOf(b) {
    return state[b.pick] || 0;
  }

  function renderWall() {
    const wall = $('wall');
    if (!wall) return;
    wall.innerHTML = '';
    let unlocked = 0;
    for (let i = 0; i < BADGES.length; i++) {
      const b = BADGES[i];
      const val = valueOf(b);
      const on = val >= b.target;
      if (on) unlocked += 1;
      const card = document.createElement('div');
      card.className = 'badge ' + (on ? 'on' : 'off');

      const top = document.createElement('div');
      top.className = 'badge-top';
      const ico = document.createElement('span');
      ico.className = 'badge-ico';
      ico.textContent = b.ico;
      const name = document.createElement('span');
      name.className = 'badge-name';
      name.textContent = state.lang === 'zh' ? b.zh : b.en;
      top.append(ico, name);

      const note = document.createElement('p');
      note.className = 'badge-note';
      note.textContent = state.lang === 'zh' ? b.noteZh : b.noteEn;

      const bar = document.createElement('div');
      bar.className = 'badge-bar';
      const fill = document.createElement('i');
      const pct = Math.max(0, Math.min(1, val / b.target)) * 100;
      fill.style.width = pct.toFixed(1) + '%';
      bar.appendChild(fill);

      card.append(top, note, bar);
      wall.appendChild(card);
    }

    const uEl = $('unlocked-count');
    if (uEl) uEl.textContent = unlocked + '/' + BADGES.length;
  }

  function renderProgress() {
    const t = d();
    const nextEl = $('next-text');
    const fillEl = $('bar-fill');
    let best = null;
    for (let i = 0; i < BADGES.length; i++) {
      const b = BADGES[i];
      const val = valueOf(b);
      if (val >= b.target) continue;
      const ratio = val / b.target;
      if (!best || ratio > best.ratio) best = { b: b, val: val, ratio: ratio };
    }
    if (!best) {
      if (nextEl) nextEl.textContent = t.noneNext;
      if (fillEl) fillEl.style.width = '100%';
      return;
    }
    if (nextEl) {
      const name = state.lang === 'zh' ? best.b.zh : best.b.en;
      nextEl.textContent = name + ' · ' + num(best.val) + ' / ' + num(best.b.target);
    }
    if (fillEl) fillEl.style.width = (best.ratio * 100).toFixed(1) + '%';
  }

  function render() {
    const t = d();
    const keysEl = $('today-keys');
    const clicksEl = $('today-clicks');
    if (keysEl) keysEl.textContent = num(state.todayKeys);
    if (clicksEl) clicksEl.textContent = num(state.todayClicks);

    const labels = document.querySelectorAll('.cell span');
    if (labels.length >= 2) {
      labels[0].textContent = t.keys;
      labels[1].textContent = t.clicks;
    }
    const ul = $('lbl-unlocked');
    if (ul) ul.textContent = t.unlocked;
    const nextLb = $('lbl-next');
    if (nextLb) nextLb.textContent = t.next;

    const titleEl = $('title');
    if (titleEl) {
      titleEl.textContent = state.catMeta && state.catMeta.catName
        ? (state.lang === 'zh' ? state.catMeta.catName + ' 的徽章墙' : state.catMeta.catName + "'s Badge Wall")
        : t.title;
    }
    const subEl = $('sub');
    if (subEl) subEl.textContent = t.sub;
    const noteEl = document.querySelector('.note');
    if (noteEl) noteEl.textContent = t.note;
    const pngBtn = $('btn-png');
    if (pngBtn) pngBtn.textContent = state.lang === 'zh' ? '保存徽章墙' : 'Save wall';
    const copyBtn = $('btn-copy');
    if (copyBtn) copyBtn.textContent = state.lang === 'zh' ? '复制到剪贴板' : 'Copy image';

    renderWall();
    renderProgress();
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2600);
  }

  function loadCatImage() {
    return new Promise(function (resolve) {
      if (!state.catSnap) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = state.catSnap;
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  async function buildCard() {
    const t = d();
    const W = 860;
    const H = 820;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#fffdf5');
    bg.addColorStop(0.5, '#fdf6e6');
    bg.addColorStop(1, '#f5e9d4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    roundRect(ctx, 36, 36, W - 72, H - 72, 32);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,116,72,0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#96752f';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('KCS-KEY-BADGES', 72, 92);

    ctx.fillStyle = '#3a2c22';
    ctx.font = '700 40px sans-serif';
    ctx.fillText(t.cardTitle, 72, 146);

    ctx.fillStyle = '#8b7a66';
    ctx.font = '400 19px sans-serif';
    const who = state.catMeta && state.catMeta.catName ? state.catMeta.catName : '';
    ctx.fillText(who ? who + ' · ' + todayIso() : todayIso(), 72, 180);

    const img = await loadCatImage();
    if (img) {
      const box = 190;
      ctx.save();
      roundRect(ctx, W - 72 - box, 96, box, box, 22);
      ctx.clip();
      const scale = Math.min(box / img.width, box / img.height) * 0.92;
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, W - 72 - box + (box - w) / 2, 96 + (box - h) / 2, w, h);
      ctx.restore();
      ctx.strokeStyle = 'rgba(150,116,72,0.14)';
      roundRect(ctx, W - 72 - box, 96, box, box, 22);
      ctx.stroke();
    }

    const stats = [
      { label: t.keys, value: num(state.todayKeys) },
      { label: t.clicks, value: num(state.todayClicks) },
      { label: t.unlocked, value: countUnlocked() + '/' + BADGES.length },
    ];
    for (let i = 0; i < stats.length; i++) {
      const x = 72 + i * 210;
      ctx.fillStyle = '#6b4a1e';
      ctx.font = '700 34px sans-serif';
      ctx.fillText(stats[i].value, x, 262);
      ctx.fillStyle = '#8b7a66';
      ctx.font = '400 17px sans-serif';
      ctx.fillText(stats[i].label, x, 292);
    }

    const gridX = 72;
    const gridY = 330;
    const cellW = 380;
    const cellH = 118;
    for (let i = 0; i < BADGES.length; i++) {
      const b = BADGES[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = gridX + col * (cellW + 20);
      const y = gridY + row * (cellH + 16);
      const on = valueOf(b) >= b.target;

      ctx.fillStyle = on ? '#fff4dc' : '#f4efe6';
      roundRect(ctx, x, y, cellW, cellH, 18);
      ctx.fill();
      ctx.strokeStyle = on ? 'rgba(200,149,47,0.42)' : 'rgba(150,116,72,0.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.globalAlpha = on ? 1 : 0.55;
      ctx.font = '700 30px sans-serif';
      ctx.fillStyle = '#3a2c22';
      ctx.fillText(b.ico, x + 18, y + 44);
      ctx.font = '700 20px sans-serif';
      ctx.fillText(state.lang === 'zh' ? b.zh : b.en, x + 60, y + 40);
      ctx.font = '400 15px sans-serif';
      ctx.fillStyle = '#8b7a66';
      ctx.fillText(state.lang === 'zh' ? b.noteZh : b.noteEn, x + 60, y + 66);
      ctx.globalAlpha = 1;

      const pct = Math.max(0, Math.min(1, valueOf(b) / b.target));
      ctx.fillStyle = 'rgba(150,116,72,0.16)';
      roundRect(ctx, x + 18, y + 86, cellW - 36, 8, 4);
      ctx.fill();
      ctx.fillStyle = on ? '#c8952f' : '#c8b394';
      roundRect(ctx, x + 18, y + 86, (cellW - 36) * pct, 8, 4);
      ctx.fill();
    }

    ctx.fillStyle = '#a2917a';
    ctx.font = '400 15px sans-serif';
    ctx.fillText(t.note, 72, H - 58);
    ctx.textAlign = 'right';
    ctx.fillText('KuroCat Skills · MIT', W - 72, H - 58);
    ctx.textAlign = 'left';

    return canvas.toDataURL('image/png');
  }

  function countUnlocked() {
    let n = 0;
    for (let i = 0; i < BADGES.length; i++) {
      if (valueOf(BADGES[i]) >= BADGES[i].target) n += 1;
    }
    return n;
  }

  function fileName() {
    return 'kurocat-badges-' + todayIso() + '.png';
  }

  async function onSave() {
    const t = d();
    try {
      const dataUrl = await buildCard();
      if (window.KuroSkill && window.KuroSkill.image && typeof window.KuroSkill.image.savePng === 'function') {
        await window.KuroSkill.image.savePng(dataUrl, fileName());
      }
      showToast(t.saved);
    } catch (e) {
      showToast(t.fail);
    }
  }

  async function onCopy() {
    const t = d();
    try {
      const dataUrl = await buildCard();
      if (window.KuroSkill && window.KuroSkill.image && typeof window.KuroSkill.image.copyPng === 'function') {
        await window.KuroSkill.image.copyPng(dataUrl);
      }
      showToast(t.copied);
    } catch (e) {
      showToast(t.fail);
    }
  }

  function applyLiveDay(day) {
    if (!day) return;
    state.todayKeys = dayKeys(day);
    state.todayClicks = dayClicks(day);
    state.streakDays = computeStreak(state.history);
    state.totalKeys = computeTotal(state.history);
    state.weekendDays = computeWeekend(state.history);
    render();
  }

  async function init() {
    const api = window.KuroSkill;
    const pngBtn = $('btn-png');
    if (pngBtn) pngBtn.addEventListener('click', onSave);
    const copyBtn = $('btn-copy');
    if (copyBtn) copyBtn.addEventListener('click', onCopy);

    if (!api) {
      state.todayKeys = 4200;
      state.todayClicks = 860;
      state.streakDays = 5;
      state.totalKeys = 92000;
      state.weekendDays = 3;
      state.history = [];
      render();
      return;
    }

    try {
      if (typeof api.ready === 'function') {
        const info = await api.ready();
        if (info && typeof info.locale === 'string') {
          state.lang = info.locale.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
        }
        if (info && info.petMeta) state.catMeta = info.petMeta;
      }
    } catch (e) {}

    try {
      if (api.pet && typeof api.pet.getMeta === 'function') {
        const meta = await api.pet.getMeta();
        if (meta) {
          state.catMeta = meta;
          if (typeof meta.locale === 'string') {
            state.lang = meta.locale.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
          }
        }
      }
    } catch (e) {}

    try {
      if (api.pet && typeof api.pet.captureSnapshot === 'function') {
        const snap = await api.pet.captureSnapshot();
        if (snap && snap.dataUrl) {
          state.catSnap = snap.dataUrl;
          const img = $('cat-snap');
          const fb = $('cat-fallback');
          if (img) {
            img.src = snap.dataUrl;
            img.hidden = false;
          }
          if (fb) fb.hidden = true;
        }
      }
    } catch (e) {}

    try {
      if (api.activity) {
        const day = typeof api.activity.getDay === 'function' ? await api.activity.getDay(todayIso()) : null;
        const hist = typeof api.activity.getHistory === 'function' ? await api.activity.getHistory(90) : null;
        if (Array.isArray(hist)) state.history = hist;
        applyLiveDay(day || { date: todayIso(), totalKeys: 0, totalClicks: 0 });
      }
    } catch (e) {
      applyLiveDay({ date: todayIso(), totalKeys: 0, totalClicks: 0 });
    }

    if (api.on) {
      try {
        api.on('activity-tick', function (liveDay) {
          if (liveDay && (!liveDay.date || liveDay.date === todayIso())) {
            applyLiveDay(liveDay);
          }
        });
        api.on('pet-changed', function () {
          syncSnapshot();
        });
      } catch (e) {}
    }

    render();
  }

  async function syncSnapshot() {
    const api = window.KuroSkill;
    if (!api || !api.pet || typeof api.pet.captureSnapshot !== 'function') return;
    try {
      const snap = await api.pet.captureSnapshot();
      if (snap && snap.dataUrl) {
        state.catSnap = snap.dataUrl;
        const img = $('cat-snap');
        const fb = $('cat-fallback');
        if (img) {
          img.src = snap.dataUrl;
          img.hidden = false;
        }
        if (fb) fb.hidden = true;
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
