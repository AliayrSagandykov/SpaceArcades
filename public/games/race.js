// "Rocket race": fly up the track, dodge asteroids, grab fuel, beat three rival rockets. Place 1, 2 or 3 gives 3, 2 or 1 stars.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, { C, PI, TAU, clamp, lerp, spr, rnd, F, rr, card, txt } = A, { c, W, H } = K;
  const X0 = 400, X1 = 1520, PY = 800, VREF = 520; // track edges, the player's height on screen, reference speed
  // sky colours, decor, length, rival pace, how often each thing comes: rock, fuel, ring, cloud
  const TR = [
    { sky: ['#5cc8ff', '#b9ecff'], decor: 'cloud', D: 22000, pace: 0.93, gap: 430, w: [5, 3, 2, 0] },
    { sky: ['#2f5bff', '#5cc8ff'], decor: 'cloud', D: 25000, pace: 0.97, gap: 400, w: [6, 3, 2, 1] },
    { sky: ['#17132b', '#2f3f9f'], decor: 'earth', D: 28000, pace: 1, gap: 370, w: [7, 3, 2, 1] },
    { sky: ['#17132b', '#3b4268'], decor: 'moon', D: 31000, pace: 1.03, gap: 345, w: [7, 3, 2, 2] },
    { sky: ['#1a0f33', '#4a2a55'], decor: 'rocks', D: 34000, pace: 1.05, gap: 320, w: [9, 3, 2, 1] },
    { sky: ['#2a0f1f', '#a33a1f'], decor: 'mars', D: 37000, pace: 1.07, gap: 300, w: [8, 3, 2, 3] },
    { sky: ['#0f1433', '#6a4f9f'], decor: 'saturn', D: 40000, pace: 1.09, gap: 285, w: [9, 3, 3, 3] },
    { sky: ['#0a0822', '#33265e'], decor: 'stars', D: 44000, pace: 1.11, gap: 270, w: [10, 3, 3, 3] },
  ];
  const RK = [{ vmax: 520, steer: 1050, tough: .45, col: C.orange }, { vmax: 500, steer: 1500, tough: .45, col: C.lime }, { vmax: 505, steer: 1050, tough: .72, col: C.sky }];
  const RIV = [{ col: C.pink, k: 1 }, { col: C.yellow, k: .97 }, { col: C.violet, k: .94 }];
  const S = {
    ru: { title: 'ГОНКИ РАКЕТ', sub: 'Облетай астероиды, собирай топливо и приди первым', menu: 'ТРАССЫ', next: 'ДАЛЬШЕ', retry: 'ЕЩЁ РАЗ', boost: 'УСКОРЕНИЕ', place: 'МЕСТО', pick: 'ВЫБЕРИ РАКЕТУ', go: 'СТАРТ!', fin: 'ФИНИШ', early: 'РАНО!', perfect: 'ОТЛИЧНЫЙ СТАРТ!', hint: 'Двигай мышкой или стрелками. ПРОБЕЛ или кнопка: ускорение. Нажми ускорение точно на СТАРТ', fuel: 'ТОПЛИВО',
      T: ['СТАРТОВАЯ ПЛОЩАДКА', 'СКВОЗЬ ОБЛАКА', 'ОРБИТА', 'ЛУНА', 'ПОЯС АСТЕРОИДОВ', 'МАРС', 'КОЛЬЦА САТУРНА', 'К ЗВЁЗДАМ'], RN: ['СТРЕЛА', 'ЮЛА', 'ТАНК'], RD: ['самая быстрая', 'лучше всех рулит', 'не боится ударов'],
      win: n => ['ПОБЕДА!', 'ВТОРОЕ МЕСТО', 'ТРЕТЬЕ МЕСТО', 'ЧЕТВЁРТОЕ МЕСТО'][n - 1], line: n => n === 1 ? 'Ты пришёл первым!' : n < 4 ? 'Хорошая гонка. До первого места совсем чуть-чуть' : 'Соперники быстрее. Собирай топливо и не задевай астероиды', all: 'Все трассы пройдены! ' },
    en: { title: 'ROCKET RACE', sub: 'Dodge asteroids, grab fuel and finish first', menu: 'TRACKS', next: 'NEXT', retry: 'AGAIN', boost: 'BOOST', place: 'PLACE', pick: 'PICK A ROCKET', go: 'GO!', fin: 'FINISH', early: 'TOO EARLY!', perfect: 'PERFECT START!', hint: 'Move the mouse or use the arrows. SPACE or the button: boost. Hit boost right on GO', fuel: 'FUEL',
      T: ['LAUNCH PAD', 'THROUGH THE CLOUDS', 'ORBIT', 'THE MOON', 'ASTEROID BELT', 'MARS', 'RINGS OF SATURN', 'TO THE STARS'], RN: ['ARROW', 'SPINNER', 'TANK'], RD: ['the fastest', 'steers best', 'shrugs off hits'],
      win: n => ['VICTORY!', 'SECOND PLACE', 'THIRD PLACE', 'FOURTH PLACE'][n - 1], line: n => n === 1 ? 'You came first!' : n < 4 ? 'A good race. First place is very close' : 'The rivals are faster. Grab fuel and keep off the asteroids', all: 'All tracks done! ' },
  }, L = k => S[K.lang][k];
  const N = TR.length; let best = K.load('race', []); best = Array.from({ length: N }, (_, i) => best[i] || 0); let rocketI = +K.load('race_rocket', 0) || 0;
  let scr = 'menu', t0 = 0, ti = 0, R = null, res = null, endT = 0, auto = 0, keyL = false, keyR = false, usePtr = true;
  const go = s => { scr = s; t0 = K.T; };
  function build(i) { // the things on the track, the same every time for a given track
    const t = TR[i], rd = n => rnd(n + i * 977), obs = [], tot = t.w.reduce((a, b) => a + b, 0); let n = 0;
    for (let s = 1500; s < t.D - 900; s += t.gap * (.8 + rd(n * 5) * .5)) { n++; let r = rd(n * 5 + 1) * tot, kind = 0; while (r >= t.w[kind]) { r -= t.w[kind]; kind++; } const x = X0 + 90 + rd(n * 5 + 2) * (X1 - X0 - 180);
      if (kind === 0) { obs.push({ k: 'rock', s, x, r: 44 + rd(n * 5 + 3) * 16 }); if (rd(n * 5 + 4) < .2 + i * .06) { const x2 = x + (x < 960 ? 1 : -1) * (300 + rd(n * 5 + 3) * 200); obs.push({ k: 'rock', s: s + 40, x: clamp(x2, X0 + 80, X1 - 80), r: 46 }); } }
      else if (kind === 1) obs.push({ k: 'fuel', s, x, r: 40 }); else if (kind === 2) obs.push({ k: 'ring', s, x, r: 70 }); else { const wd = 380 + rd(n * 5 + 3) * 200, cx = clamp(x, X0 + wd / 2, X1 - wd / 2); obs.push({ k: 'cloud', s, x: cx, w: wd, len: 420 }); } }
    return obs;
  }
  function start(i) {
    ti = i; const t = TR[i], rk = RK[rocketI];
    R = { t: 0, s: 0, v: 0, x: 960, tx: 960, tank: 1, boostT: 0, ringT: 0, stun: 0, slow: false, obs: build(i), cd: 3.2, started: false, early: 0, perfect: 0, fin: 0, place: 1, shake: 0, hits: 0, tilt: 0,
      riv: RIV.map((r, j) => ({ s: 0, v: 0, x: X0 + 220 + j * 340, base: VREF * t.pace * r.k, ph: j * 2.1, col: r.col, fin: 0, slowT: 0, next: 2500 + j * 700 })), rk };
    res = null; go('play');
  }
  function boost() { if (!R || res) return; if (!R.started) { if (R.cd > .25) { R.early = 1; R.cd += .0; K.sfx.no(); } return; } if (R.t < .4 && !R.perfect) { R.perfect = R.t + 1e-3; R.ringT = 2; K.sfx.ok(); return; } if (R.tank >= 1 && R.boostT <= 0) { R.tank -= 1; R.boostT = 1.3; K.sfx.whoosh(); } }
  function step(dt) {
    if (!R.started) { R.cd -= dt; if (R.cd <= 0) { R.started = true; R.t = 0; if (R.early) R.stun = .9; K.sfx.win(); } return; } R.t += dt; const rk = R.rk, t = TR[ti];
    if (auto) { let dodge = null; for (const o of R.obs) { const d = o.s - R.s; if (d < -60 || d > 520 || o.gone) continue; if (o.k === 'rock' && Math.abs(o.x - R.tx) < o.r + 70 && auto === 1) { dodge = o; break; } if ((o.k === 'fuel' || o.k === 'ring') && Math.abs(o.x - R.x) < 400 && d > 150 && !dodge && auto === 1) R.tx = o.x; }
      if (dodge) R.tx = clamp(dodge.x + (R.x >= dodge.x ? 1 : -1) * (dodge.r + 110), X0 + 60, X1 - 60); if (auto === 1 && R.tank >= 1 && R.boostT <= 0 && R.stun <= 0) boost(); }
    else if (keyL || keyR) { usePtr = false; R.tx += ((keyR ? 1 : 0) - (keyL ? 1 : 0)) * rk.steer * dt; } else if (usePtr) R.tx = K.ptr.x;
    R.tx = clamp(R.tx, X0 + 50, X1 - 50); const dx = clamp(R.tx - R.x, -rk.steer * dt, rk.steer * dt); R.x += dx; R.tilt = lerp(R.tilt, clamp(dx / dt / rk.steer, -1, 1) * .35, .2);
    R.boostT -= dt; R.ringT -= dt; R.stun -= dt; R.shake = Math.max(0, R.shake - dt); R.slow = false;
    for (const o of R.obs) { if (o.gone) continue; const d = o.s - R.s; if (d > 700) break; if (d < -200) continue;
      if (o.k === 'cloud') { if (d < 60 && d > -o.len && Math.abs(o.x - R.x) < o.w / 2) R.slow = true; continue; }
      if (Math.abs(d) < o.r + 34 && Math.abs(o.x - R.x) < o.r + 30 && !R.fin) { o.gone = R.t; if (o.k === 'rock') { R.v *= rk.tough; R.stun = .6; R.shake = .4; R.hits++; K.sfx.boom(); } else if (o.k === 'fuel') { R.tank = Math.min(3, R.tank + 1); K.sfx.coin(); } else { R.ringT = 1.4; K.sfx.ok(); } } }
    const goal = R.fin ? 260 : rk.vmax * (R.slow ? .55 : 1) * (R.boostT > 0 ? 1.55 : 1) * (R.ringT > 0 ? 1.3 : 1) * (R.stun > 0 ? .5 : 1); R.v += (goal - R.v) * clamp(dt * (goal > R.v ? 2.4 : 1.6)); R.s += R.v * dt;
    for (const r of R.riv) { if (r.s > r.next) { r.next += 2200 + rnd(Math.floor(r.s) + ti) * 3800; r.slowT = .9; } r.slowT -= dt; const band = 1 + .07 * clamp((R.s - r.s) / 900, -1, 1), g2 = r.fin ? 260 : r.base * band * (1 + .06 * Math.sin(R.t * .9 + r.ph)) * (r.slowT > 0 ? .5 : 1); r.v += (g2 - r.v) * clamp(dt * 2); r.s += r.v * dt; r.x = X0 + 200 + (r.ph / 2.1) * 360 + Math.sin(R.t * .7 + r.ph) * 130; if (!r.fin && r.s >= t.D) r.fin = R.t; }
    R.place = 1 + R.riv.filter(r => r.fin ? !R.fin || r.fin < R.fin : !R.fin && r.s > R.s).length;
    if (!R.fin && R.s >= t.D) { R.fin = R.t; const pl = R.place, st = pl === 1 ? 3 : pl === 2 ? 2 : pl === 3 ? 1 : 0; if (st) { best[ti] = Math.max(best[ti], st); K.save('race', best); K.sfx.win(); } else K.sfx.no();
      res = { win: st > 0, stars: st, title: L('win')(pl), line: (pl === 1 && ti === N - 1 ? L('all') : '') + L('line')(pl), next: st > 0 && ti < N - 1 ? () => start(ti + 1) : null, retry: () => start(ti), menu: () => go('menu') }; endT = K.T + 1.2; }
  }
  function rocket(x, y, col, o = {}) {
    c.save(); c.translate(x, y); c.rotate(o.tilt || 0); const k = o.k || 1; c.scale(k, k);
    if (o.flame) { const f = o.flame * (1 + .2 * Math.sin(K.T * 40)); c.beginPath(); c.moveTo(-20, 52); c.quadraticCurveTo(0, 60 + 110 * f, 20, 52); c.closePath(); c.fillStyle = C.orange; c.fill(); c.beginPath(); c.moveTo(-10, 52); c.quadraticCurveTo(0, 56 + 60 * f, 10, 52); c.closePath(); c.fillStyle = C.yellow; c.fill(); }
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 22, 12); c.lineTo(sx * 52, 58); c.lineTo(sx * 22, 46); c.closePath(); c.fillStyle = col; c.fill(); CH.ink(c, 7); }
    c.beginPath(); c.moveTo(0, -78); c.bezierCurveTo(34, -44, 32, 20, 24, 54); c.lineTo(-24, 54); c.bezierCurveTo(-32, 20, -34, -44, 0, -78); c.closePath(); c.fillStyle = C.white; c.fill(); CH.ink(c, 8);
    c.save(); c.clip(); c.fillStyle = col; c.fillRect(-40, -80, 80, 36); c.fillRect(-40, 34, 80, 24); c.restore(); CH.el(c, 0, -8, 15, 15, C.sky, 6); CH.el(c, -5, -13, 4, 4, C.white, 0); if (o.stun) { c.globalAlpha = .6; txt(c, '★', 30, -70, 30, { col: C.yellow, lw: 6, rot: K.T * 8 }); c.globalAlpha = 1; } c.restore();
  }
  function decor(t, s) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, t.sky[0]); g.addColorStop(1, t.sky[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); const d = t.decor;
    if (d !== 'cloud') for (let i = 0; i < 70; i++) { const y = (rnd(i + 9) * H + s * (.05 + rnd(i) * .1)) % H; c.globalAlpha = .4 + rnd(i + 5) * .6; c.fillStyle = C.white; c.fillRect(rnd(i + 3) * W, y, 3 + rnd(i) * 3, 3 + rnd(i) * 3); } c.globalAlpha = 1;
    if (d === 'cloud') for (let i = 0; i < 9; i++) { const y = ((rnd(i + 9) * (H + 400) + s * (.2 + rnd(i) * .25)) % (H + 400)) - 200, x = rnd(i + 3) * W; c.globalAlpha = .75; for (let j = 0; j < 4; j++) CH.el(c, x + (j - 1.5) * 70, y + (j % 2) * 18, 70, 44, C.white, 0); c.globalAlpha = 1; }
    const big = (x, y, r, col, ring) => { CH.el(c, x, y, r, r, col, 10); c.save(); c.beginPath(); c.arc(x, y, r - 5, 0, TAU); c.clip(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + r * .3, y + r * .3, r * .9, r * .7, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(x + (rnd(j) - .5) * r * 1.4, y + (rnd(j + 5) - .5) * r * 1.4, r * .18, r * .13, 0, 0, TAU); c.fill(); } c.restore(); if (ring) { c.beginPath(); c.ellipse(x, y, r * 1.7, r * .4, -.3, 0, TAU); c.strokeStyle = C.yellow; c.lineWidth = 16; c.stroke(); } };
    const py = 240 + s * .012; if (d === 'earth') big(190, py + 300, 240, C.blue); if (d === 'moon') big(1730, py, 200, '#c2c6dc'); if (d === 'mars') big(180, py, 210, C.orange); if (d === 'saturn') big(1740, py, 150, '#e0b060', 1);
    if (d === 'rocks') for (let i = 0; i < 12; i++) { const y = ((rnd(i + 40) * (H + 200) + s * .3) % (H + 200)) - 100, x = i % 2 ? rnd(i + 50) * 330 : W - rnd(i + 50) * 330; CH.el(c, x, y, 30 + rnd(i) * 40, 24 + rnd(i) * 30, '#5a5670', 7); }
  }
  function thing(o, y) {
    if (o.k === 'rock') { c.save(); c.translate(o.x, y); c.rotate(o.s * .01 + K.T); c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = o.r * (.82 + rnd(i + Math.floor(o.s)) * .3); i ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fillStyle = '#8f8aa8'; c.fill(); CH.ink(c, 8); CH.el(c, -o.r * .25, -o.r * .2, o.r * .2, o.r * .16, '#6a6585', 0); CH.el(c, o.r * .3, o.r * .25, o.r * .14, o.r * .11, '#6a6585', 0); c.restore(); }
    else if (o.k === 'fuel') { c.save(); c.translate(o.x, y + Math.sin(K.T * 5 + o.s) * 6); CH.box2(c, -26, -32, 52, 68, 12, C.lime, 8); CH.box2(c, -12, -46, 24, 16, 5, C.ink, 0); c.beginPath(); [[6, -22], [-12, 6], [0, 6], [-6, 28], [12, 0], [0, 0]].forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = C.yellow; c.fill(); CH.ink(c, 5); c.restore(); }
    else if (o.k === 'ring') { c.beginPath(); c.ellipse(o.x, y, o.r, o.r * .42, 0, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 24; c.stroke(); c.strokeStyle = C.yellow; c.lineWidth = 12; c.stroke(); for (let i = 0; i < 3; i++) A.arrow(c, o.x - 30 + i * 30, y + 14 - ((K.T * 60 + i * 12) % 30), -PI / 2, 26, { w: 10, lw: 5, col: C.lime }); }
    else { c.save(); c.globalAlpha = .78; for (let i = 0; i < 7; i++) { const px = o.x + (rnd(i + Math.floor(o.s)) - .5) * (o.w - 120), py = y + rnd(i + 3 + Math.floor(o.s)) * o.len * .9 + 30; CH.el(c, px + Math.sin(K.T * 2 + i) * 8, py, 90, 56, '#4a4563', 0); } c.globalAlpha = 1; for (let i = 0; i < 3; i++) { const px = o.x + (i - 1) * o.w * .28, py = y + o.len * (.3 + .2 * i); c.beginPath(); c.moveTo(px + 6, py - 20); c.lineTo(px - 10, py + 2); c.lineTo(px + 4, py + 2); c.lineTo(px - 6, py + 22); c.strokeStyle = C.yellow; c.lineWidth = 6; c.lineJoin = 'round'; c.globalAlpha = .5 + .5 * Math.sin(K.T * 9 + i * 2); c.stroke(); c.globalAlpha = 1; } c.restore(); }
  }
  function play() {
    K.music = 'think'; const t = TR[ti]; if (!res || K.T < endT + 3) { let acc = K.DT * K.warp, n = Math.max(1, Math.ceil(acc * 120)); for (let i = 0; i < n; i++) step(acc / n); }
    c.save(); if (R.shake > 0) c.translate((Math.random() - .5) * 26 * R.shake, (Math.random() - .5) * 26 * R.shake); decor(t, R.s);
    c.fillStyle = 'rgba(10,8,40,.22)'; c.fillRect(X0, 0, X1 - X0, H); c.setLineDash([36, 44]); c.lineDashOffset = -R.s; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 10; for (const x of [X0, X1]) { c.beginPath(); c.moveTo(x, -50); c.lineTo(x, H + 50); c.stroke(); } c.setLineDash([]); c.lineDashOffset = 0;
    const fy = PY - (t.D - R.s); if (fy > -100 && fy < H + 100) { for (let i = 0; i < 28; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? C.ink : C.white; c.fillRect(X0 + i * 40, fy - 40 + j * 40, 40, 40); } txt(c, L('fin'), 960, fy - 90, 70, { col: C.yellow }); }
    if (R.s < 900) { const sy = PY + R.s + 70; CH.box2(c, X0, sy, X1 - X0, 400, 0, '#3a3360', 0); c.fillStyle = C.yellow; for (let i = 0; i < 14; i++) c.fillRect(X0 + i * 80, sy, 40, 16); }
    for (const o of R.obs) { const y = PY - (o.s - R.s); if (y < -500) break; if (y > H + 200) continue; if (o.gone) { const a = R.t - o.gone; if (a < .3) { c.globalAlpha = 1 - a / .3; CH.el(c, o.x, y, o.r * (1 + a * 3), o.r * (1 + a * 3), o.k === 'rock' ? C.white : C.yellow, 0); c.globalAlpha = 1; } continue; } thing(o, y - (o.k === 'cloud' ? o.len : 0)); }
    for (const r of R.riv) { const y = PY - (r.s - R.s); if (y > -200 && y < H + 200) rocket(r.x, y, r.col, { flame: r.v / VREF, k: .9, tilt: Math.cos(R.t * .7 + r.ph) * .12 }); }
    rocket(R.x, PY, R.rk.col, { flame: R.started ? R.v / VREF * (R.boostT > 0 || R.ringT > 0 ? 1.6 : 1) : .25, tilt: R.tilt, stun: R.stun > 0 }); if (R.slow) txt(c, '⚡', R.x + 60, PY - 40, 40, { col: C.yellow, lw: 8 }); c.restore();
    // left: progress and place; right: fuel and the boost button
    card(c, 60, 150, 250, 700, { r: 40, col: 'rgba(23,19,43,.75)', sh: 0, lw: 6 }); txt(c, L('place'), 185, 200, 26, { col: C.white, lw: 0 }); txt(c, R.place + '/4', 185, 270, 80, { col: R.place === 1 ? C.lime : C.yellow });
    const by0 = 800, by1 = 350; c.beginPath(); c.moveTo(185, by0); c.lineTo(185, by1); c.strokeStyle = '#5a5670'; c.lineWidth = 14; c.lineCap = 'round'; c.stroke(); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? C.ink : C.white; c.fillRect(155 + (i % 3) * 20, by1 - 28 + Math.floor(i / 3) * 12, 20, 12); }
    R.riv.forEach((r, j) => CH.el(c, 185 + (j - 1) * 36, lerp(by0, by1, clamp(r.s / t.D)), 15, 15, r.col, 6)); rocket(185, lerp(by0, by1, clamp(R.s / t.D)), R.rk.col, { k: .42 });
    card(c, 1610, 150, 250, 330, { r: 40, col: 'rgba(23,19,43,.75)', sh: 0, lw: 6 }); txt(c, L('fuel'), 1735, 200, 26, { col: C.white, lw: 0 }); for (let i = 0; i < 3; i++) CH.box2(c, 1680, 400 - i * 66, 110, 54, 14, i < R.tank ? (R.boostT > 0 ? C.orange : C.lime) : '#3a3360', 7);
    K.btn('next', L('boost'), 1735, 640, 250, 250, R.tank >= 1 || !R.started ? C.orange : '#8f8aa8', boost, { size: 30, r: 125 }); txt(c, Math.round(R.v * 3.6) + ' км/ч'.replace('км/ч', K.lang === 'ru' ? 'км/ч' : 'km/h'), 1735, 840, 34, { col: C.white, lw: 8, font: F.txt });
    if (!R.started) { const n = Math.ceil(R.cd - .2); for (let i = 0; i < 3; i++) CH.el(c, 860 + i * 100, 300, 40, 40, R.cd < 3.2 - (i + 1) * .9 ? C.red : '#3a3360', 8); if (n >= 1 && n <= 3) txt(c, '' + n, 960, 470, 190, { col: C.yellow }); if (R.early) txt(c, L('early'), 960, 620, 60, { col: C.red }); if (ti === 0) K.plate(L('hint'), 930, { size: 32, max: 1000, col: C.yellow }); }
    else if (R.t < 1.1) { for (let i = 0; i < 3; i++) CH.el(c, 860 + i * 100, 300, 40, 40, C.lime, 8); txt(c, L('go'), 960, 470, 150, { col: C.lime, k: spr(R.t, 3, .5) }); if (R.perfect) txt(c, L('perfect'), 960, 620, 56, { col: C.yellow }); }
    txt(c, L('T')[ti], 960, 50, 34, { col: C.white, lw: 8 }); K.btn('menu', L('menu'), 150, 56, 220, 60, C.white, () => { K.sfx.pop(); go('menu'); }, { size: 24, r: 30 }); K.corner(false);
    if (res && K.T > endT) K.result(res, K.T - endT, { next: L('next'), retry: L('retry'), menu: L('menu') });
  }
  function menu() {
    K.music = 'lobby'; K.space(); const u = K.T - t0; txt(c, L('title'), 960, 110, 96, { col: C.yellow, k: spr(u, 2.4, .5), rot: -.02 }); txt(c, L('sub'), 960, 200, 40, { font: F.txt, col: '#cfd5ee', lw: 9, k: spr(u - .15, 2.4, .6), max: 1500 });
    const open = K.cheat ? N : Math.min(N, best.filter(s => s > 0).length + 1);
    for (let i = 0; i < N; i++) { const x = 330 + (i % 4) * 420, y = 400 + Math.floor(i / 4) * 250, can = i < open, k = spr(u - .2 - i * .05, 2.6, .55); if (k <= 0) continue; const hv = K.hit('lv' + i, x - 190, y - 105, 380, 210, () => { if (can) { K.sfx.pop(); start(i); } else K.sfx.no(); });
      c.save(); c.translate(x, y); c.scale(k * (hv && can ? 1.04 : 1), k * (hv && can ? 1.04 : 1)); card(c, -190, -105, 380, 210, { r: 40, col: !can ? '#3a3360' : C.white }); c.save(); rr(c, -178, -93, 356, 110, 30); c.clip(); const g = c.createLinearGradient(0, -93, 0, 17); g.addColorStop(0, TR[i].sky[0]); g.addColorStop(1, TR[i].sky[1]); c.fillStyle = g; c.fillRect(-178, -93, 356, 110); if (!can) { c.fillStyle = 'rgba(23,19,43,.6)'; c.fillRect(-178, -93, 356, 110); } rocket(-110 + (can ? Math.sin(K.T * 2 + i) * 10 : 0), -30, RK[rocketI].col, { k: .55, flame: can ? 1 : 0, tilt: PI / 2 }); txt(c, '' + (i + 1), 120, -38, 70, { col: C.white }); c.restore();
      txt(c, L('T')[i], 0, 46, 24, { lw: 0, col: can ? C.ink : '#8f8aa8', max: 340 }); for (let j = 0; j < 3; j++) K.star(-44 + j * 44, 82, 16, best[i] > j); c.restore(); }
    txt(c, L('pick'), 960, 870, 30, { col: '#b9b3ff', lw: 8 }); RK.forEach((rk, j) => { const x = 560 + j * 400, on = rocketI === j, hv = K.hit('rk' + j, x - 180, 900, 360, 150, () => { rocketI = j; K.save('race_rocket', j); K.sfx.pop(); }); card(c, x - 180, 905, 360, 140, { r: 34, col: on ? C.yellow : hv ? '#fff6c9' : C.white }); rocket(x - 120, 975, rk.col, { k: .6, flame: on ? 1 : 0, tilt: .3 }); txt(c, L('RN')[j], x + 40, 955, 30, { lw: 0, col: C.ink }); txt(c, L('RD')[j], x + 40, 1000, 24, { lw: 0, col: '#5a5670', font: F.txt, max: 230 }); });
    K.corner(true);
  }
  addEventListener('keydown', e => { if (e.code === 'ArrowLeft' || e.code === 'KeyA') keyL = true; if (e.code === 'ArrowRight' || e.code === 'KeyD') keyR = true; }); addEventListener('keyup', e => { if (e.code === 'ArrowLeft' || e.code === 'KeyA') keyL = false; if (e.code === 'ArrowRight' || e.code === 'KeyD') keyR = false; });
  K.run({ frame: () => scr === 'menu' ? menu() : play(), move: () => { usePtr = true; }, down: () => { usePtr = true; }, esc: () => { if (scr === 'play') go('menu'); } });
  window.GAME = { get s() { return { scr, ti, rocket: rocketI, place: R && R.place, dist: R && Math.round(R.s), D: R && TR[ti].D, v: R && Math.round(R.v), tank: R && R.tank, started: R && R.started, hits: R && R.hits, t: R && +R.t.toFixed(1), fin: R && !!R.fin, res: res && { win: res.win, stars: res.stars }, best: best.slice(), lang: K.lang }; }, hits: K.hitsList, start, set auto(v) { auto = v; }, set warp(v) { K.warp = v; }, boost };
})();
