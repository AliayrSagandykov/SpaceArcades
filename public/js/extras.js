// Extra drawings for day 2: racers, body parts, satellite parts.
(function () {
  const A = window.ART, K = window.CH, { C, PI, TAU } = A, { ink, el, box2 } = K;
  const P = {
    car(c, t) { c.translate(0, Math.sin(t * 14) * 2);
      c.beginPath(); A.trace(c, [[-78, -8], [-48, -62], [44, -62], [84, -8]]); c.fillStyle = '#ff7a8a'; c.fill(); ink(c, 9);
      c.beginPath(); A.trace(c, [[-52, -12], [-36, -48], [-4, -48], [-4, -12]]); c.fillStyle = C.sky; c.fill(); ink(c, 5);
      c.beginPath(); A.trace(c, [[10, -12], [10, -48], [36, -48], [58, -12]]); c.fillStyle = C.sky; c.fill(); ink(c, 5);
      box2(c, -140, -12, 280, 66, 26, C.red, 9); el(c, 128, 10, 9, 12, C.yellow, 5);
      for (const x of [-76, 78]) { el(c, x, 56, 32, 32, C.ink, 0); el(c, x, 56, 14, 14, '#cdd3ee', 0); } },
    bone(c) { c.rotate(-.6); c.beginPath(); c.moveTo(-62, 0); c.lineTo(62, 0); ink(c, 50);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) el(c, sx * 72, sy * 20, 27, 27, C.white, 9);
      c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); ink(c, 32, C.white); },
    heart(c, t) { const k = 1 + Math.max(0, Math.sin(t * 6)) * .06; c.scale(k, k);
      c.beginPath(); c.moveTo(0, 84); c.bezierCurveTo(-130, -4, -96, -104, -44, -90); c.bezierCurveTo(-18, -84, -4, -66, 0, -48); c.bezierCurveTo(4, -66, 18, -84, 44, -90); c.bezierCurveTo(96, -104, 130, -4, 0, 84); c.closePath();
      c.fillStyle = C.red; c.fill(); ink(c, 10); el(c, -46, -52, 16, 11, 'rgba(255,255,255,.6)', 0); },
    brain(c) { c.beginPath(); c.moveTo(-96, 10); c.bezierCurveTo(-118, -60, -50, -100, -6, -82); c.bezierCurveTo(40, -108, 112, -70, 100, -6); c.bezierCurveTo(124, 40, 70, 84, 20, 66); c.bezierCurveTo(-30, 92, -110, 66, -96, 10); c.closePath();
      c.fillStyle = '#ff8fb6'; c.fill(); ink(c, 10); c.beginPath(); c.moveTo(-4, -78); c.bezierCurveTo(-20, -30, 16, 10, 2, 62); ink(c, 6);
      [[-70, -30, -30, -44], [-74, 24, -30, 14], [34, -40, 74, -34], [30, 20, 76, 26]].forEach(([a, b, x, y]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + x) / 2, b - 22, x, y); ink(c, 6); }); },
    eye(c, t) { c.beginPath(); c.moveTo(-116, 0); c.quadraticCurveTo(0, -112, 116, 0); c.quadraticCurveTo(0, 112, -116, 0); c.closePath(); c.fillStyle = C.white; c.fill(); ink(c, 10);
      const dx = Math.sin(t * 1.3) * 12; el(c, dx, 0, 44, 44, C.sky, 8); el(c, dx, 0, 20, 20, C.ink, 0); el(c, dx + 14, -14, 9, 9, C.white, 0); },
    mouth(c, t) { const o = .55 + .45 * Math.abs(Math.sin(t * 5)); c.translate(-36, 0); el(c, 0, 0, 74, 20 + 40 * o, C.red, 10); el(c, 0, 4, 52, 8 + 30 * o, '#5a1030', 0);
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(72, 0, 44 + i * 30, -.6, .6); ink(c, 9); } },
    ear(c) { c.beginPath(); c.moveTo(20, 96); c.bezierCurveTo(-30, 96, -8, 40, -44, 14); c.bezierCurveTo(-96, -30, -60, -104, 6, -100); c.bezierCurveTo(70, -98, 92, -30, 62, 16); c.bezierCurveTo(44, 44, 60, 92, 20, 96); c.closePath();
      c.fillStyle = '#f6c29a'; c.fill(); ink(c, 10); c.beginPath(); c.moveTo(-18, -8); c.bezierCurveTo(-52, -46, -14, -78, 14, -66); c.bezierCurveTo(44, -54, 46, -14, 22, 8); c.bezierCurveTo(8, 22, 16, 46, 8, 56); ink(c, 7); },
    frame(c) { const a = [[-84, -40], [44, -40], [44, 96], [-84, 96]], b = a.map(([x, y]) => [x + 46, y - 46]), all = [];
      for (let i = 0; i < 4; i++) { all.push([b[i], b[(i + 1) % 4]]); all.push([a[i], b[i]]); } for (let i = 0; i < 4; i++) all.push([a[i], a[(i + 1) % 4]]);
      const seg = (p, q) => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); };
      all.forEach(([p, q]) => { seg(p, q); ink(c, 22); }); all.forEach(([p, q]) => { seg(p, q); ink(c, 10, '#dfe4f7'); }); },
    batt(c) { box2(c, -28, -104, 56, 26, 8, '#cdd3ee', 8); box2(c, -66, -84, 132, 180, 24, C.red, 10);
      c.beginPath(); A.trace(c, [[10, -56], [-30, 14], [-2, 14], [-12, 70], [32, -8], [4, -8]]); c.fillStyle = C.yellow; c.fill(); ink(c, 7); },
    board(c) { box2(c, -110, -84, 220, 168, 18, C.mint, 10); for (const [x, y] of [[-90, -64], [90, -64], [-90, 64], [90, 64]]) el(c, x, y, 9, 9, C.yellow, 4); },
    comp(c) { P.board(c); c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 20, -60); c.lineTo(i * 20, 60); c.moveTo(-60, i * 20); c.lineTo(60, i * 20); } ink(c, 6, '#dfe4f7');
      box2(c, -44, -44, 88, 88, 10, C.ink, 0); el(c, -24, -24, 6, 6, '#8dfff0', 0); },
    sens(c) { P.board(c); el(c, 0, 0, 64, 64, C.white, 8); box2(c, -10, -42, 20, 58, 10, C.white, 6); el(c, 0, 26, 17, 17, C.red, 6); c.beginPath(); c.moveTo(0, 22); c.lineTo(0, -18); ink(c, 7, C.red); },
    radio(c, t) { c.translate(0, 34); box2(c, -110, 0, 220, 76, 18, C.mint, 10); box2(c, -84, 22, 60, 32, 6, C.ink, 0); el(c, 60, 38, 14, 14, C.yellow, 5);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -84); ink(c, 9); el(c, 0, -92, 11, 11, C.orange, 6);
      for (let i = 0; i < 2; i++) for (const sx of [-1, 1]) { c.beginPath(); c.arc(0, -92, 36 + i * 26, sx > 0 ? -.7 : PI - .7, sx > 0 ? .7 : PI + .7); ink(c, 8, C.yellow); } },
    gs(c, t) { K.cupa(c, -16, 14, { s: .42, t }); },
  };
  K.part = (c, id, x, y, s, t) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; P[id](c, t || 0); c.restore(); };
})();
// Extra drawings for day 3: case contents, tools, hands, the magic smoke.
(function () {
  const A = window.ART, K = window.CH, { C, PI, TAU } = A, { ink, el, box2 } = K, old = K.part, SKIN = '#f6c29a', BLK = '#4a4466';
  const boardBase = (c, w = 220, h = 168) => { box2(c, -w / 2, -h / 2, w, h, 18, C.mint, 10); for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) el(c, x * (w / 2 - 20), y * (h / 2 - 20), 9, 9, C.yellow, 4); };
  const P = {
    wires(c) {
      c.beginPath(); c.moveTo(-108, -50); c.bezierCurveTo(-40, -124, 20, 40, 108, -58); ink(c, 26); ink(c, 13, C.red);
      c.beginPath(); c.moveTo(-108, 46); c.bezierCurveTo(-30, -30, 30, 124, 108, 36); ink(c, 26); ink(c, 13, BLK);
      for (const [x, y] of [[-108, -50], [108, -58], [-108, 46], [108, 36]]) box2(c, x - 15, y - 13, 30, 26, 7, C.yellow, 6); },
    ant(c) { c.beginPath(); c.moveTo(-70, 78); c.lineTo(60, -72); ink(c, 22); ink(c, 10, '#dfe4f7'); el(c, 66, -80, 18, 18, C.pink, 8); c.save(); c.translate(-78, 86); c.rotate(-.85); box2(c, -30, -19, 60, 38, 10, '#8f8aa8', 8); c.restore(); },
    boards(c, t, o) { const n = o.n || 3; for (let i = 0; i < n; i++) { const x = -52 + (i - (n - 1) / 2) * 46, y = 30 - (i - (n - 1) / 2) * 38; box2(c, x - 26, y - 52, 156, 104, 13, C.mint, 8); box2(c, x + 26, y - 26, 52, 52, 7, C.ink, 0); el(c, x - 6, y - 32, 6, 6, C.yellow, 3); } },
    sock(c) { c.rotate(.12); const path = () => { c.beginPath(); c.moveTo(-40, -98); c.lineTo(34, -98); c.lineTo(34, 8); c.quadraticCurveTo(100, 30, 100, 66); c.quadraticCurveTo(100, 102, 54, 102); c.lineTo(-8, 102); c.quadraticCurveTo(-40, 102, -40, 60); c.closePath(); };
      path(); c.fillStyle = C.pink; c.fill(); c.save(); c.clip(); c.fillStyle = C.white; for (let i = 0; i < 4; i++) c.fillRect(-60, -46 + i * 44, 200, 16); c.restore(); path(); ink(c, 10); box2(c, -48, -110, 90, 34, 12, C.white, 9); },
    spoon(c) { c.rotate(.7); c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 112); ink(c, 28); ink(c, 14, '#dfe4f7'); el(c, 0, -56, 42, 56, '#dfe4f7', 10); el(c, -10, -66, 14, 26, '#ffffff', 0); },
    mand(c) { el(c, 0, 12, 84, 78, '#ff9a1f', 10); c.beginPath(); c.ellipse(26, -70, 36, 16, -.5, 0, TAU); c.fillStyle = C.mint; c.fill(); ink(c, 7); el(c, -32, -16, 15, 10, 'rgba(255,255,255,.5)', 0); },
    pboard(c, t) { boardBase(c); const k = .5 + Math.max(0, Math.sin(t * 6)) * .03; c.save(); c.translate(-22, 4); c.scale(k, k); c.beginPath(); c.moveTo(0, 84); c.bezierCurveTo(-130, -4, -96, -104, -44, -90); c.bezierCurveTo(-18, -84, -4, -66, 0, -48); c.bezierCurveTo(4, -66, 18, -84, 44, -90); c.bezierCurveTo(96, -104, 130, -4, 0, 84); c.closePath(); c.fillStyle = C.red; c.fill(); ink(c, 14); c.restore(); box2(c, 56, -30, 30, 62, 8, BLK, 6); el(c, 71, 14, 9, 9, '#cdd3ee', 0); },
    esp(c) { boardBase(c); box2(c, -70, -34, 140, 84, 10, C.ink, 0); c.font = '900 34px Unbounded'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#8dfff0'; c.fillText('ESP32', 0, 10); c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 24, -58); c.lineTo(i * 24, -40); } ink(c, 6, '#dfe4f7'); },
    clip(c) { box2(c, -86, -92, 172, 200, 16, C.white, 10); box2(c, -38, -112, 76, 38, 11, '#8f8aa8', 8); for (let i = 0; i < 3; i++) { const y = -40 + i * 50; box2(c, -64, y - 16, 32, 32, 7, C.lime, 6); c.beginPath(); c.moveTo(-16, y); c.lineTo(62, y); ink(c, 11, '#8f8aa8'); } },
    sw(c, t, o) { box2(c, -54, -100, 108, 200, 24, '#3a3550', 10); box2(c, -17, -64, 34, 128, 17, C.ink, 0); el(c, 0, o.on ? -42 : 42, 28, 28, o.on ? C.lime : '#cdd3ee', 8); if (o.on) { c.save(); c.globalAlpha = .35 + .2 * Math.sin(t * 8); el(c, 0, -42, 44, 44, C.lime, 0); c.restore(); } },
    led(c, t, o) { if (o.on) { c.save(); for (let i = 3; i > 0; i--) { c.globalAlpha = .16 + .05 * Math.sin(t * 8); el(c, 0, 0, 26 + i * 20, 26 + i * 20, C.lime, 0); } c.restore(); } el(c, 0, 0, 26, 26, o.on ? C.lime : '#5d7a3a', 8); el(c, -8, -8, 7, 7, 'rgba(255,255,255,.7)', 0); },
    screw(c) { c.rotate(-.45); box2(c, -62, -10, 100, 20, 7, '#cdd3ee', 7); c.beginPath(); for (let i = 0; i < 5; i++) { c.moveTo(-50 + i * 18, -9); c.lineTo(-42 + i * 18, 9); } ink(c, 4); el(c, 50, 0, 16, 28, '#aab0cc', 7); c.beginPath(); c.moveTo(50, -14); c.lineTo(50, 14); ink(c, 5); },
    smoke(c, t, o) { const col = '#e9ecfb', B = [[-46, 16, 40, 34], [44, 18, 42, 34], [-8, -22, 50, 44], [2, 26, 52, 30]];
      B.forEach(b => el(c, b[0], b[1], b[2], b[3], col, 16)); B.forEach(b => el(c, b[0], b[1], b[2], b[3], col, 0));
      const f = o.face || 'normal'; for (const sx of [-1, 1]) el(c, sx * 18 - 2, -2, f === 'wow' ? 8 : 6, f === 'wow' ? 10 : 7, C.ink, 0);
      c.beginPath(); if (f === 'wow') c.ellipse(-2, 26, 8, 10, 0, 0, TAU); else c.arc(-2, 14, 14, .4, PI - .4); ink(c, 5);
      if (f === 'happy') { c.save(); c.translate(64, -2); box2(c, -12, -6, 30, 28, 9, col, 5); box2(c, -12, -30, 14, 30, 7, col, 5); c.restore(); } },
    hand(c, t, o) { box2(c, -34, 36, 68, 150, 16, o.col || C.sky, 9); el(c, -48, -4, 17, 27, SKIN, 9); box2(c, -44, -66, 88, 116, 38, SKIN, 9); c.beginPath(); for (const x of [-15, 15]) { c.moveTo(x, -60); c.lineTo(x, -30); } ink(c, 5); },
    finger(c, t, o) { box2(c, -30, 34, 60, 150, 16, o.col || C.sky, 9); box2(c, -15, -108, 30, 96, 15, SKIN, 9); box2(c, -40, -34, 80, 80, 28, SKIN, 9); },
    thumb(c, t, o) { box2(c, -34, 40, 68, 140, 16, o.col || C.sky, 9); box2(c, -44, -108, 34, 96, 17, SKIN, 9); box2(c, -46, -40, 96, 92, 30, SKIN, 9); c.beginPath(); for (const y of [-12, 12, 34]) { c.moveTo(8, y); c.lineTo(48, y); } ink(c, 5); },
    bottle(c) { box2(c, -22, -98, 44, 60, 10, C.sky, 10); box2(c, -48, -54, 96, 160, 28, C.sky, 10); box2(c, -26, -118, 52, 28, 9, C.blue, 8); c.beginPath(); for (let i = 0; i < 3; i++) { const a = i / 3 * PI; c.moveTo(Math.cos(a) * 28, 26 + Math.sin(a) * 28); c.lineTo(-Math.cos(a) * 28, 26 - Math.sin(a) * 28); } ink(c, 7, C.white); },
    torch(c, t) { c.save(); c.globalAlpha = .55 + .1 * Math.sin(t * 9); c.beginPath(); A.trace(c, [[50, -34], [330, -130], [330, 130], [50, 34]]); c.fillStyle = C.yellow; c.fill(); c.restore(); box2(c, -150, -32, 160, 64, 18, '#3a3550', 10); c.beginPath(); A.trace(c, [[6, -32], [56, -58], [56, 58], [6, 32]]); c.fillStyle = C.orange; c.fill(); ink(c, 10); box2(c, -100, -42, 40, 20, 6, C.lime, 6); },
    lsens(c, t, o) { boardBase(c); el(c, 0, 0, 62, 62, C.ink, 0); el(c, 0, 0, 30, 30, o.dark ? '#5a5670' : C.yellow, 0); c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); c.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); } ink(c, 6, o.dark ? '#5a5670' : C.yellow); },
  };
  K.part = (c, id, x, y, s, t, o) => { if (!P[id]) return old(c, id, x, y, s, t); c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; P[id](c, t || 0, o || {}); c.restore(); };
})();
