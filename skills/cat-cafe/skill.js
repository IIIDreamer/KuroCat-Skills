(function () {
  const DRINKS = [
    { emoji: '🐾', zh: '猫爪厚乳拿铁', en: 'Cat-Paw Latte', artZh: '🎨 肉垫猫爪', artEn: '🎨 Paw Art', noteZh: '绵密厚乳配小肉垫拉花', noteEn: 'Velvety milk with paw art' },
    { emoji: '🍵', zh: '小黑猫抹茶', en: 'KuroCat Matcha', artZh: '🎨 小黑猫', artEn: '🎨 KuroCat', noteZh: '宇治微苦抹茶配荧光眼小黑猫', noteEn: 'Uji matcha with KuroCat face' },
    { emoji: '🍓', zh: '草莓云朵奶盖', en: 'Strawberry Cloud', artZh: '🎨 双层甜心', artEn: '🎨 Sweet Heart', noteZh: '酸甜鲜草莓配双层奶泡爱心', noteEn: 'Berry foam layered heart' },
    { emoji: '🌼', zh: '桂花燕麦拿铁', en: 'Osmanthus Oat', artZh: '🎨 金桂郁金香', artEn: '🎨 Tulip Art', noteZh: '三层咖啡郁金香撒金色桂花', noteEn: '3-tier tulip & osmanthus' },
    { emoji: '🌙', zh: '星夜限定猫猫特调', en: 'Midnight Special', artZh: '🎨 星月猫咪', artEn: '🎨 Star Moon', noteZh: '隐藏限定弯月星光小猫拉花', noteEn: 'Secret star & crescent cat' },
    { emoji: '🧊', zh: '早八冰美式', en: '8AM Iced Americano', artZh: '', artEn: '', noteZh: '一口清醒，灵魂瞬间开机', noteEn: 'Crisp wake-up espresso' },
    { emoji: '🍫', zh: '焦糖布丁热可可', en: 'Caramel Hot Cocoa', artZh: '', artEn: '', noteZh: '冬夜窝沙发必备的暖甜', noteEn: 'Rich cozy winter cocoa' },
    { emoji: '🌊', zh: '海盐芝士冷萃', en: 'Sea-Salt Cold Brew', artZh: '', artEn: '', noteZh: '微咸芝士奶盖碰撞冷萃香', noteEn: 'Savory cheese foam & brew' },
    { emoji: '🍑', zh: '蜜桃乌龙气泡', en: 'Peach Oolong Fizz', artZh: '', artEn: '', noteZh: '咕嘟冒泡的清爽水蜜桃', noteEn: 'Sparkling white peach tea' },
    { emoji: '🥥', zh: '生椰冰拿铁', en: 'Coconut Iced Latte', artZh: '', artEn: '', noteZh: '清甜厚椰乳，永远的神', noteEn: 'Sweet creamy coconut latte' },
    { emoji: '🍰', zh: '提拉米苏摩卡', en: 'Tiramisu Mocha', artZh: '', artEn: '', noteZh: '可可粉撒满马斯卡彭奶霜', noteEn: 'Cocoa-dusted mascarpone' },
    { emoji: '🧋', zh: '黑糖珍珠鲜奶', en: 'Brown Sugar Boba', artZh: '', artEn: '', noteZh: '软糯波霸配温热鲜奶', noteEn: 'Warm caramelized boba milk' },
  ];

  function renderDrinks(isEn) {
    const grid = document.getElementById('drink-grid');
    if (!grid) return;
    grid.innerHTML = '';
    for (const d of DRINKS) {
      const card = document.createElement('div');
      card.className = 'drink-item' + (d.artZh ? ' has-art' : '');
      const top = document.createElement('div');
      top.className = 'drink-top';
      const name = document.createElement('span');
      name.textContent = d.emoji + ' ' + (isEn ? d.en : d.zh);
      top.appendChild(name);
      const artLabel = isEn ? d.artEn : d.artZh;
      if (artLabel) {
        const badge = document.createElement('span');
        badge.className = 'drink-art-badge';
        badge.textContent = artLabel;
        top.appendChild(badge);
      }
      const note = document.createElement('div');
      note.className = 'drink-note';
      note.textContent = isEn ? d.noteEn : d.noteZh;
      card.append(top, note);
      grid.appendChild(card);
    }
  }

  async function init() {
    let isEn = false;
    const api = window.KuroSkill;
    try {
      if (api && api.pet && typeof api.pet.getMeta === 'function') {
        const meta = await api.pet.getMeta();
        if (meta && typeof meta.locale === 'string' && !meta.locale.toLowerCase().startsWith('zh')) {
          isEn = true;
        }
        const titleEl = document.getElementById('cafe-title');
        if (titleEl && meta && meta.catName) {
          titleEl.textContent = isEn
            ? meta.catName + "'s Cat Café Menu"
            : meta.catName + ' 的猫猫咖啡单';
        }
      }
    } catch {
      // fallback default locale
    }

    if (isEn) {
      const subEl = document.getElementById('cafe-sub');
      const headEl = document.getElementById('menu-heading');
      if (subEl) {
        subEl.textContent = 'Click Cat Café inside Interact → Skills to launch the seamless 3D desktop counter.';
      }
      if (headEl) {
        headEl.textContent = '12 Specialty Drinks (5 Signature Latte Arts)';
      }
    }

    renderDrinks(isEn);

    try {
      if (api && api.pet && typeof api.pet.captureSnapshot === 'function') {
        const snap = await api.pet.captureSnapshot();
        const img = document.getElementById('cat-snap');
        const fb = document.getElementById('cat-fallback');
        if (snap && snap.dataUrl && img) {
          img.src = snap.dataUrl;
          img.hidden = false;
          if (fb) fb.hidden = true;
        }
      }
    } catch {
      // ignore snapshot fallback
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    void init();
  }
})();
