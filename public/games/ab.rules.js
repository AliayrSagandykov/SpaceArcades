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
  ];
  const jamPos = (lv, j, t) => { if (!j.orb) return [j.x, j.y]; const p = lv.planets[j.orb[0]], a = j.orb[2] + j.orb[3] * t; return [p.x + Math.cos(a) * j.orb[1], p.y + Math.sin(a) * j.orb[1]]; };
  const newShot = (ang, pow, t0) => ({ x: L0.x, y: L0.y, vx: Math.cos(ang) * VMAX * pow, vy: Math.sin(ang) * VMAX * pow, t: t0 || 0, age: 0, end: '' });
  // One step of flight. Marks jammers it pops in alive[] and returns their numbers.
  function tick(lv, s, alive) {
    let ax = 0, ay = 0; for (const p of lv.planets) { const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy); if (d < p.rf) { const a = p.g * (p.r / d) * (p.r / d); ax += a * dx / d; ay += a * dy / d; } }
    s.vx += ax * DTS; s.vy += ay * DTS; s.x += s.vx * DTS; s.y += s.vy * DTS; s.t += DTS; s.age += DTS; const popped = [];
    lv.jam.forEach((j, i) => { if (!alive[i]) return; const q = jamPos(lv, j, s.t); if (Math.hypot(q[0] - s.x, q[1] - s.y) < (j.r || 46) + 26) { alive[i] = false; popped.push(i); s.vx *= .85; s.vy *= .85; } });
    for (const p of lv.planets) if (Math.hypot(p.x - s.x, p.y - s.y) < p.r + 16) s.end = 'crash';
    for (const r of lv.rocks || []) if (Math.hypot(r.x - s.x, r.y - s.y) < r.r + 16) s.end = 'crash';
    if (s.x < -250 || s.x > 2170 || s.y < -350 || s.y > 1430) s.end = 'out'; else if (s.age > 11) s.end = 'time';
    return popped;
  }
  G.ABCORE = { LEVELS, L0, VMAX, DTS, PULL, jamPos, newShot, tick };
})(typeof window !== 'undefined' ? window : globalThis);
