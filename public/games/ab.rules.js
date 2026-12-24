// "Gravity slingshot": the flight rules and the levels. Plain functions, so the levels can be checked without a screen.
(function (G) {
  const PI = Math.PI, L0 = { x: 250, y: 660 }, VMAX = 900, DTS = 1 / 120, PULL = 260;
  const P = (x, y, r, g, rf) => ({ x, y, r, g, rf });          // planet: centre, radius, pull at the surface, how far the pull reaches
  const O = (p, R, a, w) => ({ orb: [p, R, a, w] });            // jammer circling planet p at distance R, start angle a, turn speed w
  // shots: how many satellites you get; par: shots for three stars
  const LEVELS = [
    { shots: 3, par: 1, planets: [], jam: [{ x: 1300, y: 500 }] },
    { shots: 4, par: 2, planets: [], rocks: [{ x: 860, y: 560, r: 64 }], jam: [{ x: 1180, y: 330 }, { x: 1560, y: 800 }] },
    { shots: 4, par: 1, planets: [P(1000, 570, 95, 1500, 380)], jam: [{ x: 1520, y: 610 }] },
    { shots: 4, par: 2, planets: [P(1080, 520, 100, 1500, 400)], jam: [O(0, 235, 0, .7), O(0, 235, PI, .7)] },
    { shots: 4, par: 2, planets: [P(1150, 430, 100, 1700, 420)], rocks: [{ x: 760, y: 420, r: 60 }, { x: 800, y: 560, r: 56 }, { x: 1000, y: 760, r: 60 }], jam: [{ x: 1150, y: 250 }, { x: 1320, y: 520 }] },
    { shots: 4, par: 2, planets: [], rocks: [{ x: 900, y: 150, r: 62 }, { x: 900, y: 290, r: 62 }, { x: 900, y: 430, r: 62 }, { x: 900, y: 770, r: 62 }, { x: 900, y: 910, r: 62 }], jam: [{ x: 1460, y: 430 }, { x: 1540, y: 690 }] },
    { shots: 5, par: 2, planets: [P(820, 360, 80, 1400, 330), P(1340, 740, 95, 1500, 380)], jam: [{ x: 1160, y: 240 }, { x: 1700, y: 560 }] },
    { shots: 4, par: 2, planets: [P(1120, 540, 105, 1500, 430)], jam: [O(0, 250, .5, -.5), O(0, 250, 2.6, -.5), O(0, 250, 4.7, -.5)] },
    { shots: 5, par: 3, planets: [P(780, 300, 75, 1300, 300), P(1320, 600, 100, 1500, 400)], rocks: [{ x: 1010, y: 830, r: 56 }, { x: 1570, y: 300, r: 50 }], jam: [{ x: 1010, y: 150 }, { x: 1680, y: 820 }, O(1, 225, 1, .8)] },
    { shots: 6, par: 3, planets: [P(900, 700, 90, 1500, 380), P(1400, 360, 110, 1600, 440)], rocks: [{ x: 640, y: 380, r: 54 }, { x: 1150, y: 560, r: 50 }], jam: [O(1, 250, 0, .6), O(1, 250, PI, .6), { x: 1100, y: 900 }, { x: 1750, y: 780 }] },
    // from here on the satellites differ (sat) and some Jammers hide behind ice
    { shots: 4, par: 2, ice: [{ x: 1180, y: 480, r: 58 }, { x: 1180, y: 600, r: 58 }], jam: [{ x: 1330, y: 540 }] },
    { shots: 3, par: 1, sat: ['fast', 'fast', 'fast'], ice: [{ x: 1150, y: 420, r: 56 }, { x: 1150, y: 540, r: 56 }, { x: 1150, y: 660, r: 56 }], jam: [{ x: 1320, y: 540 }, { x: 1580, y: 540 }] },
    { shots: 3, par: 1, sat: ['split', 'split', 'kub'], jam: [{ x: 1400, y: 300 }, { x: 1480, y: 540 }, { x: 1400, y: 780 }] },
    { shots: 3, par: 2, sat: ['bomb', 'kub', 'kub'], ice: [{ x: 1250, y: 440, r: 54 }, { x: 1250, y: 560, r: 54 }, { x: 1250, y: 680, r: 54 }], jam: [{ x: 1360, y: 480 }, { x: 1375, y: 570 }, { x: 1360, y: 660 }] },
    { shots: 4, par: 2, sat: ['split', 'fast', 'bomb', 'kub'], planets: [P(1000, 500, 100, 1600, 420)], jam: [O(0, 240, 0, .6), O(0, 240, PI, .6), { x: 1650, y: 250 }, { x: 1650, y: 850 }] },
    { shots: 5, par: 3, sat: ['bomb', 'split', 'fast', 'kub', 'kub'], planets: [P(850, 330, 85, 1500, 350), P(1350, 700, 105, 1600, 430)], rocks: [{ x: 1100, y: 520, r: 52 }], ice: [{ x: 1560, y: 380, r: 56 }, { x: 1640, y: 470, r: 56 }], jam: [{ x: 1700, y: 360 }, { x: 1100, y: 150 }, O(1, 240, 0, .7), { x: 1750, y: 880 }] },
  ];
  LEVELS.forEach(l => { l.planets = l.planets || []; });
  const jamPos = (lv, j, t) => { if (!j.orb) return [j.x, j.y]; const p = lv.planets[j.orb[0]], a = j.orb[2] + j.orb[3] * t; return [p.x + Math.cos(a) * j.orb[1], p.y + Math.sin(a) * j.orb[1]]; };
  const newShot = (ang, pow, t0, kind) => ({ x: L0.x, y: L0.y, vx: Math.cos(ang) * VMAX * pow, vy: Math.sin(ang) * VMAX * pow, t: t0 || 0, age: 0, end: '', kind: kind || 'kub', can: !!kind && kind !== 'kub' });
  const satOf = (lv, i) => (lv.sat && lv.sat[i]) || 'kub', BOOM = 200;
  // One step of flight. Marks jammers it pops in alive[] and returns their numbers.
  function tick(lv, s, alive, ice) {
    let ax = 0, ay = 0; for (const p of lv.planets) { const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy); if (d < p.rf) { const a = p.g * (p.r / d) * (p.r / d); ax += a * dx / d; ay += a * dy / d; } }
    s.vx += ax * DTS; s.vy += ay * DTS; s.x += s.vx * DTS; s.y += s.vy * DTS; s.t += DTS; s.age += DTS; const popped = [];
    lv.jam.forEach((j, i) => { if (!alive[i]) return; const q = jamPos(lv, j, s.t); if (Math.hypot(q[0] - s.x, q[1] - s.y) < (j.r || 46) + 26) { alive[i] = false; popped.push(i); s.vx *= .85; s.vy *= .85; } });
    if (ice) (lv.ice || []).forEach((b, i) => { if (ice[i] && Math.hypot(b.x - s.x, b.y - s.y) < b.r + 20) { ice[i] = false; s.broke = [b.x, b.y, s.t]; if (s.boosted) { s.vx *= .9; s.vy *= .9; } else s.end = 'ice'; } });
    for (const p of lv.planets) if (Math.hypot(p.x - s.x, p.y - s.y) < p.r + 16) s.end = 'crash';
    for (const r of lv.rocks || []) if (Math.hypot(r.x - s.x, r.y - s.y) < r.r + 16) s.end = 'crash';
    if (s.x < -250 || s.x > 2170 || s.y < -350 || s.y > 1430) s.end = 'out'; else if (s.age > 11) s.end = 'time';
    return popped;
  }
  // The second tap in flight. Returns extra satellites (split), popped Jammers and the blast, if any.
  function act(lv, s, alive, ice) {
    if (!s.can || s.end) return null; s.can = false; const out = { extra: [], popped: [], boom: null };
    if (s.kind === 'fast') { const v = Math.hypot(s.vx, s.vy) || 1, k = Math.min(1.9, 1500 / v); s.vx *= k; s.vy *= k; s.boosted = true; }
    else if (s.kind === 'split') for (const da of [-.24, .24]) { const cs = Math.cos(da), sn = Math.sin(da); out.extra.push({ ...s, vx: s.vx * cs - s.vy * sn, vy: s.vx * sn + s.vy * cs }); }
    else if (s.kind === 'bomb') { out.boom = [s.x, s.y, BOOM]; lv.jam.forEach((j, i) => { if (!alive[i]) return; const q = jamPos(lv, j, s.t); if (Math.hypot(q[0] - s.x, q[1] - s.y) < BOOM + 30) { alive[i] = false; out.popped.push(i); } }); (lv.ice || []).forEach((b, i) => { if (ice[i] && Math.hypot(b.x - s.x, b.y - s.y) < BOOM + b.r * .5) ice[i] = false; }); s.end = 'boom'; }
    return out;
  }
  G.ABCORE = { LEVELS, L0, VMAX, DTS, PULL, BOOM, jamPos, newShot, tick, act, satOf };
})(typeof window !== 'undefined' ? window : globalThis);
