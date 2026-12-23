// "Конструктор миссий": pick modules for the mission, watch the energy budget, launch.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, { C, PI, TAU, clamp, lerp, spr, out, rnd, F, rr, card, txt } = A, { c, W, H } = K;
  // use: energy it eats, give: energy it makes
  const MOD = { comp: { use: 1 }, radio: { use: 1 }, batt: { give: 3 }, sun: { give: 2 }, cam: { use: 2, pay: 1 }, temp: { use: 1, pay: 1 }, light: { use: 1, pay: 1 }, gps: { use: 1, pay: 1 }, mand: { junk: 1 }, sock: { junk: 1 } };
  // u: size of the frame (3 places per U); need: payload the mission asks for; shelf: what lies on the shelf and how many
  const MIS = [
    { u: 1, need: [], shelf: { comp: 1, batt: 1, radio: 1, sock: 1, mand: 1 } },
    { u: 2, need: ['temp'], shelf: { comp: 1, batt: 1, radio: 1, temp: 1, cam: 1, sock: 1 } },
    { u: 2, need: ['cam'], shelf: { comp: 1, batt: 1, radio: 1, cam: 1, sun: 1, temp: 1, mand: 1 } },
    { u: 2, need: ['gps'], shelf: { comp: 1, batt: 1, radio: 1, gps: 1, light: 1, cam: 1, sock: 1 } },
    { u: 2, need: ['temp', 'light'], shelf: { comp: 1, batt: 1, radio: 1, temp: 1, light: 1, sun: 1, cam: 1, mand: 1 } },
    { u: 2, need: ['gps'], long: 1, shelf: { comp: 1, batt: 1, radio: 1, gps: 1, sun: 1, cam: 1, sock: 1 } },
    { u: 3, need: ['cam', 'temp', 'gps'], shelf: { comp: 1, batt: 2, radio: 1, cam: 1, temp: 1, gps: 1, sun: 2, light: 1, mand: 1 } },
    { u: 3, need: ['cam', 'temp', 'light', 'gps'], shelf: { comp: 1, batt: 2, radio: 1, cam: 1, temp: 1, light: 1, gps: 1, sun: 2, sock: 1 } },
  ];
  const S = {
    ru: { title: 'КОНСТРУКТОР МИССИЙ', sub: 'Цупа даёт задание. Собери спутник из модулей и следи, чтобы хватило энергии', menu: 'МИССИИ', next: 'ДАЛЬШЕ', retry: 'ЕЩЁ РАЗ', go: 'ЗАПУСК!', mis: 'МИССИЯ ', needs: 'НУЖНО:', base: 'мозг, сердце и голос нужны всегда', eats: 'ТРАТИТ', gives: 'ДАЁТ', shelf: 'ПОЛКА', tap: 'Нажми на модуль, чтобы поставить. Нажми в спутнике, чтобы убрать', full: 'МЕСТА НЕТ',
      N: { comp: 'КОМПЬЮТЕР', radio: 'РАДИО', batt: 'БАТАРЕЯ', sun: 'ПАНЕЛЬ', cam: 'КАМЕРА', temp: 'ТЕРМОМЕТР', light: 'ДАТЧИК СВЕТА', gps: 'НАВИГАТОР', mand: 'МАНДАРИН', sock: 'НОСОК' },
      T: ['БИП-БИП', 'СИНОПТИК', 'ФОТОГРАФ', 'ШТУРМАН', 'ДЕНЬ И НОЧЬ', 'ДОЛГИЙ ПОЛЁТ', 'ТРИ ЗАДАЧИ', 'БОЛЬШАЯ МИССИЯ'],
      B: ['Собери самый простой спутник. Он должен включиться и сказать «бип-бип»', 'Измерь температуру на орбите и передай её на Землю', 'Сфотографируй Землю из космоса. Камера ест много энергии', 'Спутник должен знать, где он летит. Поставь навигатор', 'Измерь и температуру, и свет. Хватит ли одной батареи?', 'Полёт на целый год. Батарея сядет, если её нечем заряжать', 'Фото, температура и координаты сразу. Считай энергию', 'Все четыре прибора в одном спутнике. Места и энергии в обрез'],
      E: { junk: n => 'Лишний груз: ' + n.toLowerCase() + ' спутнику не нужен', comp: 'Нет мозга. Без компьютера спутник ничего не решает', power: 'Нет сердца. Без энергии ничего не включится', radio: 'Нет голоса. Без радио Цупа ничего не услышит', pay: n => 'Задание не выполнить: не хватает модуля «' + n + '»', energy: (a, b) => 'Не хватает энергии: тратит ' + a + ', даёт ' + b + '. Добавь источник или убери лишнее', long: 'Батарея сядет. Для долгого полёта нужна солнечная панель' },
      win: 'СИГНАЛ ЕСТЬ!', winL: n => n === 0 ? 'Собрано с первого запуска' : 'Запусков с ошибкой: ' + n, all: 'Все миссии выполнены! ' },
    en: { title: 'MISSION BUILDER', sub: 'Tsupa gives a task. Build the satellite from modules and make sure there is enough energy', menu: 'MISSIONS', next: 'NEXT', retry: 'AGAIN', go: 'LAUNCH!', mis: 'MISSION ', needs: 'NEEDED:', base: 'brain, heart and voice are always needed', eats: 'USES', gives: 'GIVES', shelf: 'SHELF', tap: 'Tap a module to put it in. Tap it in the satellite to take it out', full: 'NO ROOM',
      N: { comp: 'COMPUTER', radio: 'RADIO', batt: 'BATTERY', sun: 'SOLAR PANEL', cam: 'CAMERA', temp: 'THERMOMETER', light: 'LIGHT SENSOR', gps: 'NAVIGATOR', mand: 'TANGERINE', sock: 'SOCK' },
      T: ['BEEP-BEEP', 'WEATHER', 'PHOTOGRAPHER', 'NAVIGATOR', 'DAY AND NIGHT', 'LONG FLIGHT', 'THREE TASKS', 'THE BIG MISSION'],
      B: ['Build the simplest satellite. It must switch on and say beep-beep', 'Measure the temperature in orbit and send it to Earth', 'Take a photo of the Earth from space. The camera eats a lot of energy', 'The satellite must know where it flies. Put in the navigator', 'Measure both temperature and light. Is one battery enough?', 'A flight for a whole year. The battery runs flat if nothing charges it', 'A photo, the temperature and the position at once. Count the energy', 'All four instruments in one satellite. Room and energy are tight'],
      E: { junk: n => 'Extra load: a satellite does not need a ' + n.toLowerCase(), comp: 'No brain. Without a computer the satellite decides nothing', power: 'No heart. Without energy nothing switches on', radio: 'No voice. Without a radio Tsupa hears nothing', pay: n => 'The task cannot be done: the ' + n.toLowerCase() + ' is missing', energy: (a, b) => 'Not enough energy: it uses ' + a + ' and gets ' + b + '. Add a source or take something out', long: 'The battery will run flat. A long flight needs a solar panel' },
      win: 'SIGNAL FOUND!', winL: n => n === 0 ? 'Built right on the first launch' : 'Failed launches: ' + n, all: 'All missions complete! ' },
  }, L = k => S[K.lang][k];
  const N = MIS.length; let best = K.load('mb', []); best = Array.from({ length: N }, (_, i) => best[i] || 0);
  let scr = 'menu', t0 = 0, mi = 0, m, slots, left, tries, err = '', errT = -9, res = null, endT = 0, flyT = 0, fullT = -9;
  const go = s => { scr = s; t0 = K.T; };
  function start(i) { mi = i; m = MIS[i]; slots = Array(m.u * 3).fill(null); left = { ...m.shelf }; tries = 0; err = ''; errT = -9; res = null; flyT = 0; go('play'); }
  const budget = () => { let use = 0, give = 0; slots.forEach(id => { if (id) { use += MOD[id].use || 0; give += MOD[id].give || 0; } }); return [use, give]; };
  function put(id) { if (res || flyT || !left[id]) return; const i = slots.indexOf(null); if (i < 0) { fullT = K.T; K.sfx.no(); return; } slots[i] = id; left[id]--; K.sfx.pop(); }
  function take(i) { if (res || flyT || !slots[i]) return; left[slots[i]]++; slots[i] = null; K.sfx.pop(); }
  function check() { // the first thing that is wrong, or ''
    const has = id => slots.includes(id), E = L('E'), nm = L('N'), junk = slots.find(id => id && MOD[id].junk), [use, give] = budget();
    if (junk) return E.junk(nm[junk]); if (!has('comp')) return E.comp; if (!has('batt') && !has('sun')) return E.power; if (!has('radio')) return E.radio;
    const miss = m.need.find(id => !has(id)); if (miss) return E.pay(nm[miss]); if (use > give) return E.energy(use, give); if (m.long && !has('sun')) return E.long; return '';
  }
  function launch() { if (res || flyT) return; const e = check(); if (e) { err = e; errT = K.T; tries++; K.sfx.no(); return; } err = ''; flyT = K.T; K.sfx.whoosh(); }
  function icon(id, x, y, s) {
    if (id === 'sun') { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.1); CH.box2(c, -100, -62, 200, 124, 14, C.blue, 10); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 5; c.beginPath(); for (let i = 1; i < 4; i++) { c.moveTo(-100 + i * 50, -62); c.lineTo(-100 + i * 50, 62); } c.moveTo(-100, 0); c.lineTo(100, 0); c.stroke(); c.restore(); }
    else if (id === 'cam') { c.save(); c.translate(x, y); c.scale(s, s); CH.box2(c, -36, -84, 60, 30, 8, '#8f8aa8', 8); CH.box2(c, -100, -62, 200, 130, 22, '#3a3550', 10); CH.el(c, 0, 4, 48, 48, C.ink, 0); CH.el(c, 0, 4, 34, 34, C.sky, 0); CH.el(c, -12, -8, 10, 10, C.white, 0); CH.el(c, 70, -36, 9, 9, C.red, 0); c.restore(); }
    else if (id === 'gps') { c.save(); c.translate(x, y); c.scale(s, s); CH.box2(c, -110, -84, 220, 168, 18, C.mint, 10); c.beginPath(); c.moveTo(0, 56); c.bezierCurveTo(-60, -6, -44, -66, 0, -66); c.bezierCurveTo(44, -66, 60, -6, 0, 56); c.closePath(); c.fillStyle = C.red; c.fill(); CH.ink(c, 9); CH.el(c, 0, -22, 17, 17, C.white, 0); c.restore(); }
    else CH.part(c, id === 'temp' ? 'sens' : id === 'light' ? 'lsens' : id, x, y, s, K.T, {});
  }
  function modCard(id, x, y, w, h, o = {}) {
    const M = MOD[id]; c.save(); c.translate(x + (o.bad ? Math.sin(K.T * 60) * 8 : 0), y); const k = o.k ?? 1; c.scale(k, k); if (o.dim) c.globalAlpha = .3; card(c, -w / 2, -h / 2, w, h, { r: 26, col: o.col || C.white, sh: o.sh });
    c.save(); rr(c, -w / 2 + 10, -h / 2 + 10, w - 20, h - 62, 18); c.fillStyle = '#1b1456'; c.fill(); c.clip(); icon(id, 0, -26, (h - 62) / 250); c.restore();
    txt(c, L('N')[id], 0, h / 2 - 28, 22, { lw: 0, col: C.ink, max: w - 18 });
    if (M.use || M.give) { const g = !!M.give; c.save(); c.translate(w / 2 - 34, -h / 2 + 30); CH.el(c, 0, 0, 27, 27, g ? C.lime : C.orange, 6); txt(c, (g ? '+' : '−') + (M.give || M.use), 0, 2, 26, { lw: 0, col: C.ink, font: F.txt }); c.restore(); }
    if (o.n > 1) { c.save(); c.translate(-w / 2 + 34, -h / 2 + 30); CH.el(c, 0, 0, 25, 25, C.yellow, 6); txt(c, '×' + o.n, 0, 2, 24, { lw: 0, col: C.ink, font: F.txt }); c.restore(); }
    c.restore();
  }
  function play() {
    K.music = 'think'; const u = K.T - t0, [use, give] = budget(), fly = flyT ? K.T - flyT : -1; K.space('#0d0a2c', '#1b1456');
    if (fly > 1.6 && !res) { const stars = tries === 0 ? 3 : tries === 1 ? 2 : 1; best[mi] = Math.max(best[mi], stars); K.save('mb', best); K.sfx.win(); res = { win: true, stars, title: L('win'), line: (mi === N - 1 ? L('all') : '') + L('winL')(tries), next: mi < N - 1 ? () => start(mi + 1) : null, retry: () => start(mi), menu: () => go('menu') }; endT = K.T; }
    // mission card
    CH.cupa(c, 150, 900, { s: .42, t: K.T, face: fly >= 0 ? 'happy' : 'normal' }); const k0 = spr(u, 2.4, .6);
    if (k0 > 0) { c.save(); c.translate(300, 470); c.scale(k0, k0); card(c, -260, -290, 520, 580, { r: 40 }); txt(c, L('mis') + (mi + 1), 0, -240, 30, { lw: 0, col: C.violet }); txt(c, L('T')[mi], 0, -190, 46, { lw: 0, col: C.ink, max: 480 });
      K.wrap(L('B')[mi], F.txt(34), 460).forEach((l, i) => txt(c, l, 0, -120 + i * 42, 34, { lw: 0, col: C.ink, font: F.txt })); txt(c, L('needs'), -230, 80, 28, { al: 'left', lw: 0, col: C.violet });
      const need = m.need.length ? m.need : []; need.forEach((id, i) => { const x = -170 + i * 116; c.save(); rr(c, x - 52, 108, 104, 104, 20); c.fillStyle = slots.includes(id) ? C.lime : '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 6; c.stroke(); c.clip(); icon(id, x, 160, .36); c.restore(); });
      K.wrap((m.need.length ? '+ ' : '') + L('base'), F.txt(26), 470).forEach((l, i) => txt(c, l, 0, (m.need.length ? 244 : 130) + i * 32, 26, { lw: 0, col: '#5a5670', font: F.txt })); c.restore(); }
    // the satellite frame: three places on every floor, filled from the bottom
    const fx = 900, fw = 480, rh = 172, fy = 800, lift = fly < 0 ? 0 : -Math.pow(fly, 2.2) * 420, shake = K.T - errT < .4 ? Math.sin(K.T * 60) * 10 : 0;
    c.save(); c.translate(shake, lift); if (fly >= 0) for (let i = 0; i < 12; i++) { const yy = fy + 30 + ((K.T * 400 + i * 37) % 160); c.globalAlpha = 1 - (yy - fy - 30) / 160; CH.el(c, fx + (rnd(i) - .5) * 200, yy, 26, 34, i % 2 ? C.orange : C.yellow, 0); } c.globalAlpha = 1;
    card(c, fx - fw / 2 - 16, fy - m.u * rh - 16, fw + 32, m.u * rh + 32, { r: 30, col: '#cdd3ee' }); c.beginPath(); c.moveTo(fx + 150, fy - m.u * rh - 16); c.lineTo(fx + 150, fy - m.u * rh - 80); c.strokeStyle = C.ink; c.lineWidth = 12; c.lineCap = 'round'; c.stroke(); CH.el(c, fx + 150, fy - m.u * rh - 88, 14, 14, C.orange, 7);
    for (let i = 0; i < slots.length; i++) {
      const row = Math.floor(i / 3), x = fx - fw / 2 + 8 + (i % 3) * 156 + 74, y = fy - row * rh - rh / 2, id = slots[i], hov = !res && fly < 0 && id && K.hit('slot' + i, x - 74, y - 80, 148, 160, () => take(i));
      rr(c, x - 72, y - 78, 144, 156, 20); c.fillStyle = '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 6; c.stroke();
      if (id) modCard(id, x, y, 136, 148, { sh: 0, k: hov ? 1.05 : 1 }); else if (fly < 0) txt(c, '+', x, y, 60, { lw: 0, col: 'rgba(255,255,255,.25)' });
    }
    txt(c, m.u + 'U', fx - fw / 2 - 70, fy - m.u * rh / 2, 60, { col: C.yellow, rot: -.08 }); if (fly >= .2) { c.save(); c.translate(fx, fy - m.u * rh - 150); CH.kubik(c, 0, 0, 300, { t: K.T, face: 'happy', yaw: Math.sin(K.T * 3) * .3 }); c.restore(); }
    c.restore();
    // energy meter
    const ex = 660, ey = 880, bar = (lab, v, y, col) => { txt(c, lab, ex, y, 28, { al: 'left', col: '#cfd5ee', lw: 8 }); for (let i = 0; i < 10; i++) CH.box2(c, ex + 170 + i * 33, y - 18, 26, 36, 8, i < v ? col : '#3a3360', 5); txt(c, '' + v, ex + 530, y, 40, { col, lw: 9 }); };
    if (fly < 0) { bar(L('eats'), use, ey, use > give ? C.red : C.orange); bar(L('gives'), give, ey + 56, C.lime); }
    // shelf
    const ids = Object.keys(m.shelf), cols = 3, sx = 1330, sy = 326; txt(c, L('shelf'), 1562, 196, 38, { col: C.yellow });
    ids.forEach((id, j) => { const x = sx + (j % cols) * 232, y = sy + Math.floor(j / cols) * 204, n = left[id], k = spr(u - .2 - j * .05, 2.6, .6); if (k <= 0) return;
      const hov = !res && fly < 0 && n > 0 && K.hit('mod_' + id, x - 108, y - 92, 216, 184, () => put(id)); modCard(id, x, y, 212, 180, { n, dim: !n, k: k * (hov ? 1.05 : 1) }); });
    if (fly < 0 && !res) { K.btn('next', L('go'), 1570, 962, 460, 130, C.lime, launch, { size: 64, k: spr(u - .5, 2.6, .5) }); if (mi === 0 && !slots.some(Boolean)) K.wrap(L('tap'), F.txt(30), 620).forEach((l, i) => txt(c, l, 900, 990 + i * 36, 30, { font: F.txt, col: C.yellow, lw: 8 })); }
    if (K.T - fullT < .7) txt(c, L('full'), fx, fy - m.u * rh / 2, 70, { col: C.red, rot: -.05 });
    if (err && fly < 0) { K.plate(err, 22, { col: C.yellow, size: 36, max: 960, k: spr(K.T - errT, 2.6, .6), x: 880 }); CH.ded(c, 1530, 100, { s: .34, t: K.T }); }
    K.btn('menu', L('menu'), 130, 56, 210, 60, C.white, () => { K.sfx.pop(); go('menu'); }, { size: 26, r: 30 });
    K.corner(false); if (res) K.result(res, K.T - endT, { next: L('next'), retry: L('retry'), menu: L('menu') });
  }
  function menu() { K.music = 'lobby'; K.space(); const u = K.T - t0; CH.cupa(c, 250, 880, { s: .55, t: K.T }); CH.kubik(c, 1680, 860 + Math.sin(K.T * 2.4) * 10, 460, { t: K.T, face: 'happy', yaw: -.4 }); K.levels({ title: L('title'), sub: L('sub'), n: N, stars: best, cols: 4, onPick: start }, u); K.corner(true); }
  K.run({ frame: () => scr === 'menu' ? menu() : play(), esc: () => { if (scr === 'play') go('menu'); } });
  window.GAME = { get s() { return { scr, mi, slots: slots && slots.slice(), left: left && { ...left }, tries, err, flying: !!flyT, res: res && { win: res.win, stars: res.stars }, best: best.slice(), lang: K.lang, budget: slots ? budget() : null }; }, hits: K.hitsList, start, MIS, MOD };
})();
