// "Signal defence": campaign map of the Moon, briefing, and the battle screen with its ring menus.
(function () {
  const A = window.ART, CH = window.CH, K = window.KIT, X = window.TDCORE, D = window.TDART, { C, PI, TAU, clamp, lerp, spr, rnd, F, rr, card, txt } = A, { c, W, H } = K, N = X.M.length, hyp = Math.hypot;
  const S = {
    ru: { title: 'ЗАЩИТА СИГНАЛА', sub: 'Кампания на Луне: не дай Глушилам добраться до антенны ЦУПа', pick: 'Выбери миссию на карте', mis: 'МИССИЯ ', fight: 'В БОЙ!', isNew: 'НОВОЕ', foes: 'ВРАГИ', wave: 'ВОЛНА', going: 'ИДЁТ ВОЛНА', left: 'осталось врагов: ', next: 'ДАЛЬШЕ', retry: 'ЕЩЁ РАЗ', menu: 'НА КАРТУ', map: 'МЕНЮ', paused: 'ПАУЗА', resume: 'ПРОДОЛЖИТЬ',
      win: 'СИГНАЛ ЗАЩИЩЁН!', lose: 'СВЯЗЬ ПОТЕРЯНА', winL: n => 'Антенна цела. Осталось жизней: ' + n + ' из 20', loseL: 'Глушилы прорвались. Попробуй другие башни или поставь их у поворотов', all: 'Вся Луна на связи! ',
      poor: 'Не хватает заряда', done: n => 'Волна отбита! +' + n + ' заряда', aim: 'Покажи, куда ударит Кубик', aimH: 'Покажи место на дороге для подмоги', aimR: 'Покажи место на дороге рядом с отрядом', far: 'Слишком далеко от дороги', up: 'УЛУЧШИТЬ', sell: 'ПРОДАТЬ', rally: 'ПОСТ', max: 'МАКС.', lvl: 'ур. ',
      dmg: 'урон ', rng: 'радиус ', hp: 'здоровье ', gain: 'заряд за волну +', strike: 'УДАР', help: 'ПОДМОГА',
      R: ['МОРЕ СПОКОЙСТВИЯ', 'КРАТЕР ТИХО', 'ЮЖНЫЙ ПОЛЮС', 'ТЁМНЫЕ КРАТЕРЫ'],
      TN: { ant: 'АНТЕННА', kap: 'ОТРЯД КАПИБАР', las: 'ЛАЗЕР', bip: 'ДЕД БИП', sun: 'ПАНЕЛЬ' },
      TD: { ant: 'Быстро стреляет по одному врагу. Достаёт и кометы', kap: 'Три капибары выходят на дорогу и задерживают врагов', las: 'Бьёт редко, но сильно. Пробивает броню', bip: 'Бьёт сразу по всем в круге. Кометы не достаёт', sun: 'Даёт заряд, пока идёт волна' },
      EN: { jam: 'Глушила', spark: 'Искра', deb: 'Обломок', fly: 'Комета', storm: 'Буря', boss: 'Главный Глушила' },
      MN: ['ПЕРВАЯ ВЫШКА', 'РОЙ ИСКР', 'БРОНЯ', 'КОМЕТЫ', 'БУРЯ', 'ДВА ВХОДА', 'ЛЕДЯНОЙ КРАТЕР', 'РАЗВИЛКА', 'ТРИ ДОРОГИ', 'ГЛАВНЫЙ ГЛУШИЛА'],
      MB: ['Глушилы идут к антенне ЦУПа. Поставь антенны и отряд капибар у дороги.', 'Искры бегут быстро и толпой. Одной антенной всех не успеть.', 'Обломки закованы в броню. Антенны их почти не берут.', 'Кометы летят над дорогой. Капибары и Дед Бип до них не достают.', 'Бури большие и крепкие. Задержи их капибарами и бей самым сильным.', 'Враги идут с двух сторон и сходятся у перекрёстка.', 'Две дороги встречаются перед самой антенной. Времени мало.', 'Дорога делится на две ветки. Защищать придётся обе.', 'Три дороги, и все короткие. Ставь башни там, где они сходятся.', 'Последний бой. В конце идёт Главный Глушила, а кометы летят короткой дорогой сверху.'],
      MT: ['Антенна стреляет. Капибары встают на дороге и держат врагов.', 'Дед Бип бьёт по площади. Подмога: два кадета на дороге на 14 секунд.', 'Лазер пробивает броню. Удар с орбиты: Кубик падает туда, куда покажешь.', 'Солнечная панель даёт заряд, пока идёт волна.', 'Башню можно продать и поставить другую.', '', '', '', '', ''],
      tut: ['', 'Нажми на площадку у дороги', 'Выбери АНТЕННУ: она стреляет по врагам', 'Теперь на другой площадке поставь ОТРЯД КАПИБАР: он задержит Глушил', 'Готов? Жми ВОЛНА. Сама она не начнётся', 'Заряд дают за каждого врага. Нажми на башню, чтобы улучшить её или продать'] },
    en: { title: 'SIGNAL DEFENCE', sub: 'Moon campaign: keep the Jammers away from the ground station antenna', pick: 'Pick a mission on the map', mis: 'MISSION ', fight: 'FIGHT!', isNew: 'NEW', foes: 'ENEMIES', wave: 'WAVE', going: 'WAVE', left: 'enemies left: ', next: 'NEXT', retry: 'AGAIN', menu: 'TO THE MAP', map: 'MENU', paused: 'PAUSED', resume: 'RESUME',
      win: 'SIGNAL SAFE!', lose: 'LINK LOST', winL: n => 'The antenna stands. Lives left: ' + n + ' of 20', loseL: 'The Jammers got through. Try other towers or put them at the bends', all: 'The whole Moon is on air! ',
      poor: 'Not enough charge', done: n => 'Wave beaten! +' + n + ' charge', aim: 'Show where Kubik should strike', aimH: 'Show a spot on the road for the helpers', aimR: 'Show a spot on the road near the squad', far: 'Too far from the road', up: 'UPGRADE', sell: 'SELL', rally: 'POST', max: 'MAX', lvl: 'lv ',
      dmg: 'damage ', rng: 'range ', hp: 'health ', gain: 'charge per wave +', strike: 'STRIKE', help: 'HELP',
      R: ['SEA OF TRANQUILLITY', 'TYCHO CRATER', 'SOUTH POLE', 'DARK CRATERS'],
      TN: { ant: 'ANTENNA', kap: 'CAPYBARA SQUAD', las: 'LASER', bip: 'GRANDPA BEEP', sun: 'SOLAR PANEL' },
      TD: { ant: 'Shoots one enemy fast. Reaches comets too', kap: 'Three capybaras step onto the road and hold the enemies', las: 'Slow but strong. Goes through armour', bip: 'Hits everyone in a circle. Cannot reach comets', sun: 'Gives charge while a wave is on' },
      EN: { jam: 'Jammer', spark: 'Spark', deb: 'Debris', fly: 'Comet', storm: 'Storm', boss: 'Chief Jammer' },
      MN: ['FIRST TOWER', 'SPARK SWARM', 'ARMOUR', 'COMETS', 'STORM', 'TWO GATES', 'ICE CRATER', 'THE FORK', 'THREE ROADS', 'CHIEF JAMMER'],
      MB: ['Jammers are marching to the ground station antenna. Put antennas and a capybara squad by the road.', 'Sparks run fast and in a crowd. One antenna cannot catch them all.', 'Debris wears armour. Antennas barely scratch it.', 'Comets fly above the road. Capybaras and Grandpa Beep cannot reach them.', 'Storms are big and tough. Hold them with capybaras and hit with your strongest.', 'Enemies come from two sides and meet at the crossing.', 'Two roads meet right before the antenna. There is little time.', 'The road splits into two branches. You must guard both.', 'Three roads, all short. Build where they meet.', 'The last fight. The Chief Jammer comes at the end, and comets take the short road from the top.'],
      MT: ['The antenna shoots. Capybaras stand on the road and hold enemies.', 'Grandpa Beep hits an area. Help: two cadets on the road for 14 seconds.', 'The laser goes through armour. Orbital strike: Kubik lands where you point.', 'A solar panel gives charge while a wave is on.', 'You can sell a tower and build another.', '', '', '', '', ''],
      tut: ['', 'Tap a pad by the road', 'Pick the ANTENNA: it shoots enemies', 'Now put a CAPYBARA SQUAD on another pad: it will hold the Jammers', 'Ready? Press WAVE. It will not start by itself', 'You get charge for every enemy. Tap a tower to upgrade or sell it'] },
  }, L = k => S[K.lang][k];
  const NODE = [[500, 380], [640, 320], [790, 360], [940, 470], [1020, 620], [910, 730], [740, 690], [590, 770], [700, 900], [870, 960]], RL = [[610, 250, -.1], [1090, 800, .12], [520, 660, -.05], [800, 1030, 0]];
  let best = K.load('td2', []); best = Array.from({ length: N }, (_, i) => best[i] || 0);
  let scr = 'map', t0 = 0, pickM = -1, pickT = 0, g = null, bg = null, sel = null, mode = null, speed = 1, paused = false, acc = 0, res = null, endT = 0, hurtT = -9, msg = '', msgT = -9, hov = null;
  const go = s => { scr = s; t0 = K.T; }, say = s => { msg = s; msgT = K.T; }, open = () => K.cheat ? N : Math.min(N, best.filter(s => s > 0).length + 1);
  function start(mi) { g = X.newGame(mi); bg = D.ground(mi); sel = null; mode = null; speed = 1; paused = false; acc = 0; res = null; msg = ''; go('play'); }
  const kindsOf = mi => { const o = []; X.M[mi].waves.forEach((w, i) => Object.keys(X.waveInfo({ m: X.M[mi], geo: X.geo(mi), waves: 99 }, i).kinds).forEach(k => { if (!o.includes(k)) o.push(k); })); return o; };
  function sim() {
    if (res || paused) return; acc += K.DT * speed * K.warp; let n = Math.floor(acc * 60); acc -= n / 60; const l0 = g.lives, w0 = g.wave;
    while (n-- > 0) X.step(g, 1 / 60);
    const heard = {}; for (const f of g.fx) if (!f.at) { f.at = K.T; if (heard[f.k]) continue; heard[f.k] = 1; ({ pop: K.sfx.coin, beam: K.sfx.zap, laser: () => K.tone(1800, .18, { to: 300, type: 'sawtooth', g: .05 }), ring: K.sfx.thud, boom: K.sfx.boom, help: K.sfx.whoosh, puff: K.sfx.pop }[f.k] || (() => {}))(); }
    if (g.lives < l0) { hurtT = K.T; K.sfx.no(); } if (g.wave > w0 && !g.won) { say(L('done')(g.bonus)); K.sfx.ok(); }
    if (g.won || g.lost) { const st = X.stars(g), mi = g.mi; if (g.won) { best[mi] = Math.max(best[mi], st); K.save('td2', best); K.sfx.win(); }
      res = { win: g.won, stars: st, title: L(g.won ? 'win' : 'lose'), line: g.won ? (mi === N - 1 ? L('all') : '') + L('winL')(g.lives) : L('loseL'), next: g.won && mi < N - 1 ? () => { pickM = mi + 1; pickT = K.T; go('map'); } : null, retry: () => start(mi), menu: () => { pickM = -1; go('map'); } }; endT = K.T; sel = null; mode = null; }
  }
  function bolt(x, y, s) { c.beginPath(); [[.25, -1], [-.5, .12], [-.02, .12], [-.25, 1], [.5, -.12], [.02, -.12]].forEach((p, i) => i ? c.lineTo(x + p[0] * s, y + p[1] * s) : c.moveTo(x + p[0] * s, y + p[1] * s)); c.closePath(); c.fillStyle = C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = s * .22; c.lineJoin = 'round'; c.stroke(); }
  function heart(x, y, s) { c.beginPath(); c.moveTo(x, y + s * .8); c.bezierCurveTo(x - s * 1.5, y - s * .2, x - s * .7, y - s * 1.2, x, y - s * .4); c.bezierCurveTo(x + s * .7, y - s * 1.2, x + s * 1.5, y - s * .2, x, y + s * .8); c.fillStyle = C.red; c.fill(); c.strokeStyle = C.ink; c.lineWidth = s * .28; c.lineJoin = 'round'; c.stroke(); }
  const price = (n, x, y, ok) => { card(c, x - 46, y - 18, 92, 36, { r: 18, col: ok ? C.white : '#ffb3bd', sh: 0, lw: 5 }); bolt(x - 26, y, 13); txt(c, '' + n, x + 10, y + 2, 24, { lw: 0, col: C.ink, font: F.txt }); };
  const stat = t => { const T = X.TW[t.kind], l = t.lv; return t.kind === 'sun' ? L('gain') + T.gain[l] * T.ticks : t.kind === 'kap' ? L('hp') + T.hp[l] + ' · ' + L('dmg') + T.dmg[l] : L('dmg') + T.dmg[l] + ' · ' + L('rng') + T.range[l]; };

  // ---------- campaign map ----------
  function flag(x, y, col, k, n) { c.save(); c.translate(x, y); c.scale(k, k); CH.el(c, 0, 8, 26, 10, 'rgba(10,8,40,.45)', 0); c.beginPath(); c.moveTo(0, 8); c.lineTo(0, -74); c.strokeStyle = C.ink; c.lineWidth = 9; c.lineCap = 'round'; c.stroke(); c.beginPath(); c.moveTo(0, -76); c.lineTo(58, -58); c.lineTo(0, -38); c.closePath(); c.fillStyle = col; c.fill(); CH.ink(c, 7); txt(c, '' + n, 19, -57, 24, { lw: 0, col: C.ink }); c.restore(); }
  function map() {
    K.music = 'lobby'; K.space('#0a0822', '#1d1450'); const u = K.T - t0, op = open(); D.moon(760, 640, 480); D.earth(150, 930, 110);
    L('R').forEach((s, i) => txt(c, s, RL[i][0], RL[i][1], 24, { lw: 6, ink: 'rgba(255,255,255,.55)', col: '#2c2f55', rot: RL[i][2] }));
    c.lineCap = 'round'; for (let i = 0; i + 1 < N; i++) { c.beginPath(); c.moveTo(NODE[i][0], NODE[i][1]); c.lineTo(NODE[i + 1][0], NODE[i + 1][1]); c.strokeStyle = C.ink; c.lineWidth = 14; c.setLineDash([2, 26]); c.stroke(); c.strokeStyle = best[i] ? C.yellow : '#7a7f9f'; c.lineWidth = 8; c.stroke(); c.setLineDash([]); }
    NODE.forEach((p, i) => { const can = i < op, k = spr(u - .1 - i * .05, 2.6, .55) * (i === pickM ? 1.2 : 1) * (can && !best[i] ? 1 + .06 * Math.sin(K.T * 5) : 1); if (k <= 0) return;
      K.hit('m' + i, p[0] - 50, p[1] - 90, 110, 130, () => { if (can) { pickM = i; pickT = K.T; K.sfx.pop(); } else K.sfx.no(); });
      flag(p[0], p[1], !can ? '#8f8aa8' : best[i] ? C.lime : C.yellow, k * 1.2, i + 1); if (best[i]) for (let j = 0; j < 3; j++) K.star(p[0] - 22 + j * 22, p[1] + 30, 10, best[i] > j); });
    txt(c, L('title'), 60, 84, 70, { al: 'left', col: C.yellow, k: spr(u, 2.4, .5), max: 900 }); K.wrap(L('sub'), F.txt(30), 620).forEach((l, i) => txt(c, l, 64, 150 + i * 36, 30, { al: 'left', font: F.txt, col: '#cfd5ee', lw: 8 }));
    card(c, 1190, 28, 190, 58, { r: 29, sh: 0, lw: 6 }); txt(c, '★ ' + best.reduce((a, b) => a + b, 0) + ' / ' + N * 3, 1285, 59, 28, { lw: 0, col: C.ink, font: F.txt });
    if (pickM < 0) { K.plate(L('pick'), 480, { x: 1590, size: 40, max: 460, k: spr(u - .6, 2.4, .6) }); CH.cupa(c, 1590, 800, { s: .5, t: K.T }); }
    else { const mi = pickM, m = X.M[mi], k = spr(K.T - pickT, 3, .6), x0 = 1300, w = 580; c.save(); c.translate(x0 + w / 2, 540); c.scale(k, k); c.translate(-(x0 + w / 2), -540); card(c, x0, 170, w, 730, { r: 44 });
      txt(c, L('mis') + (mi + 1) + ' · ' + L('R')[m.theme], x0 + w / 2, 214, 22, { lw: 0, col: C.violet, max: w - 60 }); txt(c, L('MN')[mi], x0 + w / 2, 268, 46, { lw: 0, col: C.ink, max: w - 60 }); for (let j = 0; j < 3; j++) K.star(x0 + w / 2 - 60 + j * 60, 326, 22, best[mi] > j);
      let y = 384; K.wrap(L('MB')[mi], F.txt(30), w - 70).forEach(l => { txt(c, l, x0 + 36, y, 30, { al: 'left', lw: 0, col: C.ink, font: F.txt }); y += 37; });
      if (L('MT')[mi]) { const TL = K.wrap(L('MT')[mi], F.txt(27), w - 110); y += 10; card(c, x0 + 28, y, w - 56, TL.length * 33 + 62, { r: 24, col: '#fff3bd', sh: 0, lw: 5 }); txt(c, L('isNew'), x0 + 56, y + 28, 22, { al: 'left', lw: 0, col: C.orange }); TL.forEach((l, i) => txt(c, l, x0 + 56, y + 62 + i * 33, 27, { al: 'left', lw: 0, col: C.ink, font: F.txt })); y += TL.length * 33 + 80; }
      txt(c, L('foes'), x0 + 36, 690, 22, { al: 'left', lw: 0, col: C.violet }); kindsOf(mi).forEach((kd, i) => { const x = x0 + 76 + i * 92; CH.el(c, x, 746, 40, 40, '#1b1456', 6); D.foe(kd, x, 746 + (kd === 'boss' ? 6 : 0), K.T + i, Math.min(1, 28 / X.EN[kd].r)); });
      c.restore(); K.btn('next', L('fight'), x0 + w / 2, 840, 420, 96, C.lime, () => { K.sfx.pop(); start(mi); }, { size: 46, k }); }
    K.corner(true);
  }

  // ---------- battle ----------
  function pickPad(i) { K.sfx.pop(); sel = sel && sel.pad === i ? null : { pad: i }; mode = null; }
  function pickTw(t) { K.sfx.pop(); sel = sel && sel.t === t ? null : { t }; mode = null; }
  function tryBuild(i, kind) { if (X.build(g, i, kind)) { K.sfx.thud(); sel = null; } else { K.sfx.no(); say(L('poor')); } }
  function enemy(e) {
    const E = X.EN[e.kind], bob = Math.sin(K.T * 6 + e.id) * 3, fy = E.fly ? -46 : 0, hk = g.t - (e.hitT || -9) < .1 ? 1.08 : 1; if (E.fly) CH.el(c, e.x, e.y + 20, E.r * .8, E.r * .26, 'rgba(10,8,30,.35)', 0);
    D.foe(e.kind, e.x, e.y + bob + fy, K.T + e.id, hk); if (e.hp < e.max) { const w = E.r * 1.8; D.bar(e.x, e.y - E.r - 22 + fy - (e.kind === 'boss' ? 40 : 0), w, e.hp / e.max, E.arm ? C.sky : C.lime); }
  }
  function ring(cx, cy, items) { // round buttons around a pad or a tower
    const n = items.length, k = spr(K.T - (sel.at || (sel.at = K.T)), 4, .5); items.forEach((it, i) => { const a = it.a ?? (-PI / 2 + i * TAU / n), x = clamp(cx + Math.cos(a) * 132 * k, 80, W - 80), y = clamp(cy + Math.sin(a) * 132 * k, 190, 900);
      const hv = K.hit(it.id, x - 58, y - 58, 116, 130, it.fn); if (hv) hov = it; c.save(); c.translate(x, y); c.scale(k * (hv ? 1.1 : 1), k * (hv ? 1.1 : 1)); if (it.off) c.globalAlpha = .55; CH.el(c, 4, 6, 56, 56, C.ink, 0); CH.el(c, 0, 0, 56, 56, it.col || C.white, 7); it.draw(); c.globalAlpha = 1; if (it.cost != null) price(it.cost, 0, 62, !it.off); else if (it.lab) { card(c, -52, 44, 104, 36, { r: 18, sh: 0, lw: 5 }); txt(c, it.lab, 0, 64, 20, { lw: 0, col: C.ink, max: 92 }); } c.restore(); });
  }
  function hud() {
    card(c, 34, 26, 170, 60, { r: 30, sh: 0, lw: 6, col: K.T - hurtT < .4 ? '#ffb3bd' : C.white }); heart(74, 56, 17); txt(c, '' + g.lives, 140, 58, 34, { lw: 0, col: C.ink, font: F.txt });
    card(c, 220, 26, 190, 60, { r: 30, sh: 0, lw: 6 }); bolt(258, 56, 20); txt(c, '' + g.charge, 334, 58, 34, { lw: 0, col: C.ink, font: F.txt });
    card(c, 426, 26, 250, 60, { r: 30, sh: 0, lw: 6, col: '#e3e6f5' }); txt(c, L('wave') + ' ' + Math.min(g.wave + 1, g.waves) + '/' + g.waves, 551, 58, 26, { lw: 0, col: C.ink, max: 220 });
    K.btn('map', L('map'), 1480, 56, 150, 56, C.white, () => { K.sfx.pop(); paused = true; }, { size: 22, r: 28 }); K.btn('pause', paused ? '▶' : 'II', 1610, 56, 64, 56, C.white, () => { paused = !paused; }, { size: 24, r: 28 });
    K.btn('spd', '×' + speed, 1694, 56, 76, 56, speed > 1 ? C.yellow : C.white, () => { speed = speed % 3 + 1; K.sfx.pop(); }, { size: 26, r: 28 }); K.corner(false);
    // abilities
    g.m.ab.forEach((ab, i) => { const x = 110 + i * 150, y = 978, cd = g.cd[ab], on = mode === ab, hv = K.hit('ab_' + ab, x - 62, y - 62, 124, 124, () => { if (cd > 0) { K.sfx.no(); return; } mode = on ? null : ab; sel = null; K.sfx.pop(); });
      CH.el(c, x + 4, y + 6, 60, 60, C.ink, 0); CH.el(c, x, y, 60, 60, on ? C.yellow : cd > 0 ? '#8f8aa8' : hv ? '#fff6c9' : C.white, 8); c.save(); c.beginPath(); c.arc(x, y, 54, 0, TAU); c.clip(); if (ab === 'strike') CH.kubik(c, x, y + 4, 100, { t: K.T, face: 'wow', yaw: .4, roll: .5 }); else CH.kapi(c, x, y + 6, { s: .2, t: K.T, mand: 0 });
      if (cd > 0) { c.fillStyle = 'rgba(23,19,43,.62)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 60, -PI / 2, -PI / 2 + TAU * cd / X.AB[ab].cd); c.closePath(); c.fill(); } c.restore(); if (cd > 0) txt(c, '' + Math.ceil(cd), x, y, 40, { col: C.white }); txt(c, L(ab), x, y + 84, 20, { col: C.white, lw: 6 }); });
    // wave button with a look at who comes next
    if (!g.running && !g.won && !g.lost) { const wi = X.waveInfo(g), ks = Object.keys(wi.kinds), bx = 1660; ks.forEach((kd, i) => { const x = bx + (i - (ks.length - 1) / 2) * 110 - 16; CH.el(c, x, 884, 34, 34, '#1b1456', 5); D.foe(kd, x, 884 + (kd === 'boss' ? 5 : 0), K.T + i, Math.min(1, 24 / X.EN[kd].r)); txt(c, '×' + wi.kinds[kd], x + 52, 890, 24, { col: C.white, lw: 6, font: F.txt }); });
      K.btn('next', L('wave') + ' ' + (g.wave + 1) + ' ▶', bx, 986, 420, 100, C.lime, () => { if (X.startWave(g)) { K.sfx.whoosh(); sel = null; } }, { size: 40, k: 1 + .03 * Math.sin(K.T * 5) });
      wi.ent.forEach(pi => { const a = g.geo.paths[pi].pts[0], b = g.geo.paths[pi].pts[1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), x = clamp(a[0] + Math.cos(an) * 150, 80, W - 80), y = clamp(a[1] + Math.sin(an) * 150, 150, H - 150), q = (K.T * 1.2) % 1; c.beginPath(); c.arc(x, y, 30 + q * 40, 0, TAU); c.strokeStyle = C.red; c.globalAlpha = 1 - q; c.lineWidth = 8; c.stroke(); c.globalAlpha = 1; }); }
    else if (g.running) { txt(c, L('going') + ' ' + (g.wave + 1) + '/' + g.waves, 1660, 968, 34, { col: C.yellow, lw: 9 }); txt(c, L('left') + (g.en.length + g.queue.length), 1660, 1016, 28, { col: C.white, lw: 7, font: F.txt }); }
  }
  function play() {
    K.music = 'think'; sim(); c.drawImage(bg, 0, 0, W, H); const G = g.geo, T = K.T, busy = !!mode || !!res || paused; hov = null;
    G.pads.forEach((p, i) => { if (!X.padFree(g, i)) return; const on = sel && sel.pad === i, hv = !busy && K.hit('pad' + i, p[0] - 62, p[1] - 46, 124, 96, () => pickPad(i)); CH.el(c, p[0], p[1] + 8, 60, 30, 'rgba(10,8,30,.4)', 0); CH.el(c, p[0], p[1], 58, 30, on ? C.yellow : hv ? '#fff6c9' : '#d7dbf2', 7); c.beginPath(); c.ellipse(p[0], p[1], 40, 19, 0, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 4; c.setLineDash([8, 9]); c.stroke(); c.setLineDash([]); txt(c, '+', p[0], p[1] - 2, 34, { lw: 0, col: C.ink }); });
    g.tw.forEach(t => { if (t.kind === 'kap' && (sel && sel.t === t)) { c.beginPath(); c.moveTo(t.x, t.y); c.lineTo(t.rally[0], t.rally[1]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 5; c.setLineDash([10, 12]); c.stroke(); c.setLineDash([]); flag(t.rally[0], t.rally[1] + 10, C.orange, .7, ''); } });
    const list = [{ y: G.base[1] - 20, f: () => D.base(G.base[0] + 40, G.base[1], T, .4 - (T - hurtT)) }];
    g.tw.forEach(t => { if (!busy) K.hit('tw' + t.pad, t.x - 62, t.y - 96, 124, 160, () => pickTw(t)); list.push({ y: t.y, f: () => D.tower(t.kind, t.x, t.y, t.lv, T, { fire: g.t - t.fire < .25, off: t.kind === 'sun' && !(g.running && t.left > 0) }) }); });
    g.sol.forEach(s => { if (!s.dead) list.push({ y: s.y - 20, f: () => D.soldier(s, T) }); }); g.en.forEach(e => { if (!X.EN[e.kind].fly) list.push({ y: e.y, f: () => enemy(e) }); });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f()); g.en.forEach(e => { if (X.EN[e.kind].fly) enemy(e); });
    for (const s of g.shots) { const k = clamp((g.t - s.t0) / (s.at - s.t0)), x = lerp(s.x0, s.x, k), y = lerp(s.y0, s.y, k) - Math.sin(k * PI) * 150; CH.el(c, x, y, 16, 16, C.yellow, 6); c.beginPath(); c.arc(x, y, 26, -.6, .6); c.strokeStyle = C.yellow; c.lineWidth = 6; c.stroke(); }
    for (const s of g.strikes) { const k = clamp((g.t - s.t0) / (s.at - s.t0)); c.beginPath(); c.ellipse(s.x, s.y, X.AB.strike.rad * k, X.AB.strike.rad * .5 * k, 0, 0, TAU); c.fillStyle = 'rgba(255,90,31,.3)'; c.fill(); CH.kubik(c, s.x + (1 - k) * 260, s.y - (1 - k) * 900, 150, { t: T, face: 'wow', yaw: .4, roll: T * 9 }); }
    for (const f of g.fx) { const a = T - (f.at || T); if (a > .9) continue;
      if (f.k === 'beam' && a < .12) { c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x2, f.y2); c.strokeStyle = C.lime; c.lineWidth = 7; c.lineCap = 'round'; c.stroke(); CH.el(c, f.x2, f.y2, 12, 12, C.white, 0); }
      else if (f.k === 'laser' && a < .28) { c.globalAlpha = 1 - a / .28; c.beginPath(); c.moveTo(f.x, f.y - 30); c.lineTo(f.x2, f.y2); c.strokeStyle = C.pink; c.lineWidth = 20; c.lineCap = 'round'; c.stroke(); c.strokeStyle = C.white; c.lineWidth = 7; c.stroke(); CH.el(c, f.x2, f.y2, 26, 26, C.white, 0); c.globalAlpha = 1; }
      else if ((f.k === 'ring' || f.k === 'boom') && a < .45) { const k = a / .45; c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(f.x, f.y, f.r * (.4 + .6 * k), f.r * (.4 + .6 * k) * .6, 0, 0, TAU); c.fillStyle = f.k === 'boom' ? C.orange : C.yellow; c.fill(); c.strokeStyle = C.white; c.lineWidth = 10; c.stroke(); c.globalAlpha = 1; }
      else if (f.k === 'pop' || f.k === 'coin') { if (a < .25 && f.k === 'pop') { c.globalAlpha = 1 - a / .25; CH.el(c, f.x, f.y, 20 + a * 160, 20 + a * 160, C.white, 0); c.globalAlpha = 1; } c.globalAlpha = clamp(1.8 - a * 2); bolt(f.x - 24, f.y - 30 - a * 70, 12); txt(c, '+' + f.n, f.x + 10, f.y - 28 - a * 70, 26, { col: C.yellow, lw: 7, font: F.txt }); c.globalAlpha = 1; }
      else if (f.k === 'puff' && a < .4) { c.globalAlpha = 1 - a / .4; for (let i = 0; i < 5; i++) CH.el(c, f.x + Math.cos(i * 1.3) * a * 110, f.y - 10 + Math.sin(i * 1.3) * a * 70, 14, 14, C.white, 0); c.globalAlpha = 1; }
      else if (f.k === 'hurt' && a < .5) { c.globalAlpha = (1 - a / .5) * .5; c.fillStyle = C.red; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } }
    const circ = (x, y, r, col) => { c.beginPath(); c.ellipse(x, y, r, r, 0, 0, TAU); c.fillStyle = col + '22'; c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.setLineDash([14, 12]); c.stroke(); c.setLineDash([]); };
    if (sel && !busy) {
      if (sel.pad != null) { const p = G.pads[sel.pad]; ring(p[0], p[1], g.m.tw.map(kd => ({ id: 'opt_' + kd, kind: kd, cost: X.TW[kd].cost[0], off: g.charge < X.TW[kd].cost[0], draw: () => { c.save(); c.beginPath(); c.arc(0, 0, 50, 0, TAU); c.clip(); D.tower(kd, 0, kd === 'las' ? 34 : kd === 'kap' ? 22 : 16, 0, T, { k: .62, bare: 1 }); c.restore(); }, fn: () => tryBuild(sel.pad, kd) })));
        if (hov && hov.kind) circ(p[0], p[1], X.TW[hov.kind].range ? X.TW[hov.kind].range[0] : 0, '#ffffff'); }
      else { const t = sel.t, TW = X.TW[t.kind], it = []; if (TW.range) circ(t.x, t.y, TW.range[t.lv], t.kind === 'kap' ? '#ff5a1f' : '#ffffff');
        if (t.lv < 2) it.push({ id: 'opt_up', a: -PI / 2, up: 1, cost: TW.cost[t.lv + 1], off: g.charge < TW.cost[t.lv + 1], col: C.lime, draw: () => A.arrow(c, 0, 26, -PI / 2, 52, { w: 20, lw: 9, col: C.white }), fn: () => { if (X.upgrade(g, t)) { K.sfx.ok(); sel.at = K.T - 1; } else { K.sfx.no(); say(L('poor')); } } });
        else it.push({ id: 'opt_max', a: -PI / 2, lab: L('max'), off: 1, draw: () => K.star(0, -2, 30, true), fn: () => {} });
        if (t.kind === 'kap') it.push({ id: 'opt_rally', a: 0, lab: L('rally'), col: C.yellow, draw: () => flag(-12, 30, C.orange, .7, ''), fn: () => { mode = 'rally'; K.sfx.pop(); } });
        it.push({ id: 'opt_sell', a: PI / 2, lab: '+' + X.refund(t), col: '#ffd9df', sellIt: 1, draw: () => { bolt(0, 0, 26); }, fn: () => { X.sell(g, t); K.sfx.coin(); sel = null; } }); ring(t.x, t.y, it); }
    }
    if (mode === 'strike') circ(K.ptr.x, K.ptr.y, X.AB.strike.rad, '#ff5a1f'); if (mode === 'rally' && sel && sel.t) circ(sel.t.x, sel.t.y, X.TW.kap.range[sel.t.lv], '#ffd12e');
    if (mode === 'help' || mode === 'rally') { const r = X.nearPath(g, K.ptr.x, K.ptr.y); if (r[2] < 90) flag(r[0], r[1] + 10, C.orange, .8 + .08 * Math.sin(T * 8), ''); }
    hud();
    // info line: what the picked or hovered thing does
    const info = mode ? [L(mode === 'strike' ? 'aim' : mode === 'help' ? 'aimH' : 'aimR'), ''] : hov && hov.kind ? [L('TN')[hov.kind], L('TD')[hov.kind]] : sel && sel.t ? [L('TN')[sel.t.kind] + ' · ' + L('lvl') + (sel.t.lv + 1), hov && hov.up ? L('up') + ': ' + stat({ kind: sel.t.kind, lv: sel.t.lv + 1 }) : hov && hov.sellIt ? L('sell') + ': +' + X.refund(sel.t) : stat(sel.t)] : sel ? [L('TD')[g.m.tw[0]] && '', ''] : null;
    if (info && info[0]) { card(c, 560, 930, 800, info[1] ? 116 : 76, { r: 30, sh: 0, lw: 6 }); txt(c, info[0], 960, info[1] ? 966 : 970, 30, { lw: 0, col: C.violet, max: 760 }); if (info[1]) txt(c, info[1], 960, 1010, 28, { lw: 0, col: C.ink, font: F.txt, max: 760 }); }
    if (g.mi === 0 && !res && !paused) { const hasA = g.tw.some(t => t.kind === 'ant'), hasK = g.tw.some(t => t.kind === 'kap'), st = g.wave === 0 && !g.running ? (!g.tw.length ? (sel ? 2 : 1) : !hasK && g.charge >= 70 ? 3 : 4) : g.wave === 1 && !g.running ? 5 : 0;
      if (st) { K.plate(L('tut')[st], 126, { col: C.yellow, size: 36, max: 1100 }); if (st === 1) A.arrow(c, G.pads[0][0], G.pads[0][1] - 150 + Math.sin(T * 6) * 10, PI / 2, 90, { w: 30 }); if (st === 4) A.arrow(c, 1660, 730 + Math.sin(T * 6) * 10, PI / 2, 90, { w: 30 }); } }
    else if (T - msgT < 2.6 && !res) K.plate(msg, 126, { size: 36, max: 1100, k: spr(T - msgT, 3, .6) });
    if (paused && !res) { c.fillStyle = 'rgba(13,10,44,.72)'; c.fillRect(0, 0, W, H); card(c, 660, 300, 600, 500, { r: 50 }); txt(c, L('paused'), 960, 380, 60, { lw: 0, col: C.violet }); [['resume', L('resume'), C.lime, () => { paused = false; }], ['restart', L('retry'), C.yellow, () => start(g.mi)], ['tomap', L('menu'), C.white, () => { pickM = g.mi; pickT = K.T; go('map'); }]].forEach(([id, l, col, fn], i) => K.btn(id, l, 960, 480 + i * 110, 440, 90, col, () => { K.sfx.pop(); fn(); }, { size: 34 })); }
    if (res) K.result(res, K.T - endT, { next: L('next'), retry: L('retry'), menu: L('menu') });
  }
  function down(p) {
    if (scr !== 'play' || res || paused) return;
    if (mode === 'strike' || mode === 'help') { if (X.cast(g, mode, p.x, p.y)) { K.sfx.whoosh(); mode = null; } else { K.sfx.no(); say(L('far')); } }
    else if (mode === 'rally') { if (sel && sel.t && X.setRally(g, sel.t, p.x, p.y)) { K.sfx.pop(); mode = null; } else { K.sfx.no(); say(L('far')); } }
    else sel = null;
  }
  K.run({ frame: () => scr === 'map' ? map() : play(), down, esc: () => { if (scr !== 'play' || res) return; if (mode) mode = null; else if (sel) sel = null; else paused = !paused; } });
  window.GAME = { get s() { return { scr, pick: pickM, mi: g ? g.mi : -1, charge: g && g.charge, lives: g && g.lives, wave: g && g.wave, waves: g && g.waves, running: g && g.running, towers: g ? g.tw.map(t => [t.kind, t.pad, t.lv]) : [], sol: g ? g.sol.filter(s => !s.dead).length : 0, en: g ? g.en.length : 0, sel: sel ? (sel.t ? 'tw' + sel.t.pad : 'pad' + sel.pad) : null, mode, paused, speed, cd: g && { ...g.cd }, res: res && { win: res.win, stars: res.stars }, best: best.slice(), lang: K.lang, open: open() }; },
    hits: K.hitsList, start, ff: sec => { for (let i = 0; i < sec * 60 && !g.won && !g.lost; i++) X.step(g, 1 / 60); }, core: () => g, pads: () => g.geo.pads, set warp(v) { K.warp = v; } };
})();
