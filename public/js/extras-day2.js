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
