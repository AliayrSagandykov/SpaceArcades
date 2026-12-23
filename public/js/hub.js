// The hub: a wall of game tiles. A tile opens its game in a frame over the hub; a bar on top leads back.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, { C, PI, TAU, clamp, lerp, spr, rnd, F, rr, card, txt } = A, { c, W, H } = K;
  // max: how many stars (arcade) or levels (session) the game has; 0 = no score
  const GAMES = [
    { id: 'ab', src: 'games/ab.html', max: 30, row: 0, ru: ['ГРАВИТАЦИОННАЯ РОГАТКА', 'Запусти Кубика вокруг планет и сбей Глушил'], en: ['GRAVITY SLINGSHOT', 'Fling Kubik around the planets and pop the Jammers'] },
    { id: 'td', src: 'games/td.html', max: 9, row: 0, ru: ['ЗАЩИТА СИГНАЛА', 'Расставь антенны и не дай заглушить связь'], en: ['SIGNAL DEFENCE', 'Place antennas and keep the link alive'] },
    { id: 'mb', src: 'games/mb.html', max: 24, row: 0, ru: ['КОНСТРУКТОР МИССИЙ', 'Собери спутник под задание и посчитай энергию'], en: ['MISSION BUILDER', 'Build a satellite for the task and count the energy'] },
    { id: 'sim', src: 'sim/index.html', max: 0, row: 0, ru: ['СИМУЛЯТОР СБОРКИ', 'Собери настоящий кубсат в 3D, деталь за деталью'], en: ['ASSEMBLY SIMULATOR', 'Build a real CubeSat in 3D, part by part'] },
    { id: 's1', src: 'games/s1.html', max: 5, row: 1, ru: ['СЕАНС 1. БИП-БИП', 'Первое знакомство со спутниками'], en: ['SESSION 1. BEEP-BEEP', 'A first look at satellites'] },
    { id: 's2', src: 'games/s2.html', max: 5, row: 1, ru: ['СЕАНС 2. ОРБИТА', 'Почему спутник не падает'], en: ['SESSION 2. ORBIT', 'Why a satellite does not fall'] },
    { id: 's3', src: 'games/s3.html', max: 5, row: 1, ru: ['СЕАНС 3. СБОРКА', 'Провода, питание и чек-лист'], en: ['SESSION 3. ASSEMBLY', 'Wires, power and the checklist'] },
  ];
  const S = { ru: { title: 'КУБСАТ-АРКАДА', sub: 'Выбери игру и собери все звёзды', quiz: 'СЕАНСЫ СВЯЗИ: ВОПРОСЫ С ГОЛОСОМ', lv: 'уровни', back: '← Все игры', fs: 'На весь экран', all: 'ВСЕ ЗВЁЗДЫ' },
    en: { title: 'CUBESAT ARCADE', sub: 'Pick a game and collect every star', quiz: 'RADIO SESSIONS: VOICED QUESTIONS', lv: 'levels', back: '← All games', fs: 'Full screen', all: 'ALL STARS' } }, L = k => S[K.lang][k];
  const sum = a => (Array.isArray(a) ? a : []).reduce((s, v) => s + (v || 0), 0), prog = {};
  const read = () => GAMES.forEach(g => { prog[g.id] = g.row ? Math.max(prog[g.id] || 0, +K.load(g.id, 0) || 0) : sum(K.load(g.id, [])); }); read();
  // ---------- the frame over the hub ----------
  const ov = document.getElementById('ov'), ttl = document.getElementById('ttl'), back = document.getElementById('back'), fs = document.getElementById('fs'), list = document.getElementById('list');
  let cur = null, fr = null, t0 = 0, poll = 0;
  function peek() { // read what the open game exposes: session levels passed and the language picked inside it
    try { const s = fr && fr.contentWindow && fr.contentWindow.GAME && fr.contentWindow.GAME.s; if (!s) return;
      if (cur.row && s.passed > (prog[cur.id] || 0)) { prog[cur.id] = s.passed; K.save(cur.id, s.passed); }
      if ((s.lang === 'ru' || s.lang === 'en') && s.lang !== K.lang) K.setLang(s.lang); } catch (e) {}
  }
  function open(g) { if (cur) return; cur = g; fr = document.createElement('iframe'); fr.title = g[K.lang][0]; fr.allow = 'fullscreen; autoplay'; const pg = window.PAGES && window.PAGES[g.id]; if (pg) fr.srcdoc = pg; else fr.src = g.src; ov.appendChild(fr); ov.hidden = false; ttl.textContent = g[K.lang][0]; back.textContent = L('back'); fs.textContent = L('fs'); poll = setInterval(peek, 700); fr.addEventListener('load', () => { try { fr.contentWindow.focus(); } catch (e) {} }); }
  function close() { if (!cur) return; peek(); clearInterval(poll); fr.remove(); fr = null; cur = null; ov.hidden = true; read(); }
  back.addEventListener('click', close);
  fs.addEventListener('click', () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} });
  GAMES.forEach(g => { const b = document.createElement('button'); b.type = 'button'; b.textContent = g.ru[0]; b.addEventListener('click', () => open(g)); list.appendChild(b); });
  // ---------- tile pictures, drawn in a box of w x h around 0,0 ----------
  function jam(x, y, r, t) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2 + x) * .12); c.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, q = r * (i % 2 ? .78 : 1.08); i ? c.lineTo(Math.cos(a) * q, Math.sin(a) * q) : c.moveTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fillStyle = '#8f8aa8'; c.fill(); CH.ink(c, 7); for (const s of [-1, 1]) { CH.el(c, s * r * .3, -r * .1, r * .2, r * .23, C.white, 5); CH.el(c, s * r * .3, -r * .06, r * .08, r * .1, C.ink, 0); } c.restore(); }
  function globe(x, y, r, col, ring) { CH.el(c, x, y, r, r, col, 8); c.save(); c.beginPath(); c.arc(x, y, r - 4, 0, TAU); c.clip(); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(x - r * .3, y - r * .35, r * .5, r * .22, -.4, 0, TAU); c.fill(); c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x + r * .3, y + r * .4, r * .6, r * .3, -.4, 0, TAU); c.fill(); c.restore(); if (ring) { c.beginPath(); c.ellipse(x, y, r * 1.55, r * .42, -.3, 0, TAU); c.strokeStyle = C.yellow; c.lineWidth = 9; c.stroke(); } }
  const ART = {
    ab(w, h, t) { globe(w * .12, h * .06, 62, C.mint, 1); c.setLineDash([4, 20]); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 8; c.beginPath(); c.moveTo(-w * .42, h * .34); c.quadraticCurveTo(-w * .05, -h * .62, w * .34, -h * .08); c.stroke(); c.setLineDash([]); jam(w * .36, h * .12, 40, t); CH.kubik(c, -w * .26, -h * .02 + Math.sin(t * 3) * 5, 190, { t, face: 'wow', yaw: .5, roll: -.25 }); },
    td(w, h, t) { c.strokeStyle = '#3a2f8a'; c.lineWidth = 70; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-w * .6, h * .22); c.lineTo(-w * .05, h * .22); c.lineTo(-w * .05, -h * .2); c.lineTo(w * .6, -h * .2); c.stroke(); const k = (t * .25) % 1; jam(lerp(-w * .5, -w * .12, k), h * .22, 30, t); jam(lerp(-w * .72, -w * .34, k), h * .22, 30, t + 1); c.strokeStyle = C.lime; c.lineWidth = 8; c.beginPath(); c.moveTo(w * .2, h * .18); c.lineTo(lerp(-w * .5, -w * .12, k), h * .22); c.stroke(); CH.cupa(c, w * .25, h * .3, { s: .3, t }); },
    mb(w, h, t) { card(c, -168, -74, 336, 148, { r: 22, col: '#cdd3ee', sh: 0 }); ['comp', 'batt', 'radio'].forEach((id, i) => { const x = -106 + i * 106; rr(c, x - 46, -62, 92, 124, 14); c.fillStyle = '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); c.save(); c.clip(); CH.part(c, id, x, 0 + (i === Math.floor(t * 1.2) % 3 ? -6 : 0), .36, t, {}); c.restore(); }); },
    sim(w, h, t) { const a = Math.sin(t * .8) * .25, P = (x, y, z) => [(x * Math.cos(a) - z * Math.sin(a)) * 1, y + (x * Math.sin(a) + z * Math.cos(a)) * .36], q = 74, V = [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(v => P(v[0] * q, v[1] * q, v[2] * q));
      for (let i = 0; i < 3; i++) { const y = (i - 1) * 44, B = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(v => P(v[0] * q * .86, y, v[1] * q * .86)); c.beginPath(); B.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = [C.mint, C.yellow, C.orange][i]; c.fill(); CH.ink(c, 5); }
      c.strokeStyle = '#e8ecff'; c.lineWidth = 9; c.lineJoin = 'round'; for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) { c.beginPath(); c.moveTo(V[i][0], V[i][1]); c.lineTo(V[j][0], V[j][1]); c.stroke(); } card(c, w * .24, -h * .4, 92, 54, { r: 20, col: C.yellow, sh: 0, lw: 5 }); txt(c, '3D', w * .24 + 46, -h * .4 + 29, 28, { lw: 0, col: C.ink }); },
    s1(w, h, t) { CH.ded(c, -w * .1, h * .1, { s: .36, t, beep: Math.sin(t * 5) > .3 ? 1 : 0 }); for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; c.beginPath(); c.arc(w * .1, -h * .05, 30 + k * 110, -.6, .6); c.strokeStyle = C.yellow; c.globalAlpha = 1 - k; c.lineWidth = 9; c.lineCap = 'round'; c.stroke(); } c.globalAlpha = 1; },
    s2(w, h, t) { globe(0, h * .1, 58, C.sky); c.beginPath(); c.ellipse(0, h * .1, w * .34, h * .34, 0, 0, TAU); c.setLineDash([4, 18]); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 7; c.stroke(); c.setLineDash([]); const a = t * .9; CH.kubik(c, Math.cos(a) * w * .34, h * .1 + Math.sin(a) * h * .34, 110, { t, face: 'happy', yaw: Math.cos(a) * .5 }); },
    s3(w, h, t) { CH.part(c, 'esp', -w * .16, h * .04, .5, t, {}); CH.part(c, 'wires', w * .2, h * .04, .46, t, {}); },
  };
  function tile(g, x, y, w, h, u, i) {
    const k = spr(u - .15 - i * .06, 2.6, .55); if (k <= 0) return; const hov = K.hit('g_' + g.id, x - w / 2, y - h / 2, w, h, () => { K.sfx.pop(); open(g); }), big = !g.row, ph = big ? h - 150 : h - 24, pw = big ? w - 24 : 230, n = prog[g.id] || 0, done = g.max && n >= g.max;
    c.save(); c.translate(x, y + (hov ? -8 : 0)); c.scale(k, k); card(c, -w / 2, -h / 2, w, h, { r: 40, col: hov ? '#fff6c9' : C.white });
    const px = big ? 0 : -w / 2 + 12 + pw / 2, py = big ? -h / 2 + 12 + ph / 2 : 0; c.save(); c.translate(px, py); rr(c, -pw / 2, -ph / 2, pw, ph, 30); c.fillStyle = '#17114a'; c.fill(); c.save(); c.clip(); for (let j = 0; j < 14; j++) { c.fillStyle = 'rgba(255,255,255,' + (.3 + rnd(j + i * 9) * .5) + ')'; c.fillRect((rnd(j * 7 + i) - .5) * pw, (rnd(j * 3 + i * 5) - .5) * ph, 4, 4); } ART[g.id](Math.min(pw, 380), Math.min(ph, 210), K.T + i); c.restore(); c.strokeStyle = C.ink; c.lineWidth = 6; rr(c, -pw / 2, -ph / 2, pw, ph, 30); c.stroke(); c.restore();
    const tx = big ? 0 : px + pw / 2 + (w - pw - 24) / 2, tw = big ? w - 44 : w - pw - 60, ty = big ? h / 2 - 108 : -44; txt(c, g[K.lang][0], tx, ty, big ? 30 : 32, { lw: 0, col: C.ink, max: tw });
    K.wrap(g[K.lang][1], F.txt(big ? 25 : 27), tw).slice(0, 2).forEach((l, j) => txt(c, l, tx, ty + (big ? 40 : 46) + j * (big ? 29 : 32), big ? 25 : 27, { lw: 0, col: '#5a5670', font: F.txt }));
    if (g.max) { const lab = g.row ? L('lv') + ' ' + n + '/' + g.max : '★ ' + n + '/' + g.max, cw = g.row ? 190 : 150, cx = big ? w / 2 - cw / 2 - 26 : tx, cy = big ? -h / 2 + 46 : h / 2 - 46; card(c, cx - cw / 2, cy - 22, cw, 44, { r: 22, col: done ? C.lime : n ? C.yellow : '#e3e6f5', sh: 0, lw: 5 }); txt(c, lab, cx, cy + 2, 24, { lw: 0, col: C.ink, font: F.txt }); }
    c.restore();
  }
  function frame() {
    if (cur) { K.music = ''; return; } K.music = 'lobby'; K.space(); const u = K.T - t0, all = GAMES.filter(g => !g.row).reduce((s, g) => s + (prog[g.id] || 0), 0), top = GAMES.filter(g => !g.row).reduce((s, g) => s + g.max, 0);
    txt(c, L('title'), 80, 92, 86, { al: 'left', col: C.yellow, k: spr(u, 2.4, .5), max: 1000 }); txt(c, L('sub'), 84, 168, 36, { al: 'left', font: F.txt, col: '#cfd5ee', lw: 9, max: 900 });
    card(c, 1100, 28, 250, 60, { r: 30, col: all >= top ? C.lime : C.white, sh: 0, lw: 6 }); txt(c, '★ ' + all + ' / ' + top, 1225, 60, 30, { lw: 0, col: C.ink, font: F.txt });
    GAMES.filter(g => !g.row).forEach((g, i) => tile(g, 285 + i * 450, 430, 420, 400, u, i));
    txt(c, L('quiz'), 84, 690, 30, { al: 'left', col: '#b9b3ff', lw: 8, k: spr(u - .5, 2.4, .6) });
    GAMES.filter(g => g.row).forEach((g, i) => tile(g, 368 + i * 592, 870, 566, 250, u, i + 4));
    K.corner(true);
  }
  K.run({ frame });
  window.HUB = { get s() { return { open: cur && cur.id, prog: { ...prog }, lang: K.lang }; }, hits: K.hitsList, open: id => open(GAMES.find(g => g.id === id)), close, frame: () => fr };
})();
