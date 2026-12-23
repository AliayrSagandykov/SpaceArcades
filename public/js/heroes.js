// Heroes of the space week. All original drawings.
// Kubik (3D toon CubeSat 2U), Tsupa (ground station), Ded Bip (first satellite), Captain Capybara, Glushila (radio noise), sky icons.
(function () {
  const A = window.ART, { C, PI, TAU, clamp, lerp, sm, out, spr, rnd, camera, renderParts, box, loft, ring, solid, facing, poly, line3, ell, rr, txt } = A;
  const ink = (c, lw = 10, col = C.ink) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
  const begin = (c, x, y, o) => { c.save(); c.translate(x, y); c.rotate(o.rot || 0); const s = o.s || 1; c.scale(s * (o.fx || 1), s); };
  const el = (c, x, y, a, b, col, lw = 10) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); if (col) { c.fillStyle = col; c.fill(); } if (lw) ink(c, lw); };
  const box2 = (c, x, y, w, h, r, col, lw = 10) => { rr(c, x, y, w, h, r); if (col) { c.fillStyle = col; c.fill(); } if (lw) ink(c, lw); };

  // ---------- Kubik, 3D ----------
  function kface(c, cam, Aa, o) {
    if (!facing(cam, Aa, .5)) return;
    const z = .508, s = o.scale || 1, f = o.face || 'normal', t = o.t || 0, G = o.eye || '#8dfff0', cy = .52;
    poly(c, cam, Aa, ell(0, cy, .43, .37, 28, .45), z, C.ink);
    const blink = (f === 'normal' || f === 'happy') && Math.abs(((t * .37) % 1) - .5) < .018 ? .1 : 1;
    for (const sx of [-1, 1]) {
      const x = sx * .19, y = cy + .07;
      if (f === 'happy') line3(c, cam, Aa, Array.from({ length: 9 }, (_, i) => [x + (i / 8 - .5) * .2, y - .04 + Math.sin(i / 8 * PI) * .1]), z, G, .045 * s);
      else if (f === 'sad') line3(c, cam, Aa, Array.from({ length: 9 }, (_, i) => [x + (i / 8 - .5) * .2, y + .05 - Math.sin(i / 8 * PI) * .08]), z, G, .045 * s);
      else { const b = f === 'wow' ? 1.25 : 1; poly(c, cam, Aa, ell(x, y, .075 * b, .1 * b * blink), z, G); if (blink > .5) poly(c, cam, Aa, ell(x + .022, y + .035, .025, .028), z, C.white); }
    }
    const m = o.mouth || 0, my = cy - .15;
    if (m > .08 || f === 'wow') poly(c, cam, Aa, ell(0, my, f === 'wow' ? .05 : .09, .02 + .06 * Math.max(m, f === 'wow' ? .6 : 0)), z, C.pink);
    else if (f === 'sad') line3(c, cam, Aa, Array.from({ length: 7 }, (_, i) => [(i / 6 - .5) * .2, my - .03 + Math.sin(i / 6 * PI) * .05]), z, G, .035 * s);
    else line3(c, cam, Aa, Array.from({ length: 7 }, (_, i) => [(i / 6 - .5) * .2, my + .03 - Math.sin(i / 6 * PI) * .06]), z, G, .035 * s);
  }
  function kpanel(c, cam, Aa, sx, s) {
    const z = facing(cam, Aa, .04) ? .04 : -.04, x0 = sx * 1.2, col = '#a9bdff', lw = .022 * s;
    line3(c, cam, Aa, [[x0, -.72], [x0, .72]], z, col, lw);
    for (const y of [-.36, 0, .36]) line3(c, cam, Aa, [[x0 - .44, y], [x0 + .44, y]], z, col, lw);
  }
  function kubikParts(o) {
    const L = [], s = o.scale || 1, ln = { line: .07 * s }, body = o.body || C.white, wing = o.wing ?? 1;
    if (wing > 0) for (const sx of [-1, 1]) {
      L.push(solid(box(sx * .62, 0, 0, .26, .12, .12), C.dark, o, ln));
      L.push(solid(box(sx * 1.2, 0, 0, .95, 1.5, .07), C.blue, o, { ...ln, decal: (c, cam) => kpanel(c, cam, o, sx, s) }));
    }
    L.push(solid(box(0, -.5, 0, 1, .97, 1), body, o, { ...ln, bias: .1 }));
    L.push(solid(box(0, .5, 0, 1, .97, 1), body, o, { ...ln, bias: .12, decal: (c, cam) => kface(c, cam, o, o) }));
    L.push(solid(box(0, 0, 0, 1.04, .08, 1.04), C.orange, o, { ...ln, bias: .14 }));
    L.push(solid(box(.28, 1.3, -.2, .07, .62, .07), C.dark, o, ln));
    L.push(solid(loft([ring(1.56, .12, .12, 8, 1, .28, -.2), ring(1.78, .12, .12, 8, 1, .28, -.2)]), C.yellow, o, ln));
    return L;
  }
  // x,y = screen centre, f = size (about 0.4 px of width per unit of f)
  function kubik(c, x, y, f, o = {}) {
    const cam = camera({ pos: [0, .5, -7.5], pitch: .066, cx: x, cy: y, f });
    renderParts(c, cam, kubikParts({ pos: [0, 0, 0], t: 0, ...o, yaw: PI + (o.yaw || 0) }));
  }

  // ---------- Ded Bip: the first satellite ----------
  function ded(c, x, y, o = {}) {
    const t = o.t || 0, bp = o.beep || 0; begin(c, x, y, { ...o, rot: (o.rot || 0) + Math.sin(t * 1.7) * .04 });
    if (bp > 0) { c.save(); c.globalAlpha = clamp(bp); for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(0, 0, 135 + k * 42 + bp * 26, -.62, .62); c.strokeStyle = C.yellow; c.lineWidth = 16; c.lineCap = 'round'; c.stroke(); } c.restore(); }
    [[-.9, -.5, -255, -200], [-.99, -.18, -300, -75], [-.99, .18, -300, 75], [-.9, .5, -255, 200]].forEach(([ax, ay, ex, ey], i) => {
      const w = Math.sin(t * 3 + i) * 9; c.beginPath(); c.moveTo(ax * 96, ay * 96); c.quadraticCurveTo((ax * 96 + ex) / 2, (ay * 96 + ey) / 2 + w * .5, ex, ey + w); ink(c, 17); c.strokeStyle = '#e6e9f8'; c.lineWidth = 7; c.stroke();
    });
    const g = c.createRadialGradient(-34, -42, 8, 0, 0, 112); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#cdd3ee'); g.addColorStop(1, '#8a92ba');
    c.beginPath(); c.arc(0, 0, 100, 0, TAU); c.fillStyle = g; c.fill(); ink(c, 10);
    c.beginPath(); c.ellipse(0, 6, 99, 24, 0, .12, PI - .12); c.strokeStyle = 'rgba(23,19,43,.3)'; c.lineWidth = 5; c.stroke();
    const bl = Math.abs(((t * .29 + .3) % 1) - .5) < .02 ? .15 : 1, hp = o.face === 'happy';
    c.beginPath(); c.moveTo(-6, -14); c.lineTo(22, -14); ink(c, 7);
    for (const sx of [-1, 1]) {
      const gx = sx * 37 + 8; c.beginPath(); c.arc(gx, -14, 27, 0, TAU); c.fillStyle = 'rgba(255,255,255,.6)'; c.fill(); ink(c, 7);
      if (hp) { c.beginPath(); c.arc(gx + 2, -8, 11, PI, 0); ink(c, 6); } else { c.beginPath(); c.ellipse(gx + 2, -12, 7, 10 * bl, 0, 0, TAU); c.fillStyle = C.ink; c.fill(); }
      c.beginPath(); c.moveTo(gx - sx * 24, -54 - (hp ? 6 : 0)); c.lineTo(gx + sx * 20, -50 + (hp ? -6 : 4)); ink(c, 16); c.strokeStyle = '#f4f4fb'; c.lineWidth = 8; c.stroke();
    }
    const m = o.mouth || 0;
    if (m > .08) el(c, 10, 44, 16, 5 + 13 * m, C.pink, 6); else { c.beginPath(); c.arc(10, 30, 22, .35, PI - .35); ink(c, 7); }
    c.restore();
  }

  // ---------- Tsupa: ground station laptop ----------
  function cupa(c, x, y, o = {}) {
    const t = o.t || 0; begin(c, x, y, o);
    c.beginPath(); c.moveTo(196, 96); c.lineTo(268, -70); ink(c, 15);
    c.save(); c.translate(276, -92); c.rotate(.55 + Math.sin(t * 2) * .05); el(c, 0, 0, 58, 22, C.white, 9); c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -40); ink(c, 7); el(c, 0, -44, 9, 9, C.orange, 6); c.restore();
    c.beginPath(); A.trace(c, [[-190, 92], [190, 92], [228, 140], [-228, 140]]); c.fillStyle = '#cdd3ee'; c.fill(); ink(c, 10);
    box2(c, -70, 104, 140, 16, 8, '#8a92ba', 0);
    box2(c, -172, -134, 344, 230, 36, C.dark, 10); box2(c, -150, -114, 300, 190, 22, C.ink, 0);
    const G = '#8dfff0', bl = Math.abs(((t * .33 + .6) % 1) - .5) < .018 ? .12 : 1, hp = o.face === 'happy';
    for (const sx of [-1, 1]) { if (hp) { c.beginPath(); c.arc(sx * 62, -30, 22, PI, 0); ink(c, 11, G); } else { el(c, sx * 62, -38, 20, 27 * bl, G, 0); if (bl > .5) el(c, sx * 62 + 7, -46, 7, 8, C.white, 0); } }
    const m = o.mouth || 0; if (m > .08) el(c, 0, 26, 26, 6 + 16 * m, C.pink, 0); else { c.beginPath(); c.arc(0, 8, 28, .35, PI - .35); ink(c, 9, G); }
    c.beginPath(); c.arc(0, -40, 208, PI * 1.1, PI * 1.9); ink(c, 24); c.strokeStyle = C.pink; c.lineWidth = 12; c.stroke();
    for (const sx of [-1, 1]) box2(c, sx * 198 - 27, -66, 54, 100, 22, C.pink, 9);
    c.restore();
  }

  // ---------- Captain Capybara ----------
  function kapi(c, x, y, o = {}) {
    const t = o.t || 0; begin(c, x, y, { ...o, rot: (o.rot || 0) + Math.sin(t * 1.3) * .015 });
    box2(c, -118, 40, 236, 200, 74, C.orange, 10);
    box2(c, -42, 104, 84, 58, 14, C.white, 6); el(c, -20, 133, 9, 9, C.lime, 0); el(c, 6, 133, 9, 9, C.red, 0); el(c, 28, 133, 6, 6, C.blue, 0);
    el(c, 0, 54, 96, 28, '#dcdcea', 8);
    for (const sx of [-1, 1]) el(c, sx * 80, -146, 23, 26, '#96663a', 9);
    box2(c, -108, -156, 216, 208, 84, '#bb8552', 10);
    box2(c, -74, -52, 148, 98, 46, '#a57242', 8);
    for (const sx of [-1, 1]) el(c, sx * 24, -18, 7, 10, C.ink, 0);
    c.beginPath(); c.moveTo(0, 2); c.lineTo(0, 16); ink(c, 6);
    const m = o.mouth || 0; if (m > .08) el(c, 0, 26, 16, 4 + 9 * m, C.ink, 0); else { c.beginPath(); c.arc(0, 8, 20, .5, PI - .5); ink(c, 6); }
    for (const sx of [-1, 1]) { el(c, sx * 60, -84, 12, 8, C.ink, 0); c.beginPath(); c.moveTo(sx * 60 - 19, -96); c.lineTo(sx * 60 + 19, -96); ink(c, 7); }
    if (o.mand !== 0) { el(c, 0, -180, 31, 28, '#ff9a1f', 8); c.beginPath(); c.ellipse(9, -209, 13, 6, -.5, 0, TAU); c.fillStyle = C.mint; c.fill(); ink(c, 5); }
    c.restore();
  }

  // ---------- Glushila: radio noise ----------
  function glush(c, x, y, o = {}) {
    const t = o.t || 0, f = Math.floor(t * 10), n = 16; begin(c, x + (rnd(f) - .5) * 8, y, o);
    c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, r = (i % 2 ? 100 : 152) + rnd(i + f * 7) * 28, px = Math.cos(a) * r * 1.15, py = Math.sin(a) * r * .92; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath();
    c.fillStyle = '#8f8aa8'; c.fill(); ink(c, 10);
    c.save(); c.clip(); for (let i = 0; i < 80; i++) { c.fillStyle = rnd(i + f * 13) > .5 ? '#ffffff' : '#2a2445'; c.globalAlpha = .45; c.fillRect((rnd(i * 3 + f) - .5) * 360, (rnd(i * 5 + f * 2) - .5) * 290, 14, 5); } c.restore();
    for (const sx of [-1, 1]) { el(c, sx * 48, -18, 25, 29, C.white, 7); el(c, sx * 48 - sx * 6, -12, 9, 11, C.ink, 0); c.beginPath(); c.moveTo(sx * 84, -62); c.lineTo(sx * 18, -40); ink(c, 11); }
    c.beginPath(); [-3, -2, -1, 0, 1, 2, 3].forEach((i, k) => { const px = i * 17, py = 46 + (k % 2 ? -11 : 11); k ? c.lineTo(px, py) : c.moveTo(px, py); }); ink(c, 8);
    c.beginPath(); c.arc(0, -20, 178, PI * 1.12, PI * 1.88); ink(c, 26); c.strokeStyle = C.dark; c.lineWidth = 13; c.stroke();
    for (const sx of [-1, 1]) box2(c, sx * 172 - 30, -52, 60, 112, 24, C.dark, 9);
    c.restore();
  }

  // ---------- sky icons, each fits about 300 x 260 ----------
  const ICON = {
    moon(c, t) {
      el(c, 0, 0, 100, 100, '#f6e9a8', 10); el(c, -48, 44, 17, 15, '#e0cf88', 0); el(c, 50, 52, 12, 11, '#e0cf88', 0); el(c, 10, -66, 13, 11, '#e0cf88', 0);
      c.beginPath(); c.moveTo(-88, -22); c.lineTo(88, -22); ink(c, 8);
      for (const sx of [-1, 1]) { c.beginPath(); A.trace(c, [[sx * 8, -34], [sx * 78, -34], [sx * 66, 10], [sx * 22, 10]]); c.fillStyle = C.ink; c.fill(); ink(c, 8); c.beginPath(); c.moveTo(sx * 34, -22); c.lineTo(sx * 46, -6); ink(c, 5, 'rgba(255,255,255,.7)'); }
      c.beginPath(); c.arc(0, 34, 26, .3, PI - .3); ink(c, 7);
    },
    iss(c, t) {
      box2(c, -150, -8, 300, 16, 8, '#8a92ba', 7);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const k of [0, 1]) { const x = sx * (70 + k * 44) - 18, y = sy > 0 ? 14 : -84; box2(c, x, y, 36, 70, 5, C.blue, 6); c.beginPath(); c.moveTo(x, y + 23); c.lineTo(x + 36, y + 23); c.moveTo(x, y + 46); c.lineTo(x + 36, y + 46); ink(c, 3, '#a9bdff'); }
      box2(c, -48, -30, 96, 60, 20, C.white, 8); el(c, -18, 0, 9, 9, C.sky, 5); el(c, 14, 0, 9, 9, C.sky, 5);
      box2(c, -14, 30, 28, 46, 10, '#dcdcea', 7); box2(c, -14, -74, 28, 44, 10, '#dcdcea', 7);
    },
    kazsat(c, t) {
      for (const sx of [-1, 1]) { box2(c, sx > 0 ? 44 : -150, -30, 106, 60, 6, C.blue, 7); c.beginPath(); for (const k of [1, 2]) { const x = sx > 0 ? 44 + k * 35 : -150 + k * 35; c.moveTo(x, -30); c.lineTo(x, 30); } ink(c, 3, '#a9bdff'); }
      box2(c, -44, -58, 88, 116, 16, C.yellow, 9); box2(c, -24, -38, 48, 30, 8, C.ink, 0); el(c, -8, -23, 5, 6, '#8dfff0', 0); el(c, 10, -23, 5, 6, '#8dfff0', 0);
      c.beginPath(); c.moveTo(0, 58); c.lineTo(0, 84); ink(c, 9); c.save(); c.translate(0, 98); el(c, 0, 0, 58, 20, C.white, 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); ink(c, 6); el(c, 0, 30, 7, 7, C.orange, 5); c.restore();
    },
    plane(c, t) {
      c.beginPath(); A.trace(c, [[-20, 6], [44, 6], [-36, 96], [-74, 96]]); c.fillStyle = '#cdd3ee'; c.fill(); ink(c, 8);
      c.beginPath(); A.trace(c, [[-128, -6], [-98, -6], [-140, -66], [-164, -66]]); c.fillStyle = C.orange; c.fill(); ink(c, 8);
      c.beginPath(); c.moveTo(-150, 0); c.quadraticCurveTo(-150, -30, -90, -30); c.lineTo(90, -30); c.quadraticCurveTo(160, -24, 162, 2); c.quadraticCurveTo(150, 30, 80, 30); c.lineTo(-120, 30); c.quadraticCurveTo(-150, 26, -150, 0); c.closePath(); c.fillStyle = C.white; c.fill(); ink(c, 9);
      for (let i = 0; i < 5; i++) el(c, -70 + i * 34, -6, 8, 8, C.sky, 4); c.beginPath(); c.moveTo(118, -20); c.quadraticCurveTo(150, -14, 156, 0); c.lineTo(112, 0); c.closePath(); c.fillStyle = C.sky; c.fill(); ink(c, 5);
    },
    bird(c, t) {
      const w = Math.sin(t * 9) * 34;
      c.beginPath(); c.moveTo(-10, -4); c.quadraticCurveTo(-70, -80 - w, -130, -30 - w); c.quadraticCurveTo(-70, -30 - w * .4, -30, 22); c.closePath(); c.fillStyle = '#6b5cff'; c.fill(); ink(c, 8);
      el(c, 0, 12, 76, 44, '#8459ff', 9); el(c, 62, -14, 34, 32, '#8459ff', 9); el(c, 72, -20, 7, 8, C.ink, 0);
      c.beginPath(); A.trace(c, [[92, -14], [128, -4], [92, 8]]); c.fillStyle = C.yellow; c.fill(); ink(c, 6);
      c.beginPath(); A.trace(c, [[-68, 4], [-128, -8], [-118, 36]]); c.fillStyle = '#6b5cff'; c.fill(); ink(c, 7);
    },
    cloud(c, t) {
      c.beginPath(); [[-80, 20, 56], [-20, -22, 70], [58, -4, 60], [110, 28, 42], [10, 34, 62]].forEach(([x, y, r]) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }); ink(c, 18);
      c.fillStyle = C.white; c.fill(); el(c, -30, 20, 7, 9, C.ink, 0); el(c, 20, 20, 7, 9, C.ink, 0); c.beginPath(); c.arc(-5, 36, 14, .3, PI - .3); ink(c, 6);
    },
    balloon(c, t) {
      c.beginPath(); c.moveTo(0, 62); c.bezierCurveTo(-24 + Math.sin(t * 3) * 10, 100, 24, 130, Math.sin(t * 3 + 1) * 14, 170); ink(c, 6);
      el(c, 0, -30, 78, 92, C.red, 10); c.beginPath(); A.trace(c, [[-12, 60], [12, 60], [0, 76]]); c.fillStyle = C.red; c.fill(); ink(c, 7); el(c, -28, -62, 14, 22, 'rgba(255,255,255,.55)', 0);
    },
    helmet(c, t) {
      el(c, 0, 0, 100, 100, C.white, 10); box2(c, -70, -44, 140, 92, 40, C.ink, 8); c.beginPath(); c.moveTo(-40, -22); c.quadraticCurveTo(-20, -34, 6, -30); ink(c, 9, 'rgba(255,255,255,.6)');
      box2(c, -30, 76, 60, 30, 10, C.orange, 8);
    },
    many(c, t) {
      el(c, 0, 0, 62, 62, C.blue, 9); el(c, -18, -14, 26, 18, C.mint, 0); el(c, 22, 22, 18, 13, C.mint, 0);
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * (.4 + (i % 3) * .2), r = 86 + (i % 4) * 14; c.fillStyle = i % 3 ? C.white : C.yellow; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r * .8, 7, 0, TAU); c.fill(); }
    },
  };
  function icon(c, id, x, y, s, t, o = {}) {
    if (id === 'kubik') return kubik(c, x, y + 10 * s, 560 * s, { t, face: o.face || 'normal', yaw: Math.sin(t * 1.2) * .35 });
    if (id === 'bip') return ded(c, x + 40 * s, y, { s: .78 * s, t, face: o.face });
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; ICON[id](c, t); c.restore();
  }
  window.CH = { kubik, ded, cupa, kapi, glush, icon, ink, el, box2 };
})();
