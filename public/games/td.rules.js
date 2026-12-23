// "Signal defence": the rules of the tower defence, without drawing, so the balance can be checked by a robot player.
(function (G) {
  // cost, damage and so on are per tower level 1..3
  const TW = {
    ant: { cost: [50, 45, 75], range: 255, dmg: [12, 20, 32], per: .6 },      // antenna: shoots the front enemy
    bip: { cost: [80, 60, 95], range: 195, dmg: [15, 23, 34], per: 1.3 },     // Grandpa Beep: a pulse that hits everyone near
    kap: { cost: [60, 50, 70], range: 215, slow: [.55, .45, .36] },           // Captain Capybara: "keep calm", enemies crawl
    sun: { cost: [60, 50, 80], gain: [10, 16, 24], per: 3 },                  // solar panel: makes charge
  };
  const EN = { jam: { hp: 40, sp: 80, rw: 8, dmg: 1, r: 30 }, deb: { hp: 20, sp: 150, rw: 5, dmg: 1, r: 22 }, storm: { hp: 170, sp: 50, rw: 20, dmg: 2, r: 46 }, boss: { hp: 750, sp: 38, rw: 80, dmg: 5, r: 70 } };
  // a wave is a list of groups: [kind, how many, seconds between, seconds before the group starts]
  const WAVES = [
    [['jam', 6, 1.5, 0]], [['jam', 9, 1.1, 0]], [['deb', 10, .7, 0]], [['jam', 8, 1.2, 0], ['deb', 8, .8, 4]],
    [['storm', 3, 3.5, 0], ['jam', 6, 1.2, 3]], [['deb', 16, .5, 0], ['jam', 6, 1, 6]], [['storm', 5, 2.6, 0], ['jam', 10, .9, 2]], [['boss', 1, 0, 0], ['jam', 10, 1, 2], ['deb', 12, .6, 10]],
  ];
  const MAPS = [
    { start: 150, hard: .85, path: [[-60, 270], [420, 270], [420, 650], [900, 650], [900, 310], [1400, 310], [1400, 730], [1700, 730]],
      pads: [[240, 450], [600, 460], [250, 800], [660, 840], [740, 320], [1080, 500], [1150, 800], [1230, 500], [1570, 540], [1150, 160]] },
    { start: 140, hard: 1.35, path: [[-60, 770], [360, 770], [360, 340], [820, 340], [820, 770], [1280, 770], [1280, 340], [1700, 340]],
      pads: [[180, 580], [540, 540], [590, 180], [180, 220], [1000, 560], [640, 800], [1050, 180], [1460, 560], [1100, 880], [1500, 160]] },
    { start: 150, hard: 1.75, path: [[-60, 530], [500, 530], [500, 260], [1000, 260], [1000, 770], [1500, 770], [1500, 530], [1700, 530]],
      pads: [[300, 350], [300, 720], [680, 440], [750, 160], [820, 620], [1180, 430], [1180, 180], [1260, 600], [1320, 880], [1680, 340]] },
  ];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function newGame(mi) {
    const m = MAPS[mi], seg = []; let len = 0; for (let i = 0; i + 1 < m.path.length; i++) { const d = dist(m.path[i], m.path[i + 1]); seg.push([len, d]); len += d; }
    return { mi, m, seg, len, charge: m.start, lives: 10, wave: 0, running: false, queue: [], wt: 0, en: [], tw: [], t: 0, fx: [], won: false, lost: false, kills: 0 };
  }
  function posAt(g, s) { const P = g.m.path; for (let i = 0; i < g.seg.length; i++) { const [a, d] = g.seg[i]; if (s <= a + d || i === g.seg.length - 1) { const k = Math.max(0, Math.min(1, (s - a) / d)); return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; } } }
  function startWave(g) {
    if (g.running || g.won || g.lost || g.wave >= WAVES.length) return false; g.running = true; g.wt = 0; g.queue = [];
    for (const [kind, n, gap, delay] of WAVES[g.wave]) for (let i = 0; i < n; i++) g.queue.push({ kind, at: delay + i * gap }); g.queue.sort((a, b) => a.at - b.at); return true;
  }
  const padFree = (g, pi) => !g.tw.some(t => t.pad === pi);
  function build(g, pi, kind) { const c = TW[kind].cost[0]; if (!padFree(g, pi) || g.charge < c || g.won || g.lost) return false; g.charge -= c; g.tw.push({ kind, pad: pi, x: g.m.pads[pi][0], y: g.m.pads[pi][1], lv: 0, cd: kind === 'sun' ? TW.sun.per : 0, fire: -9 }); return true; }
  function upgrade(g, t) { if (t.lv >= 2) return false; const c = TW[t.kind].cost[t.lv + 1]; if (g.charge < c) return false; g.charge -= c; t.lv++; return true; }
  function step(g, dt) {
    if (g.won || g.lost) return; g.t += dt;
    if (g.running) { g.wt += dt; while (g.queue.length && g.queue[0].at <= g.wt) { const q = g.queue.shift(), e = EN[q.kind], hp = e.hp * (1 + .16 * g.wave) * g.m.hard; g.en.push({ kind: q.kind, hp, max: hp, s: 0, slow: 1, born: g.t }); } }
    for (const e of g.en) { const p = posAt(g, e.s); e.x = p[0]; e.y = p[1]; e.slow = 1; }
    for (const t of g.tw) {
      const T = TW[t.kind];
      if (t.kind === 'sun') { t.cd -= dt; if (t.cd <= 0) { t.cd += T.per; g.charge += T.gain[t.lv]; t.fire = g.t; g.fx.push({ k: 'coin', x: t.x, y: t.y - 60, t: g.t, n: T.gain[t.lv] }); } continue; }
      const near = g.en.filter(e => Math.hypot(e.x - t.x, e.y - t.y) <= T.range);
      if (t.kind === 'kap') { near.forEach(e => { e.slow = Math.min(e.slow, T.slow[t.lv]); }); t.on = near.length > 0; continue; }
      t.cd -= dt; if (t.cd > 0 || !near.length) { if (t.cd < 0) t.cd = 0; continue; } t.cd = T.per; t.fire = g.t;
      if (t.kind === 'ant') { const e = near.reduce((a, b) => b.s > a.s ? b : a); e.hp -= T.dmg[t.lv]; g.fx.push({ k: 'beam', x: t.x, y: t.y - 50, x2: e.x, y2: e.y, t: g.t }); }
      else { near.forEach(e => { e.hp -= T.dmg[t.lv]; }); g.fx.push({ k: 'ring', x: t.x, y: t.y, r: T.range, t: g.t }); }
    }
    for (const e of g.en) { if (e.hp <= 0) { g.charge += EN[e.kind].rw; g.kills++; g.fx.push({ k: 'pop', x: e.x, y: e.y, t: g.t, n: EN[e.kind].rw }); e.dead = true; continue; } e.s += EN[e.kind].sp * e.slow * dt; if (e.s >= g.len) { g.lives -= EN[e.kind].dmg; e.dead = true; g.fx.push({ k: 'hurt', x: e.x, y: e.y, t: g.t }); } }
    g.en = g.en.filter(e => !e.dead); if (g.fx.length > 60) g.fx.splice(0, g.fx.length - 60);
    if (g.lives <= 0) { g.lives = 0; g.lost = true; return; }
    if (g.running && !g.queue.length && !g.en.length) { g.running = false; g.wave++; g.charge += 25; if (g.wave >= WAVES.length) g.won = true; }
  }
  const stars = g => !g.won ? 0 : g.lives >= 8 ? 3 : g.lives >= 4 ? 2 : 1;
  G.TDCORE = { TW, EN, WAVES, MAPS, newGame, posAt, startWave, build, upgrade, step, padFree, stars };
})(typeof window !== 'undefined' ? window : globalThis);
