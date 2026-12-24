// "Signal defence", campaign rules without any drawing, so a robot player can check the balance.
// Towers follow the classic four roles: shooter (antenna), blockers (capybara squad), armour-piercer (laser), splash (Grandpa Beep), plus a solar panel for income.
(function (G) {
  // per tower level 1..3
  const TW = {
    ant: { cost: [70, 110, 160], range: [250, 270, 290], dmg: [9, 16, 27], per: [.7, .62, .55] },
    kap: { cost: [70, 110, 160], range: [170, 185, 200], n: 3, hp: [50, 85, 130], dmg: [4, 7, 11], per: 1, resp: 10 },
    las: { cost: [100, 150, 220], range: [215, 235, 255], dmg: [24, 45, 80], per: [1.5, 1.5, 1.5] },
    bip: { cost: [125, 190, 260], range: [270, 290, 310], dmg: [20, 36, 60], rad: [85, 95, 105], per: [3, 3, 3] },
    sun: { cost: [60, 90, 130], gain: [4, 7, 11], per: 3, ticks: 8 },
  };
  // arm: share of antenna, Beep and capybara damage that is absorbed (the laser ignores it); hit: damage per second to a capybara; life: lives lost if it reaches the base
  const EN = {
    jam: { hp: 34, sp: 62, rw: 6, life: 1, arm: 0, hit: 5, r: 28 }, spark: { hp: 18, sp: 125, rw: 4, life: 1, arm: 0, hit: 3, r: 20 },
    deb: { hp: 90, sp: 42, rw: 12, life: 1, arm: .6, hit: 7, r: 32 }, fly: { hp: 40, sp: 85, rw: 9, life: 1, arm: 0, hit: 0, fly: 1, r: 26 },
    storm: { hp: 260, sp: 36, rw: 30, life: 3, arm: .25, hit: 16, r: 46 }, boss: { hp: 1500, sp: 26, rw: 150, life: 20, arm: .3, hit: 40, r: 74 },
  };
  const GAP = { j: 1.1, s: .55, d: 2, f: .9, t: 4, B: 1 }, KIND = { j: 'jam', s: 'spark', d: 'deb', f: 'fly', t: 'storm', B: 'boss' };
  const AB = { strike: { cd: 35, dmg: 70, rad: 130, delay: .7 }, help: { cd: 22, hp: 60, dmg: 6, ttl: 14 } };
  // A wave is written as groups "<count><kind>[/gap][@delay][^path]"; without ^path the enemies take the entrances in turn.
  const M = [
    { theme: 0, start: 220, hp: 1, tw: ['ant', 'kap'], ab: [], pads: 8, paths: [[[-60, 330], [520, 330], [520, 700], [1100, 700], [1100, 380], [1640, 380]]],
      waves: ['6j', '9j', '8j 5j@7', '12j/.9', '10j 8j@6/.8', '16j/.75 6j@10'] },
    { theme: 0, start: 240, hp: 1.05, tw: ['ant', 'kap', 'bip'], ab: ['help'], pads: 9, paths: [[[-60, 780], [380, 780], [380, 300], [860, 300], [860, 780], [1340, 780], [1340, 420], [1660, 420]]],
      waves: ['8j', '10s', '8j 8s@5', '14s/.45 6j@6', '12j/.9 10s@7', '20s/.4 8j@4', '14j/.8 18s@6/.4'] },
    { theme: 0, start: 260, hp: 1.1, tw: ['ant', 'kap', 'bip', 'las'], ab: ['help', 'strike'], pads: 9, paths: [[[420, -60], [420, 580], [820, 580], [820, 260], [1300, 260], [1300, 800], [1680, 800]]],
      waves: ['10j', '3d', '8j 3d@5', '12s 4d@4', '6d/1.8', '14j/.8 5d@6', '16s/.4 6d@3 8j@10', '10d/1.5 14j@8/.8'] },
    { theme: 1, start: 280, hp: 1.15, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 11, paths: [[[-60, 250], [1500, 250], [1500, 550], [420, 550], [420, 850], [1660, 850]]],
      waves: ['10j 6s@6', '6f', '10j 6f@5', '4d 10s@4', '10f/.8 8j@5', '6d 10f@6', '16j/.7 6d@5 8f@12', '12f/.7 8d@4/1.6 16s@12/.4'] },
    { theme: 1, start: 300, hp: 1.2, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 11, paths: [[[-60, 860], [1620, 860], [1620, 230], [340, 230], [340, 640], [1250, 640], [1250, 440]]],
      waves: ['12j 6s@6', '5d 6f@6', '1t', '12j/.8 2t@6', '8f 6d@4', '3t 12s@5', '16j/.7 8f@6 4d@10', '4t/3.5 8d@8', '20s/.4 6t@6/3.5 10f@16'] },
    { theme: 1, start: 320, hp: 1.25, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 12, paths: [[[-60, 260], [640, 260], [640, 560], [1200, 560], [1200, 330], [1660, 330]], [[-60, 850], [640, 850], [640, 560], [1200, 560], [1200, 330], [1660, 330]]],
      waves: ['8j^0 8j@4^1', '10s^0 4d@3^1', '8f 10j@5', '2t^0 12s@4^1', '6d^1 10j@2^0 6f@10', '3t 12j@6', '16s/.4^0 16s@3/.4^1 6d@10', '5t/3.5 10f@8', '8d^0 8d@2^1 4t@12 14j@14/.7'] },
    { theme: 2, start: 330, hp: 1.3, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 12, paths: [[[480, -60], [480, 400], [1000, 400], [1000, 620], [1660, 620]], [[280, 1140], [280, 800], [1000, 800], [1000, 620], [1660, 620]]],
      waves: ['10j 8s@6', '6d 8f@5', '2t 12j@5', '20s/.4 6d@6', '12f/.7 3t@6', '10d/1.5 12j@6/.8', '4t/3.5 16s@4/.4 8f@12', '18j/.6 8d@6 10f@14', '6t/3.2 10d@10', '10f/.7 24s@4/.35 6t@12/3 10d@16'] },
    { theme: 2, start: 340, hp: 1.35, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 13, paths: [[[-60, 540], [400, 540], [400, 250], [1200, 250], [1200, 540], [1680, 540]], [[-60, 540], [400, 540], [400, 830], [1200, 830], [1200, 540], [1680, 540]]],
      waves: ['12j 8s@6', '6d 6f@4', '3t 10j@6', '10f/.7 8d@5', '24s/.35 4t@6', '12d/1.4 12f@8/.7', '5t/3.2 18j@5/.6', '14f/.6 10d@6 20s@12/.35', '8t/3 12d@10/1.4', '12f/.6 8t@6/3 16d@14/1.3 24s@20/.35'] },
    { theme: 3, start: 420, hp: 1.2, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 13, paths: [[[-60, 250], [700, 250], [700, 540], [1680, 540]], [[-60, 840], [700, 840], [700, 540], [1680, 540]], [[1150, -60], [1150, 540], [1680, 540]]],
      waves: ['12j', '8s^2 6d@4', '8f 3t@5', '12j^2 8d@4 12s@8', '5t/3.2 10f@6', '14d/1.3 16j@6/.7', '6t/3 12f@4/.7^2 20s@10/.35', '16d/1.2 8t@8/3', '14f/.6 14f@6/.6 10t@12/2.8', '20d/1.1 10t@6/2.8 30s@14/.3 12f@20/.6'] },
    { theme: 3, start: 460, hp: 1.25, tw: ['ant', 'kap', 'bip', 'las', 'sun'], ab: ['help', 'strike'], pads: 14, paths: [[[-60, 220], [1000, 220], [1000, 480], [380, 480], [380, 800], [1400, 800], [1400, 520], [1700, 520]], [[1400, -60], [1400, 520], [1700, 520]]],
      waves: ['14j^0 8s@6^0', '8d^0 6f@5^1', '4t^0 12j@5^0', '10f^1 10d@4^0', '6t/3.2^0 24s@5/.35^0', '14f/.6^1 14d@4/1.3^0', '8t/3^0 20j@6/.6^0 8f@12^1', '18d/1.2^0 16f@8/.6^1', '10t/2.8^0 30s@6/.3^0', '14f/.6^1 16d@4/1.2^0 8t@14/3^0', '12t/2.6^0 20f@8/.5^1', '1B^0 16j@4/.7^0 10d@12^0 12f@16^1 6t@24/3^0'] },
  ];
  const hyp = Math.hypot;
  // corners of a path are rounded so the road and the enemies bend the same way
  function round(P, r = 70) {
    const out = [P[0]];
    for (let i = 1; i + 1 < P.length; i++) { const a = P[i - 1], b = P[i], d = P[i + 1], la = hyp(a[0] - b[0], a[1] - b[1]), lb = hyp(d[0] - b[0], d[1] - b[1]), q = Math.min(r, la / 2, lb / 2), s = [b[0] + (a[0] - b[0]) * q / la, b[1] + (a[1] - b[1]) * q / la], e = [b[0] + (d[0] - b[0]) * q / lb, b[1] + (d[1] - b[1]) * q / lb];
      for (let k = 0; k <= 6; k++) { const t = k / 6, u = 1 - t; out.push([u * u * s[0] + 2 * u * t * b[0] + t * t * e[0], u * u * s[1] + 2 * u * t * b[1] + t * t * e[1]]); } }
    out.push(P.at(-1)); return out;
  }
  function geo(mi) { // refined paths with running length, sample points, base and build pads of a mission
    const m = M[mi]; if (m.geo) return m.geo; const paths = m.paths.map(p => { const pts = round(p), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + hyp(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum.at(-1) }; });
    const at = (pi, s) => { const p = paths[pi]; let i = 1; while (i < p.cum.length - 1 && p.cum[i] < s) i++; const a = p.pts[i - 1], b = p.pts[i], d = p.cum[i] - p.cum[i - 1] || 1, k = Math.max(0, Math.min(1, (s - p.cum[i - 1]) / d)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const smp = []; paths.forEach((p, pi) => { for (let s = 0; s <= p.len; s += 20) { const q = at(pi, s); if (!smp.some(o => hyp(o[0] - q[0], o[1] - q[1]) < 12)) smp.push(q); } });
    const base = paths[0].pts.at(-1), ok = (x, y) => x > 120 && x < 1800 && y > 200 && y < 930 && hyp(x - base[0], y - base[1]) > 170 && smp.every(o => hyp(o[0] - x, o[1] - y) > 92);
    const cand = []; for (const q of smp) for (const sg of [-1, 1]) { const x = Math.round(q[0] - q[3] * 108 * sg), y = Math.round(q[1] + q[2] * 108 * sg); if (ok(x, y)) cand.push([x, y]); }
    const cover = cand.map(cn => smp.map((o, i) => hyp(o[0] - cn[0], o[1] - cn[1]) < 250 ? i : -1).filter(i => i >= 0)), seen = smp.map(() => 0), pads = [];
    while (pads.length < m.pads) { let bi = -1, bs = 0; cand.forEach((cn, i) => { if (pads.some(p => hyp(p[0] - cn[0], p[1] - cn[1]) < 170)) return; const sc = cover[i].reduce((a, j) => a + 1 / (1 + 2 * seen[j]), 0); if (sc > bs) { bs = sc; bi = i; } }); if (bi < 0) break; pads.push(cand[bi]); cover[bi].forEach(j => seen[j]++); }
    return m.geo = { paths, at, smp, base, pads };
  }
  function parseWave(str, np) { // -> [{ kind, at, p }]
    const q = []; let turn = 0;
    for (const tok of str.split(' ')) { const mt = /^(\d+)([a-zA-Z])/.exec(tok), n = +mt[1], k = mt[2], gap = +(/\/([\d.]+)/.exec(tok) || [0, GAP[k]])[1], del = +(/@([\d.]+)/.exec(tok) || [0, 0])[1], pm = /\^(\d)/.exec(tok);
      for (let i = 0; i < n; i++) q.push({ kind: KIND[k], at: del + i * gap, p: pm ? +pm[1] : turn++ % np }); }
    return q.sort((a, b) => a.at - b.at);
  }
  function newGame(mi) {
    const m = M[mi], g = geo(mi);
    return { mi, m, geo: g, charge: m.start, lives: 20, wave: 0, waves: m.waves.length, running: false, queue: [], wt: 0, en: [], tw: [], sol: [], shots: [], strikes: [], t: 0, fx: [], won: false, lost: false, kills: 0, cd: { strike: 0, help: 0 }, id: 0 };
  }
  const fx = (g, o) => { o.t = g.t; g.fx.push(o); if (g.fx.length > 90) g.fx.splice(0, g.fx.length - 90); };
  const waveInfo = (g, w = g.wave) => { if (w >= g.waves) return null; const o = {}, ent = {}; parseWave(g.m.waves[w], g.geo.paths.length).forEach(q => { o[q.kind] = (o[q.kind] || 0) + 1; ent[q.p] = 1; }); return { kinds: o, ent: Object.keys(ent).map(Number) }; };
  function startWave(g) {
    if (g.running || g.won || g.lost || g.wave >= g.waves) return false; g.running = true; g.wt = 0; g.queue = parseWave(g.m.waves[g.wave], g.geo.paths.length);
    g.tw.forEach(t => { t.fresh = false; if (t.kind === 'sun') { t.left = TW.sun.ticks; t.cd = TW.sun.per; } }); return true;
  }
  const padFree = (g, pi) => !g.tw.some(t => t.pad === pi);
  function nearPath(g, x, y) { let b = null, bd = 1e9; for (const o of g.geo.smp) { const d = hyp(o[0] - x, o[1] - y); if (d < bd) { bd = d; b = o; } } return [b[0], b[1], bd]; }
  const POST = [[-24, -12], [24, -12], [0, 20]];
  function mkSol(g, t, i, x, y, o) { const s = { id: ++g.id, tw: t, i, x, y, hp: o.hp, max: o.hp, dmg: o.dmg, post: [x, y], tgt: null, cd: 0, dead: false, resp: 0, ttl: o.ttl || 0 }; g.sol.push(s); return s; }
  function posts(g, t) { g.sol.filter(s => s.tw === t).forEach(s => { s.post = [t.rally[0] + POST[s.i][0], t.rally[1] + POST[s.i][1]]; }); }
  function build(g, pi, kind) {
    const T = TW[kind]; if (!g.m.tw.includes(kind) || !padFree(g, pi) || g.charge < T.cost[0] || g.won || g.lost) return null; g.charge -= T.cost[0];
    const p = g.geo.pads[pi], t = { kind, pad: pi, x: p[0], y: p[1], lv: 0, cd: 0, fire: -9, spent: T.cost[0], fresh: !g.running, left: 0 }; g.tw.push(t);
    if (kind === 'kap') { const r = nearPath(g, t.x, t.y); t.rally = [r[0], r[1]]; for (let i = 0; i < T.n; i++) mkSol(g, t, i, t.x, t.y, { hp: T.hp[0], dmg: T.dmg[0] }); posts(g, t); }
    if (kind === 'sun' && g.running) { t.left = Math.max(0, TW.sun.ticks - Math.floor(g.wt / TW.sun.per)); t.cd = TW.sun.per; }
    return t;
  }
  function upgrade(g, t) {
    if (t.lv >= 2) return false; const cst = TW[t.kind].cost[t.lv + 1]; if (g.charge < cst) return false; g.charge -= cst; t.spent += cst; t.lv++;
    if (t.kind === 'kap') g.sol.filter(s => s.tw === t).forEach(s => { s.max = TW.kap.hp[t.lv]; s.dmg = TW.kap.dmg[t.lv]; if (!s.dead) s.hp = s.max; }); return true;
  }
  const refund = t => t.fresh ? t.spent : Math.round(t.spent * .75 / 5) * 5;
  function sell(g, t) { const i = g.tw.indexOf(t); if (i < 0 || g.won || g.lost) return 0; const r = refund(t); g.charge += r; g.tw.splice(i, 1); g.sol.filter(s => s.tw === t).forEach(s => drop(g, s)); g.sol = g.sol.filter(s => s.tw !== t); fx(g, { k: 'coin', x: t.x, y: t.y - 40, n: r }); return r; }
  function setRally(g, t, x, y) { const r = nearPath(g, x, y); if (r[2] > 70 || hyp(r[0] - t.x, r[1] - t.y) > TW.kap.range[t.lv]) return false; t.rally = [r[0], r[1]]; posts(g, t); return true; }
  function cast(g, kind, x, y) {
    if (!g.m.ab.includes(kind) || g.cd[kind] > 0 || g.won || g.lost) return false;
    if (kind === 'strike') g.strikes.push({ x, y, at: g.t + AB.strike.delay, t0: g.t });
    else { const r = nearPath(g, x, y); if (r[2] > 90) return false; for (let i = 0; i < 2; i++) { const s = mkSol(g, null, i, r[0] + (i ? 26 : -26), r[1] - 200, { hp: AB.help.hp, dmg: AB.help.dmg, ttl: AB.help.ttl }); s.post = [r[0] + (i ? 26 : -26), r[1] + (i ? 10 : -10)]; s.y = s.post[1]; s.x = s.post[0]; s.born = g.t; } fx(g, { k: 'help', x: r[0], y: r[1] }); }
    g.cd[kind] = AB[kind].cd; return true;
  }
  const hurt = (g, e, d, magic) => { e.hp -= d * (magic ? 1 : 1 - EN[e.kind].arm); e.hitT = g.t; };
  const drop = (g, s) => { if (s.tgt) { if (s.tgt.blk === s) s.tgt.blk = null; s.tgt = null; } };
  function step(g, dt) {
    if (g.won || g.lost) return; g.t += dt; const P = g.geo.paths;
    if (g.running) {
      g.wt += dt; for (const k in g.cd) g.cd[k] = Math.max(0, g.cd[k] - dt);
      while (g.queue.length && g.queue[0].at <= g.wt) { const q = g.queue.shift(), E = EN[q.kind], hp = E.hp * g.m.hp * (1 + .07 * g.wave), n = ++g.id; g.en.push({ id: n, kind: q.kind, p: q.p, hp, max: hp, s: 0, off: ((n * 37) % 33) - 16, blk: null, acd: 0, born: g.t, x: 0, y: 0, left: P[q.p].len }); }
    }
    for (const e of g.en) { const q = g.geo.at(e.p, e.s); e.x = q[0] - q[3] * e.off; e.y = q[1] + q[2] * e.off; e.left = P[e.p].len - e.s; }
    // capybaras: walk to an enemy near their post, hold it and fight
    for (const s of g.sol) {
      if (s.ttl) { s.ttl -= dt; if (s.ttl <= 0) { drop(g, s); s.gone = true; continue; } }
      if (s.dead) { s.resp -= dt; if (s.resp <= 0 && s.tw) { s.dead = false; s.hp = s.max; s.x = s.tw.x; s.y = s.tw.y; } continue; }
      if (s.tgt && (s.tgt.dead || hyp(s.tgt.x - s.post[0], s.tgt.y - s.post[1]) > 130)) drop(g, s);
      if (!s.tgt) { let b = null, bs = 1e9; for (const e of g.en) { if (EN[e.kind].fly || e.dead) continue; const d = hyp(e.x - s.post[0], e.y - s.post[1]); if (d > 80) continue; const sc = d + (e.blk ? 500 : 0); if (sc < bs) { bs = sc; b = e; } } s.tgt = b; }
      const tx = s.tgt ? s.tgt.x + (s.x < s.tgt.x ? -24 : 24) : s.post[0], ty = s.tgt ? s.tgt.y + (s.i - 1) * 8 : s.post[1], d = hyp(tx - s.x, ty - s.y), mv = Math.min(d, 125 * dt); if (d > 1) { s.x += (tx - s.x) / d * mv; s.y += (ty - s.y) / d * mv; s.walk = true; } else s.walk = false;
      if (s.tgt && hyp(s.tgt.x - s.x, s.tgt.y - s.y) < 40) { if (!s.tgt.blk) s.tgt.blk = s; s.cd -= dt; if (s.cd <= 0) { s.cd = TW.kap.per; hurt(g, s.tgt, s.dmg); s.hitT = g.t; } }
      else if (!s.tgt && d < 3) s.hp = Math.min(s.max, s.hp + 6 * dt);
    }
    for (const e of g.en) if (e.blk) { if (e.blk.dead || e.blk.gone) { e.blk = null; continue; } e.acd -= dt; if (e.acd <= 0) { e.acd = 1; const s = e.blk; s.hp -= EN[e.kind].hit; if (s.hp <= 0) { s.dead = true; s.resp = TW.kap.resp; drop(g, s); e.blk = null; fx(g, { k: 'puff', x: s.x, y: s.y }); if (!s.tw) s.gone = true; } } }
    g.sol = g.sol.filter(s => !s.gone);
    for (const t of g.tw) {
      const T = TW[t.kind];
      if (t.kind === 'sun') { if (g.running && t.left > 0) { t.cd -= dt; if (t.cd <= 0) { t.cd += T.per; t.left--; g.charge += T.gain[t.lv]; t.fire = g.t; fx(g, { k: 'coin', x: t.x, y: t.y - 60, n: T.gain[t.lv] }); } } continue; }
      if (t.kind === 'kap') continue; t.cd -= dt; if (t.cd > 0) continue; t.cd = 0;
      let b = null, bs = 1e9; for (const e of g.en) { if (e.dead || (t.kind === 'bip' && EN[e.kind].fly) || hyp(e.x - t.x, e.y - t.y) > T.range[t.lv]) continue; const sc = e.left - (t.kind === 'las' && EN[e.kind].arm ? 1e5 : 0); if (sc < bs) { bs = sc; b = e; } }
      if (!b) continue; t.cd = T.per[t.lv]; t.fire = g.t; t.aim = [b.x, b.y];
      if (t.kind === 'bip') g.shots.push({ x0: t.x, y0: t.y - 60, x: b.x, y: b.y, t0: g.t, at: g.t + .55, dmg: T.dmg[t.lv], rad: T.rad[t.lv] });
      else { hurt(g, b, T.dmg[t.lv], t.kind === 'las'); fx(g, { k: t.kind === 'las' ? 'laser' : 'beam', x: t.x, y: t.y - 60, x2: b.x, y2: b.y - (EN[b.kind].fly ? 46 : 0) }); }
    }
    for (const s of g.shots) if (g.t >= s.at) { s.done = true; for (const e of g.en) if (!EN[e.kind].fly && hyp(e.x - s.x, e.y - s.y) <= s.rad + EN[e.kind].r * .4) hurt(g, e, s.dmg); fx(g, { k: 'ring', x: s.x, y: s.y, r: s.rad }); }
    g.shots = g.shots.filter(s => !s.done);
    for (const s of g.strikes) if (g.t >= s.at) { s.done = true; for (const e of g.en) if (hyp(e.x - s.x, e.y - s.y) <= AB.strike.rad + EN[e.kind].r * .4) hurt(g, e, AB.strike.dmg * g.m.hp, true); fx(g, { k: 'boom', x: s.x, y: s.y, r: AB.strike.rad }); }
    g.strikes = g.strikes.filter(s => !s.done);
    for (const e of g.en) {
      const E = EN[e.kind];
      if (e.hp <= 0) { g.charge += E.rw; g.kills++; e.dead = true; fx(g, { k: 'pop', x: e.x, y: e.y, n: E.rw }); continue; }
      if (!e.blk) e.s += E.sp * dt; if (e.s >= P[e.p].len) { g.lives -= E.life; e.dead = true; fx(g, { k: 'hurt', x: e.x, y: e.y }); }
    }
    for (const e of g.en) if (e.dead && e.blk) e.blk = null; g.en = g.en.filter(e => !e.dead);
    if (g.lives <= 0) { g.lives = 0; g.lost = true; return; }
    if (g.running && !g.queue.length && !g.en.length) { g.running = false; g.wave++; g.bonus = 15 + 3 * g.wave; g.charge += g.bonus; g.sol.forEach(s => { if (s.tw) { s.dead = false; s.hp = s.max; } }); if (g.wave >= g.waves) g.won = true; }
  }
  const stars = g => !g.won ? 0 : g.lives >= 18 ? 3 : g.lives >= 10 ? 2 : 1;
  G.TDCORE = { TW, EN, AB, M, geo, newGame, waveInfo, startWave, build, upgrade, sell, refund, setRally, cast, step, padFree, nearPath, stars };
})(typeof window !== 'undefined' ? window : globalThis);
