(function () {
  const C = { ink: '#17132b', white: '#fffdf7', orange: '#ff5a1f', yellow: '#ffd12e', lime: '#b8f227', blue: '#2f5bff',
    sky: '#5cc8ff', pink: '#ff3f7f', violet: '#6d3bff', mint: '#12c99b', red: '#f5283c', grey: '#8f8aa8', dark: '#2a2445' };
  const PI = Math.PI, TAU = PI * 2;
  const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const lerp = (a, b, k) => a + (b - a) * k;
  const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const out = x => 1 - Math.pow(1 - clamp(x), 3);
  const inn = x => Math.pow(clamp(x), 3);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  // Spring step response: 0 -> 1 with a small overshoot.
  const spr = (t, f = 2.6, z = 0.5) => { if (t <= 0) return 0; const w = TAU * f, d = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + (z * w / d) * Math.sin(d * t)); };
  const bump = (t, a, b, r = 0.25) => sm(seg(t, a, a + r)) * (1 - sm(seg(t, b - r, b)));
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ---------- colour ----------
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join(''); };

  // ---------- 3D ----------
  const rot = (p, o) => { let [x, y, z] = p, c, s, a, b;
    if (o.roll) { c = Math.cos(o.roll); s = Math.sin(o.roll); a = x * c + y * s; b = -x * s + y * c; x = a; y = b; }
    if (o.pitch) { c = Math.cos(o.pitch); s = Math.sin(o.pitch); a = y * c - z * s; b = y * s + z * c; y = a; z = b; }
    if (o.yaw) { c = Math.cos(o.yaw); s = Math.sin(o.yaw); a = x * c + z * s; b = -x * s + z * c; x = a; z = b; }
    return [x, y, z]; };
  const place = (p, o) => { const s = o.scale || 1, q = rot([p[0] * s, p[1] * s, p[2] * s], o), P = o.pos || [0, 0, 0]; return [q[0] + P[0], q[1] + P[1], q[2] + P[2]]; };
  function camera(o) { // pos, yaw, pitch (>0 looks down), cx, cy, f
    const cy = Math.cos(o.yaw || 0), sy = Math.sin(o.yaw || 0), cp = Math.cos(o.pitch || 0), sp = Math.sin(o.pitch || 0), r = o.roll || 0;
    const cr = Math.cos(r), sr = Math.sin(r);
    const view = p => { const x = p[0] - o.pos[0], y = p[1] - o.pos[1], z = p[2] - o.pos[2];
      const X = x * cy - z * sy, Z = x * sy + z * cy; const a = y * cp + Z * sp, b = -y * sp + Z * cp; return [X * cr - a * sr, X * sr + a * cr, b]; };
    const scr = v => [o.cx + o.f * v[0] / v[2], o.cy - o.f * v[1] / v[2]];
    return { ...o, view, scr, prj: p => { const v = view(p); return v[2] < 0.15 ? null : [...scr(v), v[2]]; } };
  }
  const NEAR = 0.15;
  function clipNear(vs) { const r = []; for (let i = 0; i < vs.length; i++) { const a = vs[i], b = vs[(i + 1) % vs.length];
    if (a[2] >= NEAR) r.push(a); if ((a[2] >= NEAR) !== (b[2] >= NEAR)) { const k = (NEAR - a[2]) / (b[2] - a[2]); r.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k), NEAR]); } } return r; }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const LIGHT = norm([-0.45, 0.8, -0.5]);
  const trace = (c, pts) => { pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };

  // A part is a convex solid: {faces:[{p:[3d..],col}], line, flat, alpha, decal(c,cam)}
  function renderParts(c, cam, parts) {
    const L = parts.map(P => { let n = 0, m = [0, 0, 0]; P.faces.forEach(f => f.p.forEach(q => { m[0] += q[0]; m[1] += q[1]; m[2] += q[2]; n++; })); m = m.map(v => v / n);
      return { P, m, z: cam.view(m)[2] - (P.bias || 0) }; }).filter(o => o.z > -6).sort((a, b) => b.z - a.z);
    for (const { P, m, z } of L) {
      const vis = [];
      for (const f of P.faces) {
        let n = norm(cross(sub(f.p[1], f.p[0]), sub(f.p[2], f.p[0])));
        if (!P.flat) { if (dot(n, sub(f.p[0], m)) < 0) n = n.map(v => -v); if (dot(n, sub(f.p[0], cam.pos)) > 0) continue; }
        const v = clipNear(f.p.map(cam.view)); if (v.length < 3) continue;
        const l = P.flat || P.unlit ? 1 : dot(n, LIGHT);
        vis.push({ s: v.map(cam.scr), col: P.flat || P.unlit ? f.col : l > 0.45 ? mix(f.col, '#ffffff', 0.22) : l > -0.05 ? f.col : mix(f.col, '#2a1a6b', 0.34) });
      }
      if (!vis.length) continue;
      c.save(); c.globalAlpha *= P.alpha ?? 1; c.lineJoin = 'round';
      const lw = (P.line ?? 0.07) * cam.f / Math.max(z, 1.2);
      if (lw > 0) { c.beginPath(); vis.forEach(f => trace(c, f.s)); c.strokeStyle = P.ink || C.ink; c.lineWidth = lw; c.stroke(); }
      for (const f of vis) { c.beginPath(); trace(c, f.s); c.fillStyle = f.col; c.strokeStyle = f.col; c.lineWidth = 1.2; c.fill(); if (!P.flat) c.stroke(); }
      c.restore();
      if (P.decal) P.decal(c, cam);
    }
  }
  const box = (x, y, z, w, h, d) => { const X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2], q = (a, b, e) => [X[a], Y[b], Z[e]];
    return [[q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], [q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)], [q(0, 0, 0), q(0, 0, 1), q(0, 1, 1), q(0, 1, 0)],
      [q(1, 0, 0), q(1, 0, 1), q(1, 1, 1), q(1, 1, 0)], [q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)], [q(0, 0, 0), q(1, 0, 0), q(1, 0, 1), q(0, 0, 1)]]; };
  const loft = (rings) => { const F = [], n = rings[0].length; for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push([rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]); } F.push(rings[0], rings[rings.length - 1]); return F; };
  const ring = (y, rx, rz, n = 12, p = 1, ox = 0, oz = 0) => Array.from({ length: n }, (_, i) => { const a = (i + 0.5) / n * TAU, c = Math.cos(a), s = Math.sin(a); return [ox + Math.sign(c) * Math.pow(Math.abs(c), p) * rx, y, oz + Math.sign(s) * Math.pow(Math.abs(s), p) * rz]; });
  const solid = (faces, col, o, extra = {}) => ({ faces: faces.map(f => ({ p: f.map(v => place(v, o)), col })), ...extra });
  const facing = (cam, A, z) => { const a = place([0, 0, z], A), n = sub(place([0, 0, z + Math.sign(z)], A), a); return dot(n, sub(cam.pos, a)) > 0; };
  function poly(c, cam, A, pts, z, col, stroke, lw) { const s = pts.map(p => cam.prj(place([p[0], p[1], z], A))); if (s.some(v => !v)) return; c.beginPath(); trace(c, s);
    if (col) { c.fillStyle = col; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw * cam.f / s[0][2]; c.lineJoin = 'round'; c.stroke(); } }
  function line3(c, cam, A, pts, z, col, lw) { const s = pts.map(p => cam.prj(place([p[0], p[1], z], A))); if (s.some(v => !v)) return; c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.strokeStyle = col; c.lineWidth = lw * cam.f / s[0][2]; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
  const ell = (x, y, a, b, n = 20, p = 1) => Array.from({ length: n }, (_, i) => { const q = i / n * TAU, u = Math.cos(q), v = Math.sin(q); return [x + Math.sign(u) * Math.pow(Math.abs(u), p) * a, y + Math.sign(v) * Math.pow(Math.abs(v), p) * b]; });
  function disc(c, cam, A, x, y, z, r, col) { if (facing(cam, A, z)) poly(c, cam, A, ell(x, y, r, r), z, col); }
  const box3 = (x, y, z, w, h, d, col, o, ex) => solid(box(x, y, z, w, h, d), col, o, ex);
  const F = { big: s => `900 ${s}px Unbounded`, txt: s => `900 ${s}px NunitoB` };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  function card(c, x, y, w, h, o = {}) { c.save(); c.lineJoin = 'round'; if (o.sh !== 0) { rr(c, x + 10, y + 12, w, h, o.r ?? 32); c.fillStyle = C.ink; c.fill(); } rr(c, x, y, w, h, o.r ?? 32); c.fillStyle = o.col || C.white; c.fill(); c.strokeStyle = C.ink; c.lineWidth = o.lw ?? 8; c.stroke(); c.restore(); }
  // Sticker text: ink outline + hard shadow.
  function txt(c, s, x, y, size, o = {}) { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); const k = o.k ?? 1; if (k <= 0) { c.restore(); return 0; } c.scale(k, k);
    c.font = (o.font || F.big)(size); c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    if (o.max) { const w = c.measureText(s).width; if (w > o.max) { size *= o.max / w; c.font = (o.font || F.big)(size); } }
    const lw = o.lw ?? size * .24; if (lw) { c.strokeStyle = o.ink || C.ink; c.lineWidth = lw; c.strokeText(s, 0, size * .07); c.strokeText(s, 0, 0); }
    c.fillStyle = o.col || C.white; c.fillText(s, 0, 0); const w = c.measureText(s).width; c.restore(); return w; }
  function emo(c, e, x, y, size, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale((o.k ?? 1) * (o.fx || 1), o.k ?? 1); c.font = `${size}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = C.ink; c.fillText(e, 0, 0); c.restore(); }
  function burst(c, t, a, b, x = 960, y = 480, W = 1920, H = 1080) { c.fillStyle = a; c.fillRect(0, 0, W, H); c.fillStyle = b; c.beginPath(); for (let i = 0; i < 14; i++) { const q = i / 14 * TAU + t * .22; c.moveTo(x, y); c.lineTo(x + Math.cos(q) * 2400, y + Math.sin(q) * 2400); c.lineTo(x + Math.cos(q + TAU / 28) * 2400, y + Math.sin(q + TAU / 28) * 2400); } c.fill(); }
  function arrow(c, x, y, a, len, o = {}) { const w = o.w ?? 34; c.save(); c.translate(x, y); c.rotate(a); c.scale(o.k ?? 1, o.k ?? 1); c.beginPath(); trace(c, [[0, -w / 2], [len - w * 1.3, -w / 2], [len - w * 1.3, -w * 1.15], [len, 0], [len - w * 1.3, w * 1.15], [len - w * 1.3, w / 2], [0, w / 2]]); c.lineJoin = 'round'; c.strokeStyle = C.ink; c.lineWidth = o.lw ?? 16; c.stroke(); c.fillStyle = o.col || C.yellow; c.fill(); c.restore(); }
  function speed(c, t, n = 26, cx = 960, cy = 480, col = '#fff') { c.save(); c.globalAlpha *= .75; c.strokeStyle = col; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = rnd(i) * TAU, p = (t * (1.6 + rnd(i + 9)) + rnd(i + 3)) % 1, r = 380 + p * 1100; c.lineWidth = 3 + p * 9; c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .7); c.lineTo(cx + Math.cos(a) * (r + 60 + p * 200), cy + Math.sin(a) * (r + 60 + p * 200) * .7); c.stroke(); } c.restore(); }
  function confetti(c, t, W = 1920, H = 1080, n = 110) { if (t < 0) return; const K = [C.orange, C.yellow, C.lime, C.pink, C.sky, C.white]; for (let i = 0; i < n; i++) { const y = -60 - rnd(i) * 900 + t * (330 + rnd(i + 1) * 320); if (y > H + 40) continue; const yy = ((y % (H + 900)) + 0); c.save(); c.translate(rnd(i + 2) * W + Math.sin(t * 2 + i) * 50, yy); c.rotate(t * 4 * (rnd(i + 4) - .5) + i); c.scale(1, Math.cos(t * 6 + i)); c.fillStyle = K[i % 6]; c.fillRect(-13, -8, 26, 16); c.restore(); } }
  window.ART = { C, PI, TAU, clamp, lerp, sm, out, inn, seg, spr, bump, rnd, mix, rot, place, camera, renderParts, box, loft, ring, solid, facing, poly, line3, ell, disc, box3, F, rr, card, txt, emo, burst, arrow, speed, confetti, trace };
})();
