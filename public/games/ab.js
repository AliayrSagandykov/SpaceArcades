// "Гравитационная рогатка": launch little satellites past planets and knock out every Jammer.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, X = window.ABCORE, { C, PI, TAU, clamp, lerp, spr, out, rnd, F, rr, card, txt } = A, { c, W, H } = K;
  const S = {
    ru: { title: 'ГРАВИТАЦИОННАЯ РОГАТКА', sub: 'Планеты притягивают. Запусти Кубика так, чтобы он сбил всех Глушил', goal: 'Сбей всех Глушил', left: 'ОСТАЛОСЬ', pull: 'Тяни назад и отпускай', near: 'Рядом с планетой путь изгибается',
      win: 'ЧИСТЫЙ ПРИЁМ!', lose: 'ГЛУШИЛЫ ОСТАЛИСЬ', winL: n => 'Запусков: ' + n, loseL: 'Спутники закончились. Попробуй другой угол или силу', next: 'ДАЛЬШЕ', retry: 'ЕЩЁ РАЗ', menu: 'УРОВНИ', lv: 'УРОВЕНЬ ', crash: 'УПС!', all: 'ВСЕ УРОВНИ ПРОЙДЕНЫ!' },
    en: { title: 'GRAVITY SLINGSHOT', sub: 'Planets pull. Launch Kubik so that he knocks out every Jammer', goal: 'Knock out every Jammer', left: 'LEFT', pull: 'Pull back and let go', near: 'The path bends near a planet',
      win: 'LOUD AND CLEAR!', lose: 'JAMMERS ARE STILL THERE', winL: n => 'Launches: ' + n, loseL: 'No satellites left. Try another angle or power', next: 'NEXT', retry: 'AGAIN', menu: 'LEVELS', lv: 'LEVEL ', crash: 'OOPS!', all: 'ALL LEVELS COMPLETE!' },
  }, L = k => S[K.lang][k];
  const N = X.LEVELS.length; let best = K.load('ab', []); best = Array.from({ length: N }, (_, i) => best[i] || 0);
  let scr = 'menu', t0 = 0, li = 0, lv, alive, used, shot, trail, aim = null, lt = 0, acc = 0, endT = 0, res = null, pops = [], lastEnd = null;
  const go = s => { scr = s; t0 = K.T; };
  function start(i) { li = i; lv = X.LEVELS[i]; alive = lv.jam.map(() => true); used = 0; shot = null; trail = []; aim = null; lt = 0; acc = 0; endT = 0; res = null; pops = []; lastEnd = null; go('play'); }
  const pull = () => { if (!aim) return null; let dx = aim.x - K.ptr.x, dy = aim.y - K.ptr.y, d = Math.hypot(dx, dy); if (d < 1) return null; const k = Math.min(d, X.PULL) / d; return { dx: dx * k, dy: dy * k, pow: Math.min(d, X.PULL) / X.PULL, ang: Math.atan2(dy, dx) }; };
  function fire(ang, pow) { if (scr !== 'play' || shot || res || used >= lv.shots) return; shot = X.newShot(ang, pow, lt); trail = []; used++; K.sfx.whoosh(); }
  function finish(win) { const stars = win ? (used <= lv.par ? 3 : used <= lv.par + 1 ? 2 : 1) : 0; if (win) { best[li] = Math.max(best[li], stars); K.save('ab', best); K.sfx.win(); } else K.sfx.no(); res = { win, stars, title: L(win ? 'win' : 'lose'), line: win ? (li === N - 1 ? L('all') + ' ' : '') + L('winL')(used) : L('loseL'), next: win && li < N - 1 ? () => start(li + 1) : null, retry: () => start(li), menu: () => go('menu') }; endT = K.T; }
  function sim() {
    acc += K.DT * K.warp; let n = Math.floor(acc / X.DTS); acc -= n * X.DTS;
    while (n-- > 0) {
      lt += X.DTS; if (!shot) continue; const p = X.tick(lv, shot, alive); if (shot.age * 120 % 3 < 1) trail.push([shot.x, shot.y]);
      p.forEach(i => { const q = X.jamPos(lv, lv.jam[i], shot.t); pops.push({ x: q[0], y: q[1], t: K.T }); K.sfx.boom(); });
      if (shot.end) { lastEnd = { x: shot.x, y: shot.y, t: K.T, how: shot.end }; if (shot.end === 'crash') K.sfx.thud(); shot = null; }
    }
    if (!res && !alive.some(v => v) && (!shot || true)) { if (!endT) endT = K.T; if (K.T - endT > .7 * (K.warp > 1 ? .1 : 1)) { shot = null; finish(true); } }
    else if (!res && !shot && used >= lv.shots && alive.some(v => v)) { if (!endT) endT = K.T; if (K.T - endT > .9 * (K.warp > 1 ? .1 : 1)) finish(false); }
  }
  function planet(p, i) {
    c.save(); c.beginPath(); c.arc(p.x, p.y, p.rf, 0, TAU); c.fillStyle = 'rgba(92,200,255,.07)'; c.fill(); c.setLineDash([10, 22]); c.lineDashOffset = -K.T * 20; c.strokeStyle = 'rgba(92,200,255,.45)'; c.lineWidth = 5; c.stroke(); c.restore();
    const cols = [[C.blue, C.mint], ['#ff7a3d', C.yellow], [C.violet, C.pink]][i % 3];
    c.beginPath(); c.arc(p.x, p.y, p.r + 10, 0, TAU); c.strokeStyle = 'rgba(92,200,255,.35)'; c.lineWidth = 12; c.stroke();
    c.save(); c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fillStyle = cols[0]; c.fill(); c.clip(); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(p.x + (rnd(k + i * 9) - .5) * p.r * 1.5, p.y + (rnd(k + 5 + i * 9) - .5) * p.r * 1.5, p.r * (.25 + rnd(k + 9) * .3), p.r * (.18 + rnd(k + 3) * .2), rnd(k) * 3, 0, TAU); c.fillStyle = cols[1]; c.fill(); } c.restore();
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
  }
  function rock(r, i) { c.save(); c.translate(r.x, r.y); c.rotate(rnd(i) * 3 + K.T * .1 * (i % 2 ? 1 : -1)); c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, d = r.r * (.82 + rnd(k + i * 7) * .25); k ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fillStyle = '#8f8aa8'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke(); CH.el(c, -r.r * .3, -r.r * .2, r.r * .18, r.r * .14, '#6f6a88', 0); CH.el(c, r.r * .25, r.r * .3, r.r * .13, r.r * .1, '#6f6a88', 0); c.restore(); }
  function play() {
    sim(); K.music = 'think'; const u = K.T - t0, pl = pull(), L0 = X.L0; K.space('#0d0a2c', '#1b1456');
    lv.planets.forEach(planet); (lv.rocks || []).forEach(rock);
    // launch pad
    CH.el(c, L0.x - 30, L0.y + 150, 150, 70, '#6f6a88', 9); CH.el(c, L0.x - 80, L0.y + 130, 30, 14, '#5a5670', 0); CH.kapi(c, L0.x - 110, L0.y + 40, { s: .3, t: K.T, mand: 0 });
    const px = L0.x - (pl ? pl.dx * .55 : 0), py = L0.y - (pl ? pl.dy * .55 : 0); c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(L0.x, L0.y + 96); c.lineTo(L0.x, L0.y + 34); c.moveTo(L0.x - 26, L0.y - 18); c.quadraticCurveTo(L0.x - 24, L0.y + 30, L0.x, L0.y + 34); c.quadraticCurveTo(L0.x + 24, L0.y + 30, L0.x + 26, L0.y - 18); c.strokeStyle = C.ink; c.lineWidth = 22; c.stroke(); c.strokeStyle = '#c98a4b'; c.lineWidth = 11; c.stroke();
    if (!shot && used < lv.shots && !res) { c.beginPath(); c.moveTo(L0.x - 26, L0.y - 16); c.lineTo(px, py); c.lineTo(L0.x + 26, L0.y - 16); c.strokeStyle = C.ink; c.lineWidth = 11; c.stroke(); c.strokeStyle = C.pink; c.lineWidth = 6; c.stroke(); }
    // aim preview: the first seconds of the flight
    if (pl && pl.pow > .1) { const s = X.newShot(pl.ang, pl.pow, lt), al = alive.slice(); c.fillStyle = C.white; for (let i = 0; i < 200 && !s.end; i++) { X.tick(lv, s, al); if (i % 9 === 8) { c.globalAlpha = 1 - i / 230; c.beginPath(); c.arc(s.x, s.y, 7 - i / 50, 0, TAU); c.fill(); } } c.globalAlpha = 1; }
    lv.jam.forEach((j, i) => { if (!alive[i]) return; const q = X.jamPos(lv, j, shot ? shot.t : lt); if (j.orb) { const p = lv.planets[j.orb[0]]; c.beginPath(); c.arc(p.x, p.y, j.orb[1], 0, TAU); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 4; c.stroke(); } CH.glush(c, q[0], q[1], { s: .3, t: K.T + i }); });
    pops.forEach(p => { const e = K.T - p.t; if (e > .7) return; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, d = 30 + out(e / .7) * 110; c.globalAlpha = 1 - e / .7; c.fillStyle = i % 2 ? C.yellow : C.white; c.beginPath(); c.arc(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, 12 * (1 - e / .7) + 3, 0, TAU); c.fill(); } c.globalAlpha = 1; });
    c.fillStyle = 'rgba(255,255,255,.7)'; trail.forEach(([x, y], i) => { if (i % 2) return; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); });
    if (shot) CH.kubik(c, shot.x, shot.y + 6, 210, { t: K.T, face: 'wow', yaw: Math.atan2(shot.vy, shot.vx) * .3 + .4, roll: Math.sin(K.T * 6) * .15 });
    else if (used < lv.shots && !res) CH.kubik(c, px, py + 6, 210, { t: K.T, face: pl ? 'wow' : 'normal', yaw: .5 + Math.sin(K.T * 2) * .2 });
    if (lastEnd && lastEnd.how === 'crash' && K.T - lastEnd.t < .6) { const e = K.T - lastEnd.t; txt(c, L('crash'), lastEnd.x, lastEnd.y - 60 - e * 60, 50, { col: C.red, k: spr(e, 3, .4), rot: -.08 }); }
    // hud
    K.btn('menu', L('menu'), 130, 56, 200, 60, C.white, () => { K.sfx.pop(); go('menu'); }, { size: 26, r: 30 });
    txt(c, L('lv') + (li + 1), 330, 58, 34, { col: C.yellow, al: 'left', lw: 9 }); K.plate(L('goal'), 22, { size: 40, k: spr(u - .2, 2.6, .6), x: 960 });
    for (let i = 0; i < lv.shots - used; i++) CH.kubik(c, 80 + i * 86, 1010, 150, { t: K.T + i, face: 'normal', yaw: .4 }); txt(c, L('left') + ': ' + (lv.shots - used), 80 + Math.max(1, lv.shots - used) * 86 + 20, 1012, 32, { al: 'left', col: '#cfd5ee', lw: 8 });
    if (li === 0 && !used && !aim) { const f = (K.T * .6) % 1; c.save(); c.globalAlpha = .9; txt(c, L('pull'), 560, 880, 50, { col: C.yellow }); A.arrow(c, L0.x - 40, L0.y + 10, PI * .93, 150 * out(f * 1.3) + 30, { w: 30, col: C.yellow }); c.restore(); }
    if (li === 2 && !used && !aim) txt(c, L('near'), 700, 960, 44, { col: C.yellow });
    K.corner(false); if (res) K.result(res, K.T - endT, { next: L('next'), retry: L('retry'), menu: L('menu') });
  }
  function menu() { K.music = 'lobby'; K.space(); const u = K.T - t0; CH.glush(c, 1700, 880, { s: .5, t: K.T }); CH.kubik(c, 210, 880 + Math.sin(K.T * 2.4) * 10, 420, { t: K.T, face: 'happy', yaw: .5 }); K.levels({ title: L('title'), sub: L('sub'), n: N, stars: best, cols: 5, onPick: start }, u); K.corner(true); }
  K.run({ frame: () => scr === 'menu' ? menu() : play(),
    down: p => { if (scr === 'play' && !shot && !res && used < lv.shots) aim = { x: p.x, y: p.y }; }, up: (p, cancel) => { const pl = pull(); aim = null; if (pl && !cancel && pl.pow > .1) fire(pl.ang, pl.pow); },
    esc: () => { if (scr === 'play') go('menu'); } });
  window.GAME = { get s() { return { scr, li, used, alive: alive && alive.slice(), flying: !!shot, res: res && { win: res.win, stars: res.stars }, best: best.slice(), lang: K.lang }; }, hits: K.hitsList, fire, start, fireAt: (t, ang, pow) => { lt = t; acc = 0; fire(ang, pow); }, set warp(v) { K.warp = v; } };
})();
