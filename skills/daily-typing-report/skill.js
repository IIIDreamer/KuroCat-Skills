(function () {
  'use strict';

  var THEMES = {
    lavender: {
      bg1: '#fbf9ff',
      bg2: '#f4eefc',
      bg3: '#e1d3f5',
      textMain: '#2a223a',
      textMuted: '#766c8c',
      accentPrimary: '#4e3b7a',
      lineKeys: '#5b4398',
      lineKeysFillTop: 'rgba(91, 67, 152, 0.18)',
      lineKeysFillBottom: 'rgba(91, 67, 152, 0.01)',
      lineClicks: '#2b9a92',
      pillBg: '#dfd3f6',
      pillText: '#563f8b',
      cardBg: 'rgba(255, 255, 255, 0.90)',
      cardBorder: 'rgba(169, 148, 214, 0.30)',
      chartBg: 'rgba(255, 255, 255, 0.78)',
      gridLine: 'rgba(128, 110, 168, 0.18)',
      clockBg: 'rgba(43, 154, 146, 0.15)',
      clockText: '#227c75',
      brandFill: '#33254b'
    },
    cream: {
      bg1: '#fffdf8',
      bg2: '#fcf5e8',
      bg3: '#f2e2c7',
      textMain: '#35281c',
      textMuted: '#84705d',
      accentPrimary: '#6b4423',
      lineKeys: '#b86228',
      lineKeysFillTop: 'rgba(184, 98, 40, 0.17)',
      lineKeysFillBottom: 'rgba(184, 98, 40, 0.01)',
      lineClicks: '#2e8b82',
      pillBg: '#f2dec2',
      pillText: '#7e4b22',
      cardBg: 'rgba(255, 255, 255, 0.88)',
      cardBorder: 'rgba(201, 162, 112, 0.30)',
      chartBg: 'rgba(255, 255, 255, 0.78)',
      gridLine: 'rgba(160, 128, 92, 0.18)',
      clockBg: 'rgba(46, 139, 130, 0.14)',
      clockText: '#236e66',
      brandFill: '#45301f'
    },
    midnight: {
      bg1: '#201e2f',
      bg2: '#171522',
      bg3: '#100f18',
      textMain: '#f4f1fc',
      textMuted: '#9d94b8',
      accentPrimary: '#e4d8ff',
      lineKeys: '#a78bfa',
      lineKeysFillTop: 'rgba(167, 139, 250, 0.24)',
      lineKeysFillBottom: 'rgba(167, 139, 250, 0.01)',
      lineClicks: '#45d1c6',
      pillBg: 'rgba(167, 139, 250, 0.22)',
      pillText: '#dfd2ff',
      cardBg: 'rgba(255, 255, 255, 0.07)',
      cardBorder: 'rgba(188, 170, 240, 0.20)',
      chartBg: 'rgba(255, 255, 255, 0.06)',
      gridLine: 'rgba(190, 178, 224, 0.14)',
      clockBg: 'rgba(69, 209, 198, 0.18)',
      clockText: '#6de6dc',
      brandFill: '#f4f1fc'
    }
  };

  var I18N = {
    zh: {
      title: '今日打字战绩',
      titleHistory: '历史打字战绩',
      keys: '按键次数',
      clicks: '鼠标点击',
      curveTitle: '效率曲线 · 每小时',
      rankFmt: '第 {n} 名',
      rankNew: '第 1 名 · 历史新高',
      rankSolo: '第 1 名',
      rankTitle: '近 90 天个人榜（本地历史）',
      clockedOutFmt: '已下班 {t}',
      btnClockOut: '手动下班打卡',
      btnClockedOut: '已下班 {t} ✓（点此撤销）',
      scheduleOff: '下班提醒：关',
      scheduleOn: '下班时间 {t}',
      lblEnable: '开启每日下班提醒',
      lblTime: '下班时间',
      lblAutoOpen: '到点自动弹出今日战绩',
      copyImg: '复制战绩图',
      saveImg: '保存高清 PNG',
      openSource: '查看开源代码 ↗',
      privacy: '🔒 纯本地统计 · 输密码自动暂停',
      pausedBanner: '统计开关已暂停，请在右键菜单「互动」中重新开启此技能。',
      poseExhausted: '累瘫',
      poseCurrent: '实时',
      poseHappy: '开心',
      demoOn: '示例预览',
      demoBtnShow: '预览示例曲线',
      demoBtnExit: '返回真实数据',
      copiedOk: '战绩图已复制到剪贴板，可直接粘贴分享！',
      savedOk: '高清战绩图已保存：{path}',
      clockOutOk: '已打卡下班（{t}），辛苦啦！',
      clockOutUndo: '已撤销今日下班打卡',
      hourReadout: '{h}:00 · 按键 {k} · 点击 {c}',
      quotes: {
        idle: [
          '今天也在认真摸鱼，猫咪先睡一觉。',
          '键盘还凉着呢，猫猫等你开第一行字。',
          '风平浪静的一天，小猫决定先打个盹。'
        ],
        light: [
          '手感刚好，不急不躁，猫咪陪你慢慢敲。',
          '今日主打一个优雅输出，拒绝内耗。',
          '节奏稳稳的，猫猫给你点个赞。'
        ],
        heavy: [
          '键盘还撑得住，猫咪先累瘫了。',
          '今天的键盘冒着微光，猫爪已经敲到发烫。',
          '高效搬砖的一天，建议给自己加顿好的！'
        ],
        extreme: [
          '键盘差点冒火星，猫咪已经彻底累瘫了。',
          '今日手速封神，快给小猫加一根龙虾猫条！',
          '纯正打工人天花板，猫猫申请提前下班。'
        ],
        night: [
          '深夜还在敲？猫咪已经替你困到闭眼了。',
          '熬夜战神上线，但猫猫提醒你早点休息。'
        ]
      }
    },
    en: {
      title: 'Daily Typing Report',
      titleHistory: 'Typing History Report',
      keys: 'Keystrokes',
      clicks: 'Mouse Clicks',
      curveTitle: 'Efficiency Curve · Hourly',
      rankFmt: 'Rank #{n}',
      rankNew: 'Rank #1 · Personal Best',
      rankSolo: 'Rank #1',
      rankTitle: '90-Day Personal Leaderboard (Local)',
      clockedOutFmt: 'Off work {t}',
      btnClockOut: 'Clock Out Now',
      btnClockedOut: 'Clocked out {t} ✓ (Undo)',
      scheduleOff: 'Clock-out alert: Off',
      scheduleOn: 'Clock out {t}',
      lblEnable: 'Daily clock-out reminder',
      lblTime: 'Clock-out time',
      lblAutoOpen: 'Auto-open report at clock-out',
      copyImg: 'Copy Poster',
      saveImg: 'Save HD PNG',
      openSource: 'Source Code ↗',
      privacy: '🔒 100% Local · Pauses on passwords',
      pausedBanner: 'Tracking is paused. Re-enable this skill under Interact menu.',
      poseExhausted: 'Tired',
      poseCurrent: 'Live',
      poseHappy: 'Happy',
      demoOn: 'Demo Preview',
      demoBtnShow: 'Preview Demo',
      demoBtnExit: 'Back to Real Data',
      copiedOk: 'Report card copied to clipboard!',
      savedOk: 'Saved HD poster: {path}',
      clockOutOk: 'Clocked out at {t}. Great work today!',
      clockOutUndo: 'Clock-out mark cleared',
      hourReadout: '{h}:00 · {k} keys · {c} clicks',
      quotes: {
        idle: [
          'Quiet keyboard today. The cat is enjoying a peaceful nap.',
          'Waiting for your first burst of inspiration.'
        ],
        light: [
          'Smooth and steady rhythm—your cat approves.',
          'Calm focus, clean output, happy paws.'
        ],
        heavy: [
          'The keyboard survived, but your cat is completely wiped out.',
          'Solid hustle today. Time to stretch those paws!'
        ],
        extreme: [
          'Sparks flew off the keyboard—your cat earned extra treats!',
          'Peak keyboard warrior mode unlocked today.'
        ],
        night: [
          'Late-night typing shift? Your cat is already half asleep.',
          'Midnight grind detected—don’t forget to rest!'
        ]
      }
    }
  };

  var DEMO_DAY = {
    date: '',
    totalKeys: 18091,
    totalClicks: 2030,
    hourlyKeys: [0, 0, 0, 0, 0, 0, 0, 0, 120, 460, 3080, 3680, 2760, 2410, 1340, 2240, 1180, 821, 0, 0, 0, 0, 0, 0],
    hourlyClicks: [0, 0, 0, 0, 0, 0, 0, 0, 22, 65, 365, 290, 255, 210, 175, 238, 225, 185, 0, 0, 0, 0, 0, 0],
    peakHour: 11,
    clockOutAt: '18:00',
    personalRank: 1,
    personalRankTotalDays: 14,
    bestKeys: 18091,
    isNewRecord: true,
    streakDays: 5,
    trackingEnabled: true
  };

  var state = {
    lang: 'zh',
    theme: 'lavender',
    pose: 'exhausted',
    todayDate: '',
    selectedDate: '',
    day: null,
    history: [],
    workday: { enabled: false, clockOutTime: '18:00', autoOpen: false },
    catSnapshotUrl: '',
    catMeta: { breed: 'black', name: 'KuroCat', renderMode: '3d' },
    demoMode: false,
    quoteIndex: 0,
    hoverHour: -1,
    toastTimer: null,
    isLiveHost: false
  };

  function $(id) {
    return document.getElementById(id);
  }

  function dict() {
    return state.lang === 'zh' ? I18N.zh : I18N.en;
  }

  function fmt(tpl, map) {
    var out = tpl;
    for (var k in map) {
      if (Object.prototype.hasOwnProperty.call(map, k)) {
        out = out.split('{' + k + '}').join(String(map[k]));
      }
    }
    return out;
  }

  function formatNumber(n) {
    var num = Math.max(0, Math.round(Number(n) || 0));
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function todayIsoLocal() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function shiftIsoDate(iso, deltaDays) {
    var parts = iso.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + deltaDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function activeDayData() {
    if (state.demoMode) {
      return {
        date: state.selectedDate || state.todayDate || todayIsoLocal(),
        totalKeys: DEMO_DAY.totalKeys,
        totalClicks: DEMO_DAY.totalClicks,
        hourlyKeys: DEMO_DAY.hourlyKeys.slice(),
        hourlyClicks: DEMO_DAY.hourlyClicks.slice(),
        peakHour: DEMO_DAY.peakHour,
        clockOutAt: DEMO_DAY.clockOutAt,
        personalRank: DEMO_DAY.personalRank,
        personalRankTotalDays: DEMO_DAY.personalRankTotalDays,
        bestKeys: DEMO_DAY.bestKeys,
        isNewRecord: DEMO_DAY.isNewRecord,
        streakDays: DEMO_DAY.streakDays,
        trackingEnabled: true
      };
    }
    if (state.day) return state.day;
    return {
      date: state.selectedDate || todayIsoLocal(),
      totalKeys: 0,
      totalClicks: 0,
      hourlyKeys: new Array(24).fill(0),
      hourlyClicks: new Array(24).fill(0),
      peakHour: 0,
      clockOutAt: null,
      personalRank: 1,
      personalRankTotalDays: 1,
      bestKeys: 0,
      isNewRecord: false,
      streakDays: 0,
      trackingEnabled: true
    };
  }

  function pickQuotePool(day) {
    var q = dict().quotes;
    var lateKeys = 0;
    for (var h = 0; h <= 4; h++) {
      lateKeys += Number(day.hourlyKeys[h] || 0);
    }
    if (lateKeys >= 400 && lateKeys > day.totalKeys * 0.25) {
      return q.night;
    }
    if (day.totalKeys >= 22000) return q.extreme;
    if (day.totalKeys >= 5000) return q.heavy;
    if (day.totalKeys >= 300) return q.light;
    return q.idle;
  }

  function currentQuoteText(day) {
    var pool = pickQuotePool(day);
    return pool[state.quoteIndex % pool.length];
  }

  function showToast(msg) {
    var el = $('toast-bar');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2800);
  }

  function renderFallbackCatSvg() {
    var wrap = $('cat-fallback-art');
    if (!wrap) return;
    wrap.innerHTML =
      '<svg viewBox="0 0 280 175" width="240" height="150" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="28" y="114" width="224" height="44" rx="14" fill="#f7eedd" stroke="#dccbb1" stroke-width="2.5"/>' +
      '<rect x="44" y="123" width="24" height="12" rx="4" fill="#c7b2e8"/>' +
      '<rect x="74" y="123" width="20" height="12" rx="4" fill="#fffaf0"/>' +
      '<rect x="100" y="123" width="20" height="12" rx="4" fill="#fffaf0"/>' +
      '<rect x="126" y="123" width="20" height="12" rx="4" fill="#fffaf0"/>' +
      '<rect x="152" y="123" width="20" height="12" rx="4" fill="#fffaf0"/>' +
      '<rect x="178" y="123" width="20" height="12" rx="4" fill="#fffaf0"/>' +
      '<rect x="204" y="123" width="32" height="12" rx="4" fill="#c7b2e8"/>' +
      '<rect x="86" y="140" width="96" height="11" rx="4.5" fill="#bca4e6"/>' +
      '<path d="M196 105C228 96 244 106 246 121C248 134 235 138 225 132" stroke="#393242" stroke-width="14" stroke-linecap="round"/>' +
      '<ellipse cx="152" cy="94" rx="64" ry="38" fill="#3a3344"/>' +
      '<path d="M74 68L68 32C67 26 75 23 79 27L103 48Z" fill="#3a3344"/>' +
      '<path d="M77 61L74 39L93 52Z" fill="#d9b2e5"/>' +
      '<path d="M142 52L166 24C171 19 179 23 178 30L172 68Z" fill="#3a3344"/>' +
      '<path d="M149 52L169 32L166 59Z" fill="#d9b2e5"/>' +
      '<ellipse cx="122" cy="84" rx="52" ry="38" fill="#433b4e"/>' +
      '<path d="M98 89C104 95 113 95 119 89" stroke="#1f1a28" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M129 89C135 95 144 95 150 89" stroke="#1f1a28" stroke-width="3.6" stroke-linecap="round"/>' +
      '<ellipse cx="124" cy="96" rx="4.5" ry="3" fill="#e59db8"/>' +
      '<ellipse cx="82" cy="119" rx="16" ry="12" fill="#3a3344"/>' +
      '<ellipse cx="164" cy="119" rx="16" ry="12" fill="#3a3344"/>' +
      '<path d="M62 88H76M64 96H77M169 88H183M168 96H181" stroke="#c8bcd9" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>';
  }

  function applyStaticLabels() {
    var d = dict();
    var day = activeDayData();
    var isToday = (day.date === state.todayDate);
    $('hero-title').textContent = isToday ? d.title : d.titleHistory;
    $('label-keys').textContent = d.keys;
    $('label-clicks').textContent = d.clicks;
    $('chart-title').textContent = d.curveTitle;
    $('legend-keys').textContent = d.keys;
    $('legend-clicks').textContent = d.clicks;
    $('lb-title').textContent = d.rankTitle;
    $('lbl-workday-enable').textContent = d.lblEnable;
    $('lbl-workday-time').textContent = d.lblTime;
    $('lbl-workday-auto-open').textContent = d.lblAutoOpen;
    $('lbl-copy-img').textContent = d.copyImg;
    $('lbl-save-img').textContent = d.saveImg;
    $('btn-open-source').textContent = d.openSource;
    $('privacy-pill').textContent = d.privacy;
    $('tracking-paused-text').textContent = d.pausedBanner;
    $('pose-exhausted').textContent = d.poseExhausted;
    $('pose-current').textContent = d.poseCurrent;
    $('pose-happy').textContent = d.poseHappy;
    $('demo-pill').textContent = d.demoOn;
  }

  function niceMaxTick(maxVal) {
    if (maxVal <= 10) return 10;
    if (maxVal <= 50) return 50;
    if (maxVal <= 100) return 100;
    if (maxVal <= 200) return 200;
    if (maxVal <= 500) return 500;
    if (maxVal <= 1000) return 1000;
    var step = maxVal <= 4000 ? 1000 : (maxVal <= 10000 ? 2000 : 5000);
    return Math.ceil(maxVal / step) * step;
  }

  function drawEfficiencyCurve(canvas, day, themeObj, hoverHour, scaleBoost) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var dpr = scaleBoost || Math.min(window.devicePixelRatio || 1, 2);
    var cssW = canvas.clientWidth || 420;
    var cssH = canvas.clientHeight || 116;
    if (!scaleBoost) {
      var targetW = Math.round(cssW * dpr);
      var targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    var W = scaleBoost ? canvas.width : cssW;
    var H = scaleBoost ? canvas.height : cssH;
    var s = scaleBoost ? (W / 420) : 1;

    ctx.clearRect(0, 0, W, H);

    var padL = 42 * s;
    var padR = 14 * s;
    var padT = 12 * s;
    var padB = 22 * s;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    var keys = day.hourlyKeys || [];
    var clicks = day.hourlyClicks || [];
    var rawMax = 0;
    for (var i = 0; i < 24; i++) {
      var kv = Number(keys[i] || 0);
      var cv = Number(clicks[i] || 0);
      if (kv > rawMax) rawMax = kv;
      if (cv > rawMax) rawMax = cv;
    }
    var yMax = niceMaxTick(rawMax);
    var yMid = Math.round(yMax / 2);

    // Horizontal grid & Y-axis labels
    var yTicks = [0, yMid, yMax];
    ctx.font = (600) + ' ' + (10 * s) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var t = 0; t < yTicks.length; t++) {
      var val = yTicks[t];
      var y = padT + plotH - (val / yMax) * plotH;
      ctx.strokeStyle = themeObj.gridLine;
      ctx.lineWidth = 1 * s;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();

      ctx.fillStyle = themeObj.textMuted;
      ctx.fillText(formatNumber(val), padL - 6 * s, y);
    }

    // X-axis labels: 00:00, 06:00, 12:00, 18:00, 24:00
    var xMarks = [0, 6, 12, 18, 24];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = themeObj.textMuted;
    for (var xm = 0; xm < xMarks.length; xm++) {
      var hr = xMarks[xm];
      var x = padL + (hr / 24) * plotW;
      var lbl = (hr < 10 ? '0' + hr : '' + hr) + ':00';
      if (hr === 24) ctx.textAlign = 'right';
      else if (hr === 0) ctx.textAlign = 'left';
      else ctx.textAlign = 'center';
      ctx.fillText(lbl, x, padT + plotH + 6 * s);
    }

    // Determine last meaningful hour to draw (for today stop at current hour unless later hours have data)
    var lastHour = 23;
    if (day.date === state.todayDate && !state.demoMode) {
      var nowH = new Date().getHours();
      var maxNonZero = nowH;
      for (var k = 23; k >= 0; k--) {
        if ((keys[k] || 0) > 0 || (clicks[k] || 0) > 0) {
          if (k > maxNonZero) maxNonZero = k;
          break;
        }
      }
      lastHour = Math.min(23, maxNonZero);
    } else if (state.demoMode) {
      lastHour = 18;
    }

    function ptX(hourIdx) {
      return padL + (hourIdx / 24) * plotW;
    }
    function ptY(v) {
      return padT + plotH - (Math.max(0, v) / yMax) * plotH;
    }

    // Area gradient under keystroke line
    if (lastHour >= 0) {
      var grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
      grad.addColorStop(0, themeObj.lineKeysFillTop);
      grad.addColorStop(1, themeObj.lineKeysFillBottom);
      ctx.beginPath();
      ctx.moveTo(ptX(0), padT + plotH);
      for (var h = 0; h <= lastHour; h++) {
        ctx.lineTo(ptX(h), ptY(Number(keys[h] || 0)));
      }
      ctx.lineTo(ptX(lastHour), padT + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Solid keystroke polyline
      ctx.beginPath();
      for (var h2 = 0; h2 <= lastHour; h2++) {
        var kx = ptX(h2);
        var ky = ptY(Number(keys[h2] || 0));
        if (h2 === 0) ctx.moveTo(kx, ky);
        else ctx.lineTo(kx, ky);
      }
      ctx.strokeStyle = themeObj.lineKeys;
      ctx.lineWidth = 2.2 * s;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.setLineDash([]);
      ctx.stroke();

      // Dashed mouse click polyline
      ctx.beginPath();
      for (var h3 = 0; h3 <= lastHour; h3++) {
        var cx = ptX(h3);
        var cy = ptY(Number(clicks[h3] || 0));
        if (h3 === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.strokeStyle = themeObj.lineClicks;
      ctx.lineWidth = 1.9 * s;
      ctx.setLineDash([4 * s, 3 * s]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Hover guide & dots (preview only)
    if (!scaleBoost && hoverHour >= 0 && hoverHour <= 23) {
      var hx = ptX(hoverHour);
      ctx.strokeStyle = themeObj.gridLine;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(hx, padT);
      ctx.lineTo(hx, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      var kDotY = ptY(Number(keys[hoverHour] || 0));
      var cDotY = ptY(Number(clicks[hoverHour] || 0));

      ctx.fillStyle = themeObj.lineKeys;
      ctx.beginPath();
      ctx.arc(hx, kDotY, 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = themeObj.lineClicks;
      ctx.beginPath();
      ctx.arc(hx, cDotY, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderLeaderboard() {
    var list = $('leaderboard-list');
    if (!list) return;
    list.innerHTML = '';
    var items = state.history.slice();
    if (!items.length && state.day) {
      items.push({
        date: state.day.date,
        totalKeys: state.day.totalKeys,
        totalClicks: state.day.totalClicks,
        clockOutAt: state.day.clockOutAt
      });
    }
    items.sort(function (a, b) {
      if ((b.totalKeys || 0) !== (a.totalKeys || 0)) {
        return (b.totalKeys || 0) - (a.totalKeys || 0);
      }
      return String(b.date).localeCompare(String(a.date));
    });
    var top = items.slice(0, 10);
    for (var i = 0; i < top.length; i++) {
      (function (entry, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lb-item' + (entry.date === state.selectedDate ? ' is-selected' : '');
        var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : '#' + (idx + 1)));
        btn.innerHTML =
          '<span class="lb-left"><span class="lb-rank">' + medal + '</span>' +
          '<span class="lb-date">' + entry.date + '</span></span>' +
          '<span class="lb-val">' + formatNumber(entry.totalKeys) + '</span>';
        btn.addEventListener('click', function () {
          state.demoMode = false;
          loadDay(entry.date);
          $('leaderboard-drawer').classList.add('hidden');
        });
        list.appendChild(btn);
      })(top[i], i);
    }
  }

  function renderAll() {
    applyStaticLabels();
    var d = dict();
    var day = activeDayData();
    var themeObj = THEMES[state.theme] || THEMES.lavender;

    document.body.setAttribute('data-theme', state.theme);
    $('report-date').textContent = day.date || todayIsoLocal();
    $('btn-next-day').disabled = !day.date || day.date >= state.todayDate;

    $('val-keys').textContent = formatNumber(day.totalKeys);
    $('val-clicks').textContent = formatNumber(day.totalClicks);

    // Personal rank badge
    var rankText;
    if (day.personalRank === 1 && day.isNewRecord && day.personalRankTotalDays > 1) {
      rankText = d.rankNew;
    } else if (day.personalRankTotalDays <= 1) {
      rankText = d.rankSolo;
    } else {
      rankText = fmt(d.rankFmt, { n: day.personalRank || 1 });
    }
    $('rank-pill-text').textContent = rankText;

    // Clock-out badge & button
    var coPill = $('clockout-pill');
    var coBtn = $('btn-clock-out');
    var coLbl = $('btn-clock-out-label');
    if (day.clockOutAt) {
      coPill.textContent = fmt(d.clockedOutFmt, { t: day.clockOutAt });
      coPill.classList.remove('hidden');
      coBtn.classList.add('is-clocked-out');
      coLbl.textContent = fmt(d.btnClockedOut, { t: day.clockOutAt });
    } else {
      coPill.classList.add('hidden');
      coBtn.classList.remove('is-clocked-out');
      coLbl.textContent = d.btnClockOut;
    }
    coBtn.disabled = (day.date !== state.todayDate && !state.demoMode);

    // Demo indicator & toggle button
    var hasZeroReal = !state.demoMode && state.day && state.day.totalKeys === 0 && state.day.totalClicks === 0;
    $('demo-pill').classList.toggle('hidden', !state.demoMode);
    var demoBtn = $('btn-toggle-demo');
    if (state.demoMode || hasZeroReal) {
      demoBtn.classList.remove('hidden');
      demoBtn.textContent = state.demoMode ? d.demoBtnExit : d.demoBtnShow;
    } else {
      demoBtn.classList.add('hidden');
    }

    // Tracking paused notice
    var paused = !state.demoMode && state.day && state.day.trackingEnabled === false;
    $('tracking-paused-banner').classList.toggle('hidden', !paused);

    // Workday summary
    $('schedule-summary').textContent = state.workday.enabled
      ? fmt(d.scheduleOn, { t: state.workday.clockOutTime || '18:00' })
      : d.scheduleOff;
    $('chk-workday-enabled').checked = !!state.workday.enabled;
    $('inp-clockout-time').value = state.workday.clockOutTime || '18:00';
    $('chk-workday-auto-open').checked = !!state.workday.autoOpen;

    // Cat image
    var img = $('cat-snapshot-img');
    var fb = $('cat-fallback-art');
    if (state.catSnapshotUrl) {
      img.src = state.catSnapshotUrl;
      img.classList.remove('hidden');
      fb.classList.add('hidden');
    } else {
      img.classList.add('hidden');
      fb.classList.remove('hidden');
    }

    // Pose active states
    var poseBtns = document.querySelectorAll('.pose-chip[data-pose]');
    for (var p = 0; p < poseBtns.length; p++) {
      var pb = poseBtns[p];
      pb.classList.toggle('active', pb.getAttribute('data-pose') === state.pose);
    }

    // Theme dots
    var dots = document.querySelectorAll('.theme-dot');
    for (var td = 0; td < dots.length; td++) {
      dots[td].classList.toggle('active', dots[td].getAttribute('data-theme-pick') === state.theme);
    }

    $('quote-text').textContent = currentQuoteText(day);

    // Draw curve
    drawEfficiencyCurve($('curve-canvas'), day, themeObj, state.hoverHour, 0);
    renderLeaderboard();
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function loadImageEl(src) {
    return new Promise(function (resolve) {
      if (!src) {
        resolve(null);
        return;
      }
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function renderPosterDataUrl() {
    var d = dict();
    var day = activeDayData();
    var themeObj = THEMES[state.theme] || THEMES.lavender;
    var W = 1080;
    var H = 1440;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    // Background gradient
    var bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, themeObj.bg1);
    bg.addColorStop(0.55, themeObj.bg2);
    bg.addColorStop(1, themeObj.bg3);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial glows
    var g1 = ctx.createRadialGradient(140, 120, 10, 140, 120, 440);
    g1.addColorStop(0, 'rgba(180, 146, 245, 0.22)');
    g1.addColorStop(1, 'rgba(180, 146, 245, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    var g2 = ctx.createRadialGradient(940, 1280, 20, 940, 1280, 500);
    g2.addColorStop(0, 'rgba(140, 110, 214, 0.20)');
    g2.addColorStop(1, 'rgba(140, 110, 214, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Top-left brand mark
    ctx.fillStyle = themeObj.brandFill;
    ctx.font = '800 42px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('KuroCat', 132, 92);

    // Mini cat silhouette next to brand
    ctx.save();
    ctx.translate(64, 68);
    ctx.scale(1.65, 1.65);
    ctx.fillStyle = themeObj.brandFill;
    ctx.beginPath();
    ctx.moveTo(7, 11);
    ctx.lineTo(9.8, 3.8);
    ctx.lineTo(14.5, 8.1);
    ctx.lineTo(21.5, 8.1);
    ctx.lineTo(26.2, 3.8);
    ctx.lineTo(29, 11);
    ctx.quadraticCurveTo(32, 16, 29, 21);
    ctx.quadraticCurveTo(18, 26, 7, 21);
    ctx.quadraticCurveTo(4, 16, 7, 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(14.2, 14.8, 1.45, 0, Math.PI * 2);
    ctx.arc(21.8, 14.8, 1.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Top-right date
    ctx.fillStyle = themeObj.textMuted;
    ctx.font = '600 30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(day.date || todayIsoLocal(), W - 68, 92);

    // Main title
    var isToday = day.date === state.todayDate;
    ctx.fillStyle = themeObj.textMain;
    ctx.font = '800 58px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isToday ? d.title : d.titleHistory, W / 2, 186);

    // Rank & Clock-out pills
    var rankText = (day.personalRank === 1 && day.isNewRecord && day.personalRankTotalDays > 1)
      ? d.rankNew
      : (day.personalRankTotalDays <= 1 ? d.rankSolo : fmt(d.rankFmt, { n: day.personalRank || 1 }));

    ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    var rankW = ctx.measureText(rankText).width + 58;
    var hasClockOut = !!day.clockOutAt;
    var coText = hasClockOut ? fmt(d.clockedOutFmt, { t: day.clockOutAt }) : '';
    var coW = hasClockOut ? (ctx.measureText(coText).width + 48) : 0;
    var totalPillW = rankW + (hasClockOut ? 18 + coW : 0);
    var startPillX = (W - totalPillW) / 2;

    roundedRectPath(ctx, startPillX, 232, rankW, 48, 24);
    ctx.fillStyle = themeObj.pillBg;
    ctx.fill();
    ctx.fillStyle = themeObj.pillText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rankText, startPillX + rankW / 2, 256);

    if (hasClockOut) {
      var coX = startPillX + rankW + 18;
      roundedRectPath(ctx, coX, 232, coW, 48, 24);
      ctx.fillStyle = themeObj.clockBg;
      ctx.fill();
      ctx.fillStyle = themeObj.clockText;
      ctx.fillText(coText, coX + coW / 2, 256);
    }

    // Two metric cards
    var cardY = 318;
    var cardW = 454;
    var cardH = 148;
    var gap = 36;
    var leftX = (W - cardW * 2 - gap) / 2;
    var rightX = leftX + cardW + gap;

    var cards = [
      { x: leftX, label: d.keys, val: formatNumber(day.totalKeys) },
      { x: rightX, label: d.clicks, val: formatNumber(day.totalClicks) }
    ];
    for (var c = 0; c < cards.length; c++) {
      roundedRectPath(ctx, cards[c].x, cardY, cardW, cardH, 28);
      ctx.fillStyle = themeObj.cardBg;
      ctx.fill();
      ctx.strokeStyle = themeObj.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = themeObj.textMuted;
      ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cards[c].label, cards[c].x + 34, cardY + 26);

      ctx.fillStyle = themeObj.accentPrimary;
      ctx.font = '800 62px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(cards[c].val, cards[c].x + 34, cardY + 64);
    }

    // Cat center area (Y: 486..898)
    var catBoxX = 90;
    var catBoxY = 486;
    var catBoxW = 900;
    var catBoxH = 412;

    // Soft ground shadow under cat
    ctx.save();
    ctx.fillStyle = 'rgba(72, 52, 114, 0.16)';
    ctx.beginPath();
    ctx.ellipse(W / 2, catBoxY + catBoxH - 22, 290, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    return loadImageEl(state.catSnapshotUrl).then(function (catImg) {
      if (catImg && catImg.naturalWidth > 0) {
        var scale = Math.min(catBoxW / catImg.naturalWidth, catBoxH / catImg.naturalHeight);
        var dw = catImg.naturalWidth * scale;
        var dh = catImg.naturalHeight * scale;
        var dx = (W - dw) / 2;
        var dy = catBoxY + (catBoxH - dh) / 2;
        ctx.drawImage(catImg, dx, dy, dw, dh);
      }

      // Efficiency chart container
      var chX = 68;
      var chY = 924;
      var chW = W - 136;
      var chH = 382;
      roundedRectPath(ctx, chX, chY, chW, chH, 30);
      ctx.fillStyle = themeObj.chartBg;
      ctx.fill();
      ctx.strokeStyle = themeObj.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = themeObj.textMain;
      ctx.font = '700 30px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(d.curveTitle, chX + 34, chY + 26);

      // Render high-res chart offscreen canvas
      var offChart = document.createElement('canvas');
      offChart.width = chW - 44;
      offChart.height = 248;
      drawEfficiencyCurve(offChart, day, themeObj, -1, 2.15);
      ctx.drawImage(offChart, chX + 22, chY + 72);

      // Legend at bottom of chart box
      var legY = chY + chH - 36;
      ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      var kTextW = ctx.measureText(d.keys).width;
      var cTextW = ctx.measureText(d.clicks).width;
      var legTotalW = 46 + kTextW + 76 + 46 + cTextW;
      var legX = (W - legTotalW) / 2;

      ctx.strokeStyle = themeObj.lineKeys;
      ctx.lineWidth = 5;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(legX, legY);
      ctx.lineTo(legX + 36, legY);
      ctx.stroke();
      ctx.fillStyle = themeObj.textMuted;
      ctx.fillText(d.keys, legX + 46, legY);

      var legX2 = legX + 46 + kTextW + 76;
      ctx.strokeStyle = themeObj.lineClicks;
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 7]);
      ctx.beginPath();
      ctx.moveTo(legX2, legY);
      ctx.lineTo(legX2 + 36, legY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(d.clicks, legX2 + 46, legY);

      // Footer quote
      ctx.fillStyle = themeObj.textMuted;
      ctx.font = '600 30px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(currentQuoteText(day), W / 2, 1368);

      return canvas.toDataURL('image/png');
    });
  }

  function refreshCatSnapshot() {
    if (!window.KuroSkill || !window.KuroSkill.pet) return Promise.resolve();
    return window.KuroSkill.pet.captureSnapshot({
      pose: state.pose,
      width: 960,
      height: 640
    }).then(function (res) {
      if (res && res.dataUrl) {
        state.catSnapshotUrl = res.dataUrl;
      }
      renderAll();
    }).catch(function () {
      renderAll();
    });
  }

  function loadDay(dateStr) {
    state.selectedDate = dateStr || state.todayDate;
    if (!window.KuroSkill || !window.KuroSkill.activity) {
      state.demoMode = true;
      renderAll();
      return Promise.resolve();
    }
    return window.KuroSkill.activity.getDay(state.selectedDate).then(function (day) {
      state.day = day;
      renderAll();
    }).catch(function () {
      renderAll();
    });
  }

  function loadHistory() {
    if (!window.KuroSkill || !window.KuroSkill.activity) return Promise.resolve();
    return window.KuroSkill.activity.getHistory(90).then(function (list) {
      state.history = Array.isArray(list) ? list : [];
      renderLeaderboard();
    }).catch(function () {});
  }

  function persistLocalPrefs() {
    if (!window.KuroSkill || !window.KuroSkill.storage) return;
    window.KuroSkill.storage.set('prefs', {
      theme: state.theme,
      pose: state.pose,
      quoteIndex: state.quoteIndex
    }).catch(function () {});
  }

  function saveWorkdayFromInputs() {
    state.workday = {
      enabled: $('chk-workday-enabled').checked,
      clockOutTime: $('inp-clockout-time').value || '18:00',
      autoOpen: $('chk-workday-auto-open').checked
    };
    renderAll();
    if (window.KuroSkill && window.KuroSkill.activity) {
      window.KuroSkill.activity.setWorkdayConfig(state.workday).catch(function () {});
    }
  }

  function bindEvents() {
    $('btn-prev-day').addEventListener('click', function () {
      state.demoMode = false;
      loadDay(shiftIsoDate(state.selectedDate || state.todayDate, -1));
    });

    $('btn-next-day').addEventListener('click', function () {
      if (!state.selectedDate || state.selectedDate >= state.todayDate) return;
      state.demoMode = false;
      loadDay(shiftIsoDate(state.selectedDate, 1));
    });

    $('rank-pill').addEventListener('click', function () {
      var drawer = $('leaderboard-drawer');
      drawer.classList.toggle('hidden');
      if (!drawer.classList.contains('hidden')) {
        loadHistory();
      }
    });

    $('btn-lb-close').addEventListener('click', function () {
      $('leaderboard-drawer').classList.add('hidden');
    });

    var poseBtns = document.querySelectorAll('.pose-chip[data-pose]');
    for (var i = 0; i < poseBtns.length; i++) {
      poseBtns[i].addEventListener('click', function (ev) {
        var nextPose = ev.currentTarget.getAttribute('data-pose');
        if (!nextPose) return;
        state.pose = nextPose;
        persistLocalPrefs();
        refreshCatSnapshot();
      });
    }

    $('btn-refresh-cat').addEventListener('click', function () {
      refreshCatSnapshot();
    });

    $('btn-quote').addEventListener('click', function () {
      state.quoteIndex += 1;
      persistLocalPrefs();
      renderAll();
    });

    $('btn-clock-out').addEventListener('click', function () {
      var day = activeDayData();
      var d = dict();
      if (state.demoMode) {
        showToast(fmt(d.clockOutOk, { t: '18:00' }));
        return;
      }
      if (!window.KuroSkill || !window.KuroSkill.activity) return;
      if (day.clockOutAt) {
        window.KuroSkill.activity.clearClockOut().then(function (updated) {
          state.day = updated;
          renderAll();
          loadHistory();
          showToast(d.clockOutUndo);
        }).catch(function () {});
      } else {
        window.KuroSkill.activity.clockOut().then(function (updated) {
          state.day = updated;
          renderAll();
          loadHistory();
          showToast(fmt(d.clockOutOk, { t: updated.clockOutAt || '' }));
        }).catch(function () {});
      }
    });

    $('btn-schedule-toggle').addEventListener('click', function () {
      var panel = $('schedule-panel');
      var open = panel.classList.toggle('hidden') === false;
      $('btn-schedule-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $('chk-workday-enabled').addEventListener('change', saveWorkdayFromInputs);
    $('inp-clockout-time').addEventListener('change', saveWorkdayFromInputs);
    $('chk-workday-auto-open').addEventListener('change', saveWorkdayFromInputs);

    var themeDots = document.querySelectorAll('.theme-dot');
    for (var t = 0; t < themeDots.length; t++) {
      themeDots[t].addEventListener('click', function (ev) {
        var pick = ev.currentTarget.getAttribute('data-theme-pick');
        if (!pick || !THEMES[pick]) return;
        state.theme = pick;
        persistLocalPrefs();
        renderAll();
      });
    }

    $('btn-toggle-demo').addEventListener('click', function () {
      state.demoMode = !state.demoMode;
      renderAll();
    });

    $('btn-copy-img').addEventListener('click', function () {
      renderPosterDataUrl().then(function (dataUrl) {
        if (window.KuroSkill && window.KuroSkill.image) {
          return window.KuroSkill.image.copyPng(dataUrl).then(function () {
            showToast(dict().copiedOk);
          });
        }
      }).catch(function (err) {
        showToast(String(err || 'Copy failed'));
      });
    });

    $('btn-save-img').addEventListener('click', function () {
      var day = activeDayData();
      var fname = 'KuroCat-Report-' + (day.date || todayIsoLocal()) + '.png';
      renderPosterDataUrl().then(function (dataUrl) {
        if (window.KuroSkill && window.KuroSkill.image) {
          return window.KuroSkill.image.savePng(dataUrl, fname).then(function (res) {
            if (res && res.path) {
              showToast(fmt(dict().savedOk, { path: res.path }));
            }
          });
        }
      }).catch(function (err) {
        showToast(String(err || 'Save failed'));
      });
    });

    $('btn-open-source').addEventListener('click', function () {
      if (window.KuroSkill && window.KuroSkill.window) {
        window.KuroSkill.window.openSource().catch(function () {});
      }
    });

    // Hover readout on chart canvas
    var canvas = $('curve-canvas');
    canvas.addEventListener('mousemove', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var padL = 42;
      var padR = 14;
      var relX = ev.clientX - rect.left - padL;
      var plotW = rect.width - padL - padR;
      if (plotW <= 0) return;
      var hr = Math.round((relX / plotW) * 24);
      if (hr < 0) hr = 0;
      if (hr > 23) hr = 23;
      if (hr !== state.hoverHour) {
        state.hoverHour = hr;
        var day = activeDayData();
        var hrStr = hr < 10 ? '0' + hr : '' + hr;
        $('chart-hover-readout').textContent = fmt(dict().hourReadout, {
          h: hrStr,
          k: formatNumber(day.hourlyKeys[hr] || 0),
          c: formatNumber(day.hourlyClicks[hr] || 0)
        });
        drawEfficiencyCurve(canvas, day, THEMES[state.theme] || THEMES.lavender, state.hoverHour, 0);
      }
    });

    canvas.addEventListener('mouseleave', function () {
      state.hoverHour = -1;
      $('chart-hover-readout').textContent = '';
      drawEfficiencyCurve(canvas, activeDayData(), THEMES[state.theme] || THEMES.lavender, -1, 0);
    });

    window.addEventListener('resize', function () {
      drawEfficiencyCurve(canvas, activeDayData(), THEMES[state.theme] || THEMES.lavender, state.hoverHour, 0);
    });
  }

  function bootstrap() {
    renderFallbackCatSvg();
    state.todayDate = todayIsoLocal();
    state.selectedDate = state.todayDate;
    bindEvents();

    if (!window.KuroSkill) {
      state.demoMode = true;
      renderAll();
      return;
    }

    state.isLiveHost = true;
    window.KuroSkill.ready().then(function (init) {
      var loc = (init && init.locale) ? String(init.locale).toLowerCase() : 'zh-cn';
      state.lang = loc.indexOf('zh') === 0 ? 'zh' : 'en';
      if (init && init.petMeta) {
        state.catMeta = init.petMeta;
      }
      return Promise.all([
        window.KuroSkill.storage.get('prefs').catch(function () { return null; }),
        window.KuroSkill.activity.getWorkdayConfig().catch(function () { return null; }),
        window.KuroSkill.activity.getDay(state.todayDate).catch(function () { return null; }),
        window.KuroSkill.activity.getHistory(90).catch(function () { return []; })
      ]);
    }).then(function (results) {
      var prefs = results[0];
      var workday = results[1];
      var day = results[2];
      var history = results[3];
      if (prefs && typeof prefs === 'object') {
        if (prefs.theme && THEMES[prefs.theme]) state.theme = prefs.theme;
        if (prefs.pose) state.pose = prefs.pose;
        if (typeof prefs.quoteIndex === 'number') state.quoteIndex = prefs.quoteIndex;
      }
      if (workday && typeof workday === 'object') {
        state.workday = {
          enabled: !!workday.enabled,
          clockOutTime: workday.clockOutTime || '18:00',
          autoOpen: !!workday.autoOpen
        };
      }
      if (day) {
        state.day = day;
        if (day.date) {
          state.todayDate = day.date;
          state.selectedDate = day.date;
        }
      }
      if (Array.isArray(history)) {
        state.history = history;
      }
      renderAll();
      refreshCatSnapshot();

      if (window.KuroSkill.on) {
        window.KuroSkill.on('activity-tick', function (liveDay) {
          if (liveDay && liveDay.date === state.selectedDate) {
            state.day = liveDay;
            if (!state.demoMode) renderAll();
          }
        });
        window.KuroSkill.on('pet-changed', function () {
          refreshCatSnapshot();
        });
      }
    }).catch(function () {
      renderAll();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
