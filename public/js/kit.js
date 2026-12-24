// Shared mini-engine of the arcade games and the hub: canvas loop, pointer input, buttons, sound, music, saved progress.
window.KIT = (function () {
  const A = window.ART, { C, PI, TAU, clamp, lerp, spr, rnd, F, rr, card, txt, emo } = A;
  const W = 1920, H = 1080, cv = document.getElementById('c'), c = cv.getContext('2d');
  const K = { W, H, cv, c, T: 0, DT: 0, ptr: { x: -9, y: -9 }, lang: 'ru', mute: false, musicOn: true, music: '', hits: [], warp: 1 };

  // ---------- saved progress: the hub keeps a copy in memory in case the browser refuses storage ----------
  let mem = window.HUBSTORE || {}; try { if (!window.HUBSTORE && window.parent !== window && window.parent.HUBSTORE) mem = window.parent.HUBSTORE; } catch (e) {}
  K.load = (key, def) => { try { const v = localStorage.getItem('cubehub:' + key); if (v) return JSON.parse(v); } catch (e) {} return key in mem ? mem[key] : def; };
  K.save = (key, val) => { mem[key] = val; try { localStorage.setItem('cubehub:' + key, JSON.stringify(val)); } catch (e) {} };
  if (mem.__lang) K.lang = mem.__lang; try { const l = localStorage.getItem('sat_lang'); if (l) K.lang = l === 'en' ? 'en' : 'ru'; } catch (e) {}
  K.setLang = l => { K.lang = l; mem.__lang = l; document.documentElement.lang = l; try { localStorage.setItem('sat_lang', l); } catch (e) {} };
  K.tr = S => k => S[K.lang][k];

  // ---------- sound ----------
  let ac; const audio = K.audio = () => { try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; };
  const tone = K.tone = (f, d, o = {}) => { if (K.mute || !ac) return; const t = ac.currentTime + (o.at || 0), g = ac.createGain(), s = ac.createOscillator(); s.type = o.type || 'square'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(o.g || .08, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(ac.destination); s.start(t); s.stop(t + d + .02); };
  K.hiss = (d = .4, g = .12) => { if (K.mute || !ac) return; const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), gn = ac.createGain(); s.buffer = b; gn.gain.value = g; s.connect(gn); gn.connect(ac.destination); s.start(); };
  K.sfx = {
    pop: () => tone(420, .12, { to: 900, type: 'sine', g: .2 }), ok: () => [659, 880, 1047, 1319].forEach((f, i) => tone(f, .2, { at: i * .07, type: 'triangle', g: .14 })),
    no: () => [300, 250, 200].forEach((f, i) => tone(f, .2, { at: i * .13, type: 'sawtooth', g: .08 })), win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, .3, { at: i * .12, type: 'triangle', g: .14 })),
    whoosh: () => tone(280, .4, { to: 1300, type: 'sine', g: .16 }), thud: () => tone(170, .22, { to: 55, type: 'sine', g: .3 }), zap: () => tone(1300, .1, { to: 500, type: 'square', g: .05 }),
    coin: () => [988, 1319].forEach((f, i) => tone(f, .12, { at: i * .06, type: 'square', g: .07 })), bip: () => tone(1000, .16, { type: 'sine', g: .2 }), boom: () => { tone(120, .3, { to: 40, type: 'sawtooth', g: .2 }); K.hiss(.3, .12); },
  };

  // ---------- music: two loops played with oscillators ----------
  let mg = null, mPat = '', mStep = 0, mNext = 0, noiseBuf = null;
  const MUS = {
    lobby: { bpm: 116, roots: [36, 33, 29, 31], chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]],
      lead: [[76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 76, 0, 74, 0, 0], [72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 76, 72, 0, 71, 0, 0], [69, 0, 72, 0, 77, 0, 72, 0, 81, 0, 79, 77, 0, 76, 0, 0], [74, 0, 79, 0, 83, 0, 79, 0, 86, 0, 83, 79, 0, 74, 79, 0]] },
    think: { bpm: 128, roots: [33, 29, 26, 28], arp: [[69, 76, 81, 76, 72, 76, 81, 76], [65, 72, 77, 72, 69, 72, 77, 72], [62, 69, 74, 69, 65, 69, 74, 69], [64, 71, 76, 71, 68, 71, 76, 71]] },
  };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function mNote(f, t, d, type, g, cut) { const o = ac.createOscillator(), gn = ac.createGain(); o.type = type; o.frequency.value = f; gn.gain.setValueAtTime(g, t); gn.gain.exponentialRampToValueAtTime(.0001, t + d); let node = o; if (cut) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; o.connect(fl); node = fl; } node.connect(gn); gn.connect(mg); o.start(t); o.stop(t + d + .03); }
  function mNoise(t, d, g, hp) { if (!noiseBuf) { noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * .3), ac.sampleRate); const ch = noiseBuf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; } const sc = ac.createBufferSource(), fl = ac.createBiquadFilter(), gn = ac.createGain(); sc.buffer = noiseBuf; fl.type = 'highpass'; fl.frequency.value = hp; gn.gain.setValueAtTime(g, t); gn.gain.exponentialRampToValueAtTime(.0001, t + d); sc.connect(fl); fl.connect(gn); gn.connect(mg); sc.start(t); sc.stop(t + d + .02); }
  function mKick(t) { const o = ac.createOscillator(), gn = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); gn.gain.setValueAtTime(.45, t); gn.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(gn); gn.connect(mg); o.start(t); o.stop(t + .2); }
  function mStepPlay(name, i, t) {
    const m = MUS[name], bar = Math.floor(i / 16) % 4, st = i % 16, root = m.roots[bar], sd = 60 / m.bpm / 4;
    if (name === 'lobby') {
      if (st % 4 === 0) mKick(t); if (st % 8 === 4) mNoise(t, .12, .14, 1500); if (st % 2 === 0) mNoise(t, .04, .045, 6000);
      if (st % 2 === 0) mNote(hz(root + (st % 8 === 4 || st === 14 ? 12 : 0)), t, sd * 1.7, 'triangle', .36);
      if (st === 0 || st === 6 || st === 12) m.chords[bar].forEach(n => mNote(hz(n), t, sd * 2.4, 'sawtooth', .055, 1500));
      const n = m.lead[bar][st]; if (n) mNote(hz(n), t, sd * 1.8, 'square', .11, 2400);
    } else {
      if (st % 4 === 0) { mKick(t); mNote(1400, t, .03, 'sine', .09); } if (st % 4 === 2) mNoise(t, .03, .045, 7000);
      if (st % 2 === 0) mNote(hz(root), t, sd * 1.2, 'triangle', .34);
      mNote(hz(m.arp[bar][st % 8]), t, sd * 1.6, 'sine', st % 4 === 0 ? .22 : .15);
    }
  }
  function musicTick() {
    if (!ac) return; if (!mg) { mg = ac.createGain(); mg.gain.value = 0; mg.connect(ac.destination); }
    const want = K.mute || !K.musicOn ? '' : K.music; mg.gain.setTargetAtTime(want ? .6 : 0, ac.currentTime, .12);
    if (want !== mPat) { mPat = want; mStep = 0; mNext = ac.currentTime + .08; }
    if (!want) return; const sd = 60 / MUS[want].bpm / 4; if (mNext < ac.currentTime - .5) mNext = ac.currentTime + .05;
    while (mNext < ac.currentTime + .2) { mStepPlay(want, mStep, mNext); mStep++; mNext += sd; }
  }

  // ---------- ui ----------
  const inside = (p, h) => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h;
  K.hit = (id, x, y, w, h, fn) => { const o = { id, x, y, w, h, fn }; K.hits.push(o); return inside(K.ptr, o); };
  K.btn = (id, label, x, y, w, h, col, fn, o = {}) => {
    if ((o.k ?? 1) <= 0) return; const hov = !o.off && K.hit(id, x - w / 2, y - h / 2, w, h, fn), k = (o.k ?? 1) * (hov ? 1.05 : 1);
    c.save(); c.translate(x, y); c.scale(k, k); if (o.dim) c.globalAlpha = .35; card(c, -w / 2, -h / 2, w, h, { col, r: o.r ?? 38 });
    txt(c, label, 0, o.sub ? -h * .14 : 3, o.size || 60, { lw: 0, col: o.ink || C.ink, max: w - 50 }); if (o.sub) txt(c, o.sub, 0, h * .26, o.ss || 36, { lw: 0, col: o.ink || C.ink, font: F.txt, max: w - 40 }); c.restore();
  };
  K.wrap = (s, font, max) => { c.font = font; const L = ['']; s.split(' ').forEach(w => { const t = L.at(-1) ? L.at(-1) + ' ' + w : w; if (c.measureText(t).width > max && L.at(-1)) L.push(w); else L[L.length - 1] = t; }); return L; };
  K.plate = (s, y, o = {}) => {
    const size = o.size || 50, L = K.wrap(s, F.txt(size), o.max || 1400), w = Math.max(...L.map(l => c.measureText(l).width)) + 90, h = L.length * size * 1.2 + 36, k = o.k ?? 1; if (k <= 0) return;
    c.save(); c.translate(o.x || 960, y + h / 2); c.scale(k, k); card(c, -w / 2, -h / 2, w, h, { col: o.col || C.white, r: 34 }); L.forEach((l, i) => txt(c, l, 0, (i - (L.length - 1) / 2) * size * 1.2 + 2, size, { lw: 0, col: C.ink, font: F.txt })); c.restore();
  };
  K.stars = (n = 90) => { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 100) * H, r = 1.5 + rnd(i + 200) * 3, k = .5 + .5 * Math.sin(K.T * (1 + rnd(i + 300) * 2) + i); c.globalAlpha = .3 + .7 * k; c.fillStyle = i % 7 ? '#ffffff' : C.yellow; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } c.globalAlpha = 1; };
  K.space = (a = '#0d0a2c', b = '#2a1a6b') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); K.stars(); };
  K.star = (x, y, r, on, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.12); c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, d = i % 2 ? r * .46 : r; i ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fillStyle = on ? C.yellow : '#3a3360'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = r * .22; c.lineJoin = 'round'; c.stroke(); c.restore(); };
  // sound, music and language switches, top right
  K.corner = (withLang) => {
    const y = 56, tog = (id, e, x, on, fn) => { const hov = K.hit(id, x - 34, y - 34, 68, 68, fn); c.save(); c.globalAlpha = on ? 1 : .45; card(c, x - 30, y - 30, 60, 60, { r: 30, col: hov ? C.yellow : C.white, lw: 6, sh: 0 }); emo(c, e, x, y + 2, 34); c.restore(); };
    tog('snd', K.mute ? '🔇' : '🔊', 1856, !K.mute, () => { K.mute = !K.mute; }); tog('mus', '🎵', 1780, K.musicOn, () => { K.musicOn = !K.musicOn; });
    if (withLang) for (const [l, lab, x] of [['ru', 'РУССКИЙ', 1500], ['en', 'ENGLISH', 1660]]) K.btn('lang_' + l, lab, x, y, 150, 56, K.lang === l ? C.lime : '#b9b3ff', () => { K.setLang(l); K.sfx.pop(); }, { size: 22, r: 28 });
  };
  // level picker shared by the arcade games: o = { title, sub, n, stars: [..], cols, onPick, names }
  K.levels = (o, u) => {
    const cols = o.cols || 5, rows = Math.ceil(o.n / cols), open = Math.min(o.n, o.stars.filter(s => s > 0).length + 1), gx = o.gx || 250, gy = 230, x0 = 960 - (cols - 1) * gx / 2, y0 = 470 - (rows - 1) * gy / 2 + 60;
    txt(c, o.title, 960, 150, 110, { col: C.yellow, k: spr(u, 2.4, .5), rot: -.02, max: 1500 }); txt(c, o.sub, 960, 255, 44, { font: F.txt, col: '#cfd5ee', lw: 10, k: spr(u - .15, 2.4, .6), max: 1600 });
    for (let i = 0; i < o.n; i++) {
      const x = x0 + (i % cols) * gx, y = y0 + Math.floor(i / cols) * gy, can = i < open || K.cheat, k = spr(u - .2 - i * .04, 2.6, .55); if (k <= 0) continue;
      const hov = K.hit('lv' + i, x - 100, y - 100, 200, 200, () => { if (can) { K.sfx.pop(); o.onPick(i); } else K.sfx.no(); });
      c.save(); c.translate(x, y); c.scale(k * (hov && can ? 1.07 : 1), k * (hov && can ? 1.07 : 1)); card(c, -90, -90, 180, 180, { r: 44, col: !can ? '#3a3360' : o.stars[i] ? C.lime : C.yellow });
      if (can) txt(c, '' + (i + 1), 0, -14, 84, { lw: 0, col: C.ink }); else { c.fillStyle = '#8f8aa8'; rr(c, -30, -16, 60, 50, 10); c.fill(); c.beginPath(); c.arc(0, -18, 20, PI, 0); c.strokeStyle = '#8f8aa8'; c.lineWidth = 10; c.stroke(); }
      if (can) for (let j = 0; j < 3; j++) K.star(-44 + j * 44, 52, 19, (o.stars[i] || 0) > j); c.restore();
    }
    txt(c, '★ ' + o.stars.reduce((s, v) => s + (v || 0), 0) + ' / ' + o.n * 3, 960, y0 + rows * gy - 60, 50, { col: C.white, font: F.txt, lw: 10 });
  };
  // end-of-level card: o = { win, stars, title, line, next, retry, menu } with labels in lab
  K.result = (o, u, lab) => {
    c.fillStyle = 'rgba(13,10,44,.72)'; c.fillRect(0, 0, W, H); const k = spr(u, 2.4, .55); if (k <= 0) return; if (o.win) A.confetti(c, u, W, H, 70);
    c.save(); c.translate(960, 520); c.scale(k, k); card(c, -520, -330, 1040, 660, { r: 60, col: o.win ? C.white : '#ffe0e6' });
    txt(c, o.title, 0, -230, 84, { lw: 0, col: o.win ? C.violet : C.red, max: 940 }); if (o.win) for (let j = 0; j < 3; j++) K.star(-170 + j * 170, -70, 72, o.stars > j, spr(u - .4 - j * .22, 3, .4));
    K.wrap(o.line || '', F.txt(44), 900).forEach((l, i) => txt(c, l, 0, (o.win ? 70 : -60) + i * 54, 44, { lw: 0, col: C.ink, font: F.txt })); c.restore();
    if (u > .7) { const B = []; if (o.next) B.push(['next', lab.next, C.lime, o.next]); B.push(['retry', lab.retry, C.yellow, o.retry], ['menu', lab.menu, C.white, o.menu]); if (!o.next) B[0][0] = 'next'; B.forEach(([id, l, col, fn], i) => K.btn(id, l, 960 + (i - (B.length - 1) / 2) * 330, 760, 300, 110, col, () => { K.sfx.pop(); fn(); }, { size: 40, k: spr(u - .7 - i * .08, 2.6, .5) })); }
  };

  // ---------- input and loop ----------
  const pt = e => { const r = cv.getBoundingClientRect(); K.ptr = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
  K.run = game => {
    cv.addEventListener('pointerdown', e => { pt(e); audio(); const h = [...K.hits].reverse().find(o => o.fn && inside(K.ptr, o)); if (h) h.fn(); else if (game.down) game.down(K.ptr); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener('pointermove', e => { pt(e); if (game.move) game.move(K.ptr); cv.style.cursor = K.hits.some(h => h.fn && inside(K.ptr, h)) ? 'pointer' : 'default'; });
    cv.addEventListener('pointerup', e => { pt(e); if (game.up) game.up(K.ptr); }); cv.addEventListener('pointercancel', () => { if (game.up) game.up(K.ptr, true); });
    addEventListener('keydown', e => {
      if (e.repeat) return; if (e.code === 'KeyM') K.mute = !K.mute; if (e.code === 'Escape' && game.esc) game.esc();
      if (e.code === 'KeyU' && e.shiftKey) K.cheat = true;
      if (e.code === 'Space' || e.code === 'Enter') { audio(); const h = K.hits.find(o => o.id === 'next'); if (h) h.fn(); e.preventDefault(); }
      if (game.key) game.key(e.code);
    });
    let res = 1, slow = 0, prev = 0; const size = () => { cv.width = W * res; cv.height = H * res; }; size();
    function loop(ms) { const dt = ms - prev; prev = ms; K.T = ms / 1000; K.DT = clamp(dt / 1000, 0, .05); if (dt > 34 && dt < 400) slow++; else slow = Math.max(0, slow - .5); if (slow > 40 && res > .5) { res -= .25; slow = 0; size(); }
      c.setTransform(res, 0, 0, res, 0, 0); c.globalAlpha = 1; c.setLineDash([]); K.hits = []; musicTick(); game.frame(); requestAnimationFrame(loop); }
    Promise.all(['900 40px Unbounded', '900 40px NunitoB'].map(f => document.fonts.load(f, 'Aя1'))).finally(() => requestAnimationFrame(loop));
  };
  K.hitsList = () => K.hits.map(h => ({ id: h.id, x: h.x, y: h.y, w: h.w, h: h.h }));
  return K;
})();
