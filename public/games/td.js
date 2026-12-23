// "Защита сигнала": tower defence. Jammers crawl along the road to Kubik; friends on the pads stop them.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, X = window.TDCORE, { C, PI, TAU, clamp, lerp, spr, out, rnd, F, rr, card, txt } = A, { c, W, H } = K;
  const S = {
    ru: { title: 'ЗАЩИТА СИГНАЛА', sub: 'Глушилы ползут к Кубику. Расставь друзей вдоль дороги и не дай заглушить связь', menu: 'КАРТЫ', next: 'ДАЛЬШЕ', retry: 'ЕЩЁ РАЗ', wave: 'ВОЛНА', go: 'ПУСК ВОЛНЫ', link: 'СВЯЗЬ', up: 'УЛУЧШИТЬ', max: 'МАКСИМУМ',
      TW: { ant: ['АНТЕННА', 'бьёт первого'], bip: ['ДЕД БИП', 'бьёт всех рядом'], kap: ['КАПИБАРА', 'замедляет'], sun: ['ПАНЕЛЬ', 'даёт заряд'] },
      h1: 'Выбери антенну внизу и поставь её на площадку у дороги', h2: 'Теперь жми «Пуск волны». Заряд за сбитых Глушил трать на новых друзей', h3: 'Нажми на друга, чтобы улучшить его',
      win: 'СВЯЗЬ СПАСЕНА!', lose: 'СВЯЗЬ ЗАГЛУШЕНА', winL: n => 'Сигнал цел: ' + n + ' из 10', loseL: 'Поставь больше антенн у поворотов и не копи заряд зря', poor: 'МАЛО ЗАРЯДА', all: 'Все карты пройдены! ' },
    en: { title: 'SIGNAL DEFENCE', sub: 'Jammers crawl towards Kubik. Place friends along the road and keep the link alive', menu: 'MAPS', next: 'NEXT', retry: 'AGAIN', wave: 'WAVE', go: 'START WAVE', link: 'LINK', up: 'UPGRADE', max: 'MAX',
      TW: { ant: ['ANTENNA', 'hits the first one'], bip: ['GRANDPA BEEP', 'hits all nearby'], kap: ['CAPYBARA', 'slows them'], sun: ['SOLAR PANEL', 'makes charge'] },
      h1: 'Pick the antenna below and put it on a pad by the road', h2: 'Now press Start wave. Spend the charge from beaten Jammers on new friends', h3: 'Tap a friend to upgrade it',
      win: 'THE LINK IS SAFE!', lose: 'THE LINK IS JAMMED', winL: n => 'Signal left: ' + n + ' of 10', loseL: 'Put more antennas at the turns and do not sit on your charge', poor: 'NOT ENOUGH CHARGE', all: 'All maps complete! ' },
  }, L = k => S[K.lang][k];
  const N = X.MAPS.length, KINDS = ['ant', 'bip', 'kap', 'sun']; let best = K.load('td', []); best = Array.from({ length: N }, (_, i) => best[i] || 0);
  let scr = 'menu', t0 = 0, g = null, pick = null, selPad = -1, selTw = null, acc = 0, speed = 1, res = null, endT = 0, poorT = -9, hurtT = -9;
  const go = s => { scr = s; t0 = K.T; };
  function start(mi) { g = X.newGame(mi); pick = null; selPad = -1; selTw = null; acc = 0; res = null; endT = 0; go('play'); }
  function tryBuild(pi, kind) { if (!X.padFree(g, pi)) return; if (X.build(g, pi, kind)) { K.sfx.pop(); selPad = -1; pick = null; } else { K.sfx.no(); poorT = K.T; } }
  function sim() {
    if (res) return; acc += K.DT * speed * K.warp; let n = Math.floor(acc * 60); acc -= n / 60; const l0 = g.lives;
    while (n-- > 0) X.step(g, 1 / 60);
    const heard = {}; for (const f of g.fx) if (!f.at) { f.at = K.T; if (heard[f.k]) continue; heard[f.k] = 1; if (f.k === 'pop') K.sfx.coin(); else if (f.k === 'beam') K.sfx.zap(); else if (f.k === 'ring') K.sfx.bip(); }
    if (g.lives < l0) { hurtT = K.T; K.sfx.thud(); }
    if (g.won || g.lost) { const st = X.stars(g); if (g.won) { best[g.mi] = Math.max(best[g.mi], st); K.save('td', best); K.sfx.win(); } else K.sfx.no();
      res = { win: g.won, stars: st, title: L(g.won ? 'win' : 'lose'), line: g.won ? (g.mi === N - 1 ? L('all') : '') + L('winL')(g.lives) : L('loseL'), next: g.won && g.mi < N - 1 ? () => start(g.mi + 1) : null, retry: () => start(g.mi), menu: () => go('menu') }; endT = K.T; }
  }
  function jammer(x, y, r, t, col, eye) {
    c.save(); c.translate(x + Math.sin(t * 20) * 2, y); c.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + t * .5, d = i % 2 ? r * .72 : r * (1 + .08 * Math.sin(t * 9 + i)); i ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = C.ink; c.lineWidth = Math.max(5, r * .14); c.lineJoin = 'round'; c.stroke();
    for (const sx of [-1, 1]) { CH.el(c, sx * r * .3, -r * .1, r * .2, r * .22, eye || C.white, r * .08); CH.el(c, sx * r * .26, -r * .06, r * .08, r * .09, C.ink, 0); } c.beginPath(); for (let i = 0; i < 5; i++) { const px = (i - 2) * r * .14, py = r * .32 + (i % 2 ? -1 : 1) * r * .07; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.strokeStyle = C.ink; c.lineWidth = r * .09; c.stroke(); c.restore();
  }
  function enemy(e) {
    const E = X.EN[e.kind], bob = Math.sin(K.T * 6 + e.born) * 4;
    if (e.kind === 'deb') { c.save(); c.translate(e.x, e.y + bob); c.rotate(K.T * 2 + e.born); c.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, d = E.r * (.8 + rnd(k) * .3); k ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fillStyle = '#b9b3cc'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke(); c.restore(); }
    else jammer(e.x, e.y + bob, E.r, K.T + e.born, e.kind === 'boss' ? '#6d3bff' : e.kind === 'storm' ? '#5a5670' : '#8f8aa8', e.kind === 'boss' ? C.yellow : C.white);
    if (e.slow < 1) { c.beginPath(); c.arc(e.x, e.y + bob, E.r + 8, 0, TAU); c.strokeStyle = 'rgba(255,90,31,.8)'; c.lineWidth = 5; c.setLineDash([8, 8]); c.stroke(); c.setLineDash([]); }
    if (e.hp < e.max) { const w = E.r * 1.8; CH.box2(c, e.x - w / 2, e.y - E.r - 26 + bob, w, 12, 6, C.ink, 0); CH.box2(c, e.x - w / 2 + 2, e.y - E.r - 24 + bob, (w - 4) * clamp(e.hp / e.max), 8, 4, C.lime, 0); }
  }
  function tower(kind, x, y, lv, t, o = {}) {
    c.save(); c.translate(x, y); const k = o.k ?? 1; c.scale(k, k); CH.el(c, 0, 34, 62, 22, 'rgba(23,19,43,.5)', 0);
    if (kind === 'ant') CH.cupa(c, 0, -14, { s: .27, t }); else if (kind === 'bip') CH.ded(c, 12, -26, { s: .44, t, beep: o.fire ? 1 : 0 }); else if (kind === 'kap') CH.kapi(c, 0, -26, { s: .25, t, mand: 0 });
    else { c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, 30); c.lineTo(0, -10); c.strokeStyle = C.ink; c.lineWidth = 14; c.stroke(); c.save(); c.translate(0, -34); c.rotate(-.12); CH.box2(c, -58, -36, 116, 72, 10, C.blue, 8); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.beginPath(); for (let i = 1; i < 4; i++) { c.moveTo(-58 + i * 29, -36); c.lineTo(-58 + i * 29, 36); } c.moveTo(-58, 0); c.lineTo(58, 0); c.stroke(); if (o.fire) { c.globalAlpha = .5; CH.box2(c, -58, -36, 116, 72, 10, C.yellow, 0); } c.restore(); }
    for (let i = 0; i <= lv; i++) K.star(-22 * lv + i * 44, 62, 15, true); c.restore();
  }
  function play() {
    sim(); K.music = 'think'; const u = K.T - t0, m = g.m, P = m.path; c.fillStyle = '#12103a'; c.fillRect(0, 0, W, H); K.stars(50);
    // road
    c.lineCap = c.lineJoin = 'round'; const road = () => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); };
    road(); c.strokeStyle = C.ink; c.lineWidth = 104; c.stroke(); road(); c.strokeStyle = '#2f2a66'; c.lineWidth = 88; c.stroke(); road(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 5; c.setLineDash([4, 30]); c.lineDashOffset = -K.T * 40; c.stroke(); c.setLineDash([]);
    const [bx, by] = P[P.length - 1]; if (K.T - hurtT < .4) { c.beginPath(); c.arc(bx + 40, by, 150 * (K.T - hurtT) / .4 + 40, 0, TAU); c.strokeStyle = C.red; c.lineWidth = 12; c.stroke(); }
    CH.kubik(c, bx + 60, by - 6 + Math.sin(K.T * 2.4) * 8, 420, { t: K.T, face: g.lost ? 'sad' : K.T - hurtT < .6 ? 'wow' : 'happy', yaw: -.4 });
    // pads and towers
    m.pads.forEach(([x, y], i) => {
      const t = g.tw.find(t => t.pad === i);
      if (t) { const T = X.TW[t.kind]; if (selTw === t && T.range) { c.beginPath(); c.arc(x, y, T.range, 0, TAU); c.fillStyle = 'rgba(184,242,39,.1)'; c.fill(); c.strokeStyle = 'rgba(184,242,39,.7)'; c.lineWidth = 5; c.setLineDash([12, 12]); c.stroke(); c.setLineDash([]); }
        if (t.kind === 'kap' && t.on) { c.beginPath(); c.arc(x, y, T.range * (.9 + .1 * Math.sin(K.T * 5)), 0, TAU); c.strokeStyle = 'rgba(255,90,31,.35)'; c.lineWidth = 8; c.stroke(); }
        K.hit('tw' + i, x - 70, y - 90, 140, 170, () => { selTw = selTw === t ? null : t; pick = null; selPad = -1; K.sfx.pop(); }); return; }
      const want = pick || selPad === i, hov = !res && K.hit('pad' + i, x - 66, y - 66, 132, 132, () => { if (pick) tryBuild(i, pick); else { selPad = selPad === i ? -1 : i; selTw = null; K.sfx.pop(); } });
      if (pick && hov && X.TW[pick].range) { c.beginPath(); c.arc(x, y, X.TW[pick].range, 0, TAU); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.setLineDash([10, 12]); c.stroke(); c.setLineDash([]); }
      c.beginPath(); c.arc(x, y, 52 + (want ? Math.sin(K.T * 6) * 5 : 0), 0, TAU); c.fillStyle = selPad === i ? 'rgba(255,209,46,.35)' : 'rgba(255,255,255,.08)'; c.fill(); c.setLineDash([14, 12]); c.lineDashOffset = -K.T * 20; c.strokeStyle = want ? C.yellow : 'rgba(255,255,255,.45)'; c.lineWidth = want ? 8 : 5; c.stroke(); c.setLineDash([]); txt(c, '+', x, y + 2, 60, { lw: 0, col: want ? C.yellow : 'rgba(255,255,255,.5)' });
    });
    [...g.tw].sort((a, b) => a.y - b.y).forEach(t => tower(t.kind, t.x, t.y, t.lv, K.T + t.pad, { fire: g.t - t.fire < .25 }));
    g.en.forEach(enemy);
    for (const f of g.fx) { const e = K.T - (f.at || K.T); if (e > .7) continue;
      if (f.k === 'beam' && e < .14) { c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x2, f.y2); c.strokeStyle = C.ink; c.lineWidth = 12; c.stroke(); c.strokeStyle = C.lime; c.lineWidth = 6; c.stroke(); }
      if (f.k === 'ring' && e < .4) { c.beginPath(); c.arc(f.x, f.y, f.r * out(e / .4), 0, TAU); c.strokeStyle = `rgba(255,209,46,${1 - e / .4})`; c.lineWidth = 10; c.stroke(); }
      if (f.k === 'pop' || f.k === 'coin') txt(c, '+' + f.n, f.x, f.y - 30 - e * 70, 34, { col: C.lime, k: 1 - e / .7 + .3, lw: 8 });
    }
    // upgrade bubble
    if (selTw && !res) { const T = X.TW[selTw.kind], full = selTw.lv >= 2, cost = full ? 0 : T.cost[selTw.lv + 1], y = selTw.y > 330 ? selTw.y - 150 : selTw.y + 150; K.btn('up', full ? L('max') : L('up') + '  ' + cost, clamp(selTw.x, 200, 1720), y, 330, 84, full ? '#cdd3ee' : g.charge >= cost ? C.lime : '#cdd3ee', () => { if (full) return; if (X.upgrade(g, selTw)) K.sfx.ok(); else { K.sfx.no(); poorT = K.T; } }, { size: 32, r: 30 }); }
    // hud
    CH.box2(c, 0, 0, W, 112, 0, 'rgba(13,10,44,.82)', 0); K.btn('menu', L('menu'), 120, 56, 190, 60, C.white, () => { K.sfx.pop(); go('menu'); }, { size: 26, r: 30 });
    const bad = K.T - poorT < .5; c.save(); c.translate(bad ? Math.sin(K.T * 60) * 8 : 0, 0); CH.box2(c, 250, 30, 78, 50, 10, C.ink, 0); CH.box2(c, 256, 36, 66 * clamp(g.charge / 300), 38, 6, C.lime, 0); CH.box2(c, 250, 30, 78, 50, 10, null, 6); CH.box2(c, 330, 44, 10, 22, 4, C.ink, 0); txt(c, '' + Math.floor(g.charge), 356, 58, 50, { al: 'left', col: bad ? C.red : C.lime, lw: 10 }); c.restore();
    txt(c, L('link'), 560, 58, 30, { al: 'left', col: '#cfd5ee', lw: 8 }); for (let i = 0; i < 10; i++) CH.box2(c, 700 + i * 24, 76 - 8 - i * 4, 16, 16 + i * 4, 4, i < g.lives ? (g.lives <= 3 ? C.red : C.lime) : '#3a3360', 0);
    txt(c, L('wave') + ' ' + Math.min(g.wave + 1, X.WAVES.length) + ' / ' + X.WAVES.length, 1010, 58, 34, { al: 'left', col: C.yellow, lw: 9 });
    if (!g.running && !res) K.btn('next', L('go'), 1440, 56, 330, 76, C.lime, () => { if (X.startWave(g)) K.sfx.whoosh(); }, { size: 32, r: 34, k: 1 + Math.sin(K.T * 5) * .03 });
    K.btn('spd', '×' + speed, 1680, 56, 96, 60, speed > 1 ? C.yellow : C.white, () => { speed = speed === 1 ? 2 : 1; K.sfx.pop(); }, { size: 30, r: 30 });
    // tower shelf
    CH.box2(c, 0, 938, W, 142, 0, 'rgba(13,10,44,.88)', 0);
    KINDS.forEach((kd, i) => { const x = 330 + i * 420, T = X.TW[kd], can = g.charge >= T.cost[0], on = pick === kd, hov = !res && K.hit('card_' + kd, x - 195, 950, 390, 120, () => { if (selPad >= 0) tryBuild(selPad, kd); else { pick = pick === kd ? null : kd; selTw = null; K.sfx.pop(); } });
      c.save(); if (!can) c.globalAlpha = .45; card(c, x - 195, 952, 390, 116, { r: 30, col: on ? C.yellow : hov ? '#fff3c4' : C.white, sh: 0 }); c.save(); rr(c, x - 187, 960, 110, 100, 22); c.fillStyle = '#1b1456'; c.fill(); c.clip(); tower(kd, x - 132, 1016, -1, K.T, { k: .62 }); c.restore();
      txt(c, L('TW')[kd][0], x - 64, 986, 28, { al: 'left', lw: 0, col: C.ink, max: 190 }); txt(c, L('TW')[kd][1], x - 64, 1022, 26, { al: 'left', lw: 0, col: '#5a5670', font: F.txt, max: 190 }); txt(c, '' + T.cost[0], x + 158, 1046, 34, { lw: 0, col: can ? C.violet : C.red }); c.restore(); });
    if (g.mi === 0 && !res) { const h = !g.tw.length ? 'h1' : g.wave === 0 && !g.running ? 'h2' : g.wave === 2 && !g.running && !g.tw.some(t => t.lv) ? 'h3' : ''; if (h) K.plate(L(h), 130, { size: 38, col: C.yellow, k: spr(u - .4, 2.6, .6), max: 1500 }); }
    if (bad) txt(c, L('poor'), 960, 880, 60, { col: C.red, rot: -.03 });
    K.corner(false); if (res) K.result(res, K.T - endT, { next: L('next'), retry: L('retry'), menu: L('menu') });
  }
  function menu() {
    K.music = 'lobby'; K.space(); const u = K.T - t0; jammer(1650, 860, 110, K.T, '#8f8aa8'); CH.cupa(c, 260, 860, { s: .6, t: K.T });
    K.levels({ title: L('title'), sub: L('sub'), n: N, stars: best, cols: 3, onPick: start }, u); K.corner(true);
  }
  K.run({ frame: () => scr === 'menu' ? menu() : play(), down: () => { if (scr === 'play') { pick = null; selPad = -1; selTw = null; } }, esc: () => { if (scr === 'play') go('menu'); } });
  window.GAME = { get s() { return { scr, mi: g && g.mi, charge: g && g.charge, lives: g && g.lives, wave: g && g.wave, running: g && g.running, towers: g ? g.tw.map(t => [t.kind, t.pad, t.lv]) : [], res: res && { win: res.win, stars: res.stars }, best: best.slice(), lang: K.lang, pick, selPad }; },
    hits: K.hitsList, start, ff: sec => { for (let i = 0; i < sec * 60 && !g.won && !g.lost; i++) X.step(g, 1 / 60); }, set warp(v) { K.warp = v; } };
})();
