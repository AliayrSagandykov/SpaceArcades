// "Сеанс 1. Бип-бип": check game for day 1 of the space week.
(function () {
  const A = window.ART, K = window.CH, { C, PI, TAU, clamp, lerp, sm, out, inn, seg, spr, bump, rnd, F, rr, card, txt, emo, burst, confetti } = A;
  const W = 1920, H = 1080, cv = document.getElementById('c'), c = cv.getContext('2d');
  const D = window.DATA, ROUNDS = D.ROUNDS, VOICE = window.VOICE || {};
  const STR = {
    ru: {
      doc: 'Сеанс 1. Бип-бип: игра-проверка про спутники', t1: 'СЕАНС 1', t2: 'БИП-БИП', names: ['ОРИОН', 'ВЕГА', 'СИРИУС'],
      YES: ['СИГНАЛ ЕСТЬ!', 'ЧИСТЫЙ ПРИЁМ!', 'ОРБИТА!', 'СИГМА!', 'ИЗИ!', 'ХАРОШ!', 'ПОЕХАЛИ!'], NO: ['ПОМЕХИ!', 'МИМО ОРБИТЫ', 'ЦУП, У НАС УПС', 'ПОЧТИ!'],
      JOB: { comm: ['СВЯЗИСТ', 'телевидение и интернет'], nav: ['ШТУРМАН', 'карта и дорога'], meteo: ['СИНОПТИК', 'погода'], photo: ['ФОТОГРАФ', 'снимки Земли'] },
      NAME: { plane: 'САМОЛЁТ', kubik: 'КУБИК', cloud: 'ОБЛАКО', bird: 'ПТИЦА', balloon: 'ШАРИК', moon: 'ЛУНА', iss: 'КОСМИЧЕСКАЯ СТАНЦИЯ', kazsat: 'KAZSAT' },
      CARD: { moon: ['ЛУНА', 'ЛУНА'], bip: ['ДЕД БИП', '1957'], gag: ['ГАГАРИН', '1961'], many: ['СЕГОДНЯ', 'СЕГОДНЯ'] },
      lv: ['1–2 КЛАСС', '3–4 КЛАСС'], all: ['ВЕСЬ КЛАСС', 'играем вместе'], c2: '2 ЭКИПАЖА', c3: '3 ЭКИПАЖА', and: ' и ',
      keys: 'F: на весь экран      M: звук      ПРОБЕЛ: дальше      N: имена экипажей      ESC: назад', crewName: 'Имя экипажа ',
      cnt: 'СЧИТАЕМ ХОРОМ!', cnt2: 'от 10 до 0', go: 'ПОЕХАЛИ!', skip: 'ПРОПУСТИТЬ', task: 'УРОВЕНЬ ', tune: 'НА СВЯЗЬ!',
      kind: [['ПРИРОДА', 'природный спутник'], ['ЛЮДИ', 'искусственный спутник']], beep: 'БИП!', listen: 'слушаем вопрос…', again: 'ЕЩЁ РАЗ', long: 'ДАВНО', now: 'СЕЙЧАС',
      tf: [['ПРАВДА', 'руки-антенны вверх'], ['ПОМЕХИ', 'скрести руки и шипи: шшш']], shh: 'ШШШ!', jam: 'Глушила спрятал вопрос. Кричим хором!', rep: 'ПОВТОРИ!',
      patch: 'НАШИВКА ПОЛУЧЕНА', rk: ['СИГНАЛ ОТЛИЧНЫЙ', 'СИГНАЛ ХОРОШИЙ', 'СИГНАЛ СЛАБЫЙ, НО ЕСТЬ'], charge: 'ЗАРЯД ', first: (a, b) => 'с первого раза: ' + a + ' из ' + b,
      tie: 'НИЧЬЯ! ВСЕ НА СВЯЗИ', best: 'ЛУЧШИЙ СИГНАЛ: ', orbit: 'УРОВЕНЬ ', next: 'ДАЛЬШЕ', gain: (g, dbl) => '+' + g + (dbl ? '  ДВОЙНОЙ ЗАРЯД' : g === 1 ? ' ЗАРЯД' : ' ЗАРЯДА'),
      map: 'КАРТА МИССИИ', mapSub: 'Пройди уровень, и откроется следующий', play: 'ИГРАТЬ', lockMsg: n => 'Сначала пройди уровень ' + n, done: n => 'УРОВЕНЬ ' + n + ' ПРОЙДЕН!', open: n => 'ОТКРЫТ УРОВЕНЬ ' + n,
      allDone: 'ВСЕ УРОВНИ ПРОЙДЕНЫ!', toMap: 'НА КАРТУ', nextLv: 'СЛЕДУЮЩИЙ УРОВЕНЬ', toPatch: 'ЗА НАШИВКОЙ!', lvCharge: g => '+' + g + ' к заряду', menu: 'МЕНЮ',
    },
    en: {
      doc: 'Session 1. Beep-beep: a check game about satellites', t1: 'SESSION 1', t2: 'BEEP-BEEP', names: ['ORION', 'VEGA', 'SIRIUS'],
      YES: ['SIGNAL FOUND!', 'LOUD AND CLEAR!', 'ORBIT!', 'SIGMA!', 'EASY!', 'NICE ONE!', "LET'S GO!"], NO: ['STATIC!', 'MISSED THE ORBIT', 'MISSION CONTROL, OOPS', 'ALMOST!'],
      JOB: { comm: ['MESSENGER', 'TV and internet'], nav: ['NAVIGATOR', 'maps and directions'], meteo: ['WEATHER WATCHER', 'weather'], photo: ['PHOTOGRAPHER', 'pictures of the Earth'] },
      NAME: { plane: 'PLANE', kubik: 'KUBIK', cloud: 'CLOUD', bird: 'BIRD', balloon: 'BALLOON', moon: 'THE MOON', iss: 'SPACE STATION', kazsat: 'KAZSAT' },
      CARD: { moon: ['THE MOON', 'THE MOON'], bip: ['GRANDPA BEEP', '1957'], gag: ['GAGARIN', '1961'], many: ['TODAY', 'TODAY'] },
      lv: ['GRADES 1–2', 'GRADES 3–4'], all: ['WHOLE CLASS', 'we play together'], c2: '2 CREWS', c3: '3 CREWS', and: ' and ',
      keys: 'F: full screen      M: sound      SPACE: next      N: crew names      ESC: back', crewName: 'Crew name ',
      cnt: 'COUNT TOGETHER!', cnt2: 'from 10 to 0', go: "LET'S GO!", skip: 'SKIP', task: 'LEVEL ', tune: 'TUNE IN!',
      kind: [['NATURE', 'natural satellite'], ['PEOPLE', 'man-made satellite']], beep: 'BEEP!', listen: 'listen to the question...', again: 'AGAIN', long: 'LONG AGO', now: 'NOW',
      tf: [['TRUE', 'antenna arms up'], ['STATIC', 'cross your arms and hiss: shhh']], shh: 'SHHH!', jam: 'Jammer hid the question. Shout together!', rep: 'SAY AGAIN!',
      patch: 'PATCH EARNED', rk: ['EXCELLENT SIGNAL', 'GOOD SIGNAL', 'WEAK SIGNAL, BUT IT IS THERE'], charge: 'CHARGE ', first: (a, b) => 'right on the first try: ' + a + ' of ' + b,
      tie: "IT'S A TIE! EVERYONE IS ONLINE", best: 'BEST SIGNAL: ', orbit: 'LEVEL ', next: 'NEXT', gain: (g, dbl) => '+' + g + (dbl ? '  DOUBLE CHARGE' : ' CHARGE'),
      map: 'MISSION MAP', mapSub: 'Finish a level and the next one opens', play: 'PLAY', lockMsg: n => 'Finish level ' + n + ' first', done: n => 'LEVEL ' + n + ' COMPLETE!', open: n => 'LEVEL ' + n + ' UNLOCKED',
      allDone: 'ALL LEVELS COMPLETE!', toMap: 'TO THE MAP', nextLv: 'NEXT LEVEL', toPatch: 'GET THE PATCH!', lvCharge: g => '+' + g + ' charge', menu: 'MENU',
    },
  };
  let lang = 'ru', custom = false; try { if (localStorage.getItem('sat_lang') === 'en') lang = 'en'; } catch (e) {}
  const L = k => STR[lang][k];
  const BG = [['#0d0a2c', '#1b1456'], ['#3a1f9f', '#4a2cc0'], ['#0b5d8f', '#1272ad'], ['#0f7a66', '#14917a'], ['#8a1f6b', '#a32a80']];
  const JOB = [['comm', C.sky], ['nav', C.lime], ['meteo', C.yellow], ['photo', C.pink]];
  const CICON = { moon: 'moon', bip: 'bip', gag: 'helmet', many: 'many' };
  const TRAY = { 1: ['many', 'moon', 'bip'], 2: ['gag', 'many', 'moon', 'bip'] };
  const CREW = [C.orange, C.sky, C.lime];
  let T = 0, phase = 'start', lvl = 1, crews = 1, names = L('names').slice(), Q = [], qi = 0, score = [0, 0, 0], firsts = 0, t0 = 0, solved = false, okT = 0, tries = 0, badT = -9, badId = null,
    yes = '', no = '', hits = [], ptr = { x: -1, y: -1 }, mute = false, gain = 0, gainT = -9, jam = false, jammed = false, beepT = -1, beepI = -1, cnt0 = -1, tick = 99, maxCharge = 1;
  // levels: one level per round; a level opens when the one before it is finished
  let cur = 0, unlocked = 1, lvStar = [0, 0, 0, 0, 0], lvS = [], lvF = [], maxLv = [], lvGain = 0, lvStars = 0, newOpen = false, unlockT = -9, unlockDone = true, lockT = -9, lockI = -1, starI = 0, music = true;
  window.GAME = { get s() { return { lang, phase, cur, unlocked, passed: lvStar.filter(v => v > 0).length, music, qi, n: Q.length, type: Q[qi] && Q[qi].type, a: Q[qi] && (Q[qi].type === 'beep' ? Q[qi].n : Q[qi].a), solved, jam, score: [...score], tries, crews, lvl, firsts }; }, hits: () => hits.map(h => ({ id: h.id, x: h.x, y: h.y, w: h.w, h: h.h })) };

  // ---------- sound ----------
  let ac; const audio = () => { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(f, d, o = {}) { if (mute || !ac) return; const t = ac.currentTime + (o.at || 0), g = ac.createGain(), s = ac.createOscillator(); s.type = o.type || 'square'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(o.g || .08, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(ac.destination); s.start(t); s.stop(t + d + .02); }
  function hiss(d = .8, g = .14) { if (mute || !ac) return; const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), gn = ac.createGain(); s.buffer = b; gn.gain.value = g; s.connect(gn); gn.connect(ac.destination); s.start(); }
  const sfx = { pop: () => tone(420, .12, { to: 900, type: 'sine', g: .2 }), ok: () => [659, 880, 1047, 1319].forEach((f, i) => tone(f, .2, { at: i * .07, type: 'triangle', g: .14 })), no: () => [300, 250, 200].forEach((f, i) => tone(f, .2, { at: i * .13, type: 'sawtooth', g: .08 })),
    win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, .3, { at: i * .12, type: 'triangle', g: .14 })), round: () => [392, 523, 784].forEach((f, i) => tone(f, .25, { at: i * .1, type: 'triangle', g: .14 })),
    beep: () => tone(1000, .2, { type: 'sine', g: .3 }), tick: z => tone(z ? 1040 : 520, z ? .6 : .14, { type: 'triangle', g: .2 }) };

  // ---------- music: two loops written for this game and played with oscillators ----------
  let mg = null, mPat = '', mStep = 0, mNext = 0, noiseBuf = null, rendering = false;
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
    if (!ac || rendering) return; if (!mg) { mg = ac.createGain(); mg.gain.value = 0; mg.connect(ac.destination); }
    const want = mute || !music ? '' : phase === 'count' || jam ? '' : phase === 'q' ? 'think' : 'lobby';
    mg.gain.setTargetAtTime(want ? (voice && !voice.paused ? .22 : .75) : 0, ac.currentTime, .12);
    if (want !== mPat) { mPat = want; mStep = 0; mNext = ac.currentTime + .08; }
    if (!want) return; const sd = 60 / MUS[want].bpm / 4; if (mNext < ac.currentTime - .5) mNext = ac.currentTime + .05;
    while (mNext < ac.currentTime + .2) { mStepPlay(want, mStep, mNext); mStep++; mNext += sd; }
  }
  // test hook: renders a loop without speakers and reports how loud it is
  window.GAME.renderMusic = async (name, secs = 8) => { rendering = true; const live = [ac, mg, noiseBuf], off = new OfflineAudioContext(1, 44100 * secs, 44100); ac = off; mg = off.createGain(); mg.gain.value = .75; mg.connect(off.destination); noiseBuf = null; const sd = 60 / MUS[name].bpm / 4; for (let i = 0; i * sd < secs - .5; i++) mStepPlay(name, i, i * sd); const buf = await off.startRendering(); [ac, mg, noiseBuf] = live; rendering = false; const ch = buf.getChannelData(0); let pk = 0, sq = 0; for (let i = 0; i < ch.length; i++) { const a = Math.abs(ch[i]); if (a > pk) pk = a; sq += a * a; } return { peak: +pk.toFixed(3), rms: +Math.sqrt(sq / ch.length).toFixed(3) }; };
  let voice; const WHO = id => id === 'count' || id === 'lvup' || id === 'locked' ? 'kapi' : /h$/.test(id) ? 'ded' : /y$/.test(id) || id === 'start' || id === 'end' || id === 'go' ? 'kubik' : 'cupa';
  function say(id, onend) {
    if (voice) { voice.onended = null; voice.pause(); voice = null; }
    if (!id) return;
    const key = lang === 'en' ? 'en:' + id : id;
    if (mute || !VOICE[key]) { if (onend) setTimeout(onend, 900); return; }
    voice = new Audio(VOICE[key]); voice.who = WHO(id); voice.onended = () => { voice = null; if (onend) onend(); };
    voice.play().catch(() => { voice = null; if (onend) onend(); });
  }
  const talk = who => voice && !voice.paused && voice.who === who ? Math.abs(Math.sin(T * 13)) * .8 : 0;

  // ---------- flow ----------
  const q = () => Q[qi], crew = () => crews > 1 ? qi % crews : 0, idx = () => Q.filter((x, i) => i < qi && x.round === q().round).length;
  function go(p) { phase = p; t0 = T; }
  const qt = k => lang === 'en' ? q().en[k] : q()[k];
  function setLang(l) { if (lang === l) return; lang = l; try { localStorage.setItem('sat_lang', l); } catch (e) {} if (!custom) names = L('names').slice(); document.documentElement.lang = l; document.title = L('doc'); sfx.pop(); greeted = true; say('start'); }
  function startBeeps(d = .4) { beepT = T + d; beepI = -1; }
  function speakQ() { const me = q(), tok = qi; say(me.id, () => { if (phase === 'q' && qi === tok && me.type === 'beep' && !solved) startBeeps(); }); }
  function ask(i) { qi = i; solved = false; tries = 0; badT = -9; badId = null; beepT = -1; beepI = -1; jammed = false; go('q'); if (q().glush) { jam = true; hiss(1); say('jam'); } else { jam = false; speakQ(); } }
  function unjam() { if (!jam) return; jam = false; jammed = true; t0 = T; sfx.pop(); speakQ(); }
  function begin(n) { crews = n; Q = D.Q.filter(x => !x.lv || x.lv === lvl); maxCharge = Q.reduce((s, x) => s + (x.glush && n === 1 ? 6 : 3), 0); cur = 0; unlocked = 1; lvStar = [0, 0, 0, 0, 0]; lvS = [0, 1, 2, 3, 4].map(() => [0, 0, 0]); lvF = [0, 0, 0, 0, 0]; maxLv = [0, 1, 2, 3, 4].map(r => Q.filter(x => x.round === r).reduce((s, x) => s + (x.glush && n === 1 ? 6 : 3), 0)); unlockT = -9; unlockDone = true; newOpen = false; score = [0, 0, 0]; firsts = 0; qi = 0; solved = false; jam = false; cnt0 = -1; tick = 99; go('count'); say('count', () => { if (phase === 'count' && cnt0 < 0) cnt0 = T + .2; }); }
  function toRound() { go('round'); sfx.round(); say('r' + q().round); }
  function sumScore() { score = [0, 1, 2].map(i => lvS.reduce((s, a) => s + a[i], 0)); firsts = lvF.reduce((s, a) => s + a, 0); }
  function toMap(first) { say(); solved = false; jam = false; go('map'); if (first) say('map'); }
  function startLevel(r) {
    if (r >= unlocked || T < unlockT && r === unlocked - 1) { lockT = T; lockI = r; sfx.no(); say('locked'); return; }
    sfx.pop(); cur = r; lvS[r] = [0, 0, 0]; lvF[r] = 0; sumScore(); qi = Q.findIndex(x => x.round === r); solved = false; tries = 0; jam = false; toRound();
  }
  function finishLevel() {
    const r = cur, got = lvS[r].reduce((s, a) => s + a, 0), p = got / maxLv[r]; lvGain = got; lvStars = p >= .85 ? 3 : p >= .6 ? 2 : 1; lvStar[r] = Math.max(lvStar[r], lvStars); starI = 0;
    newOpen = r + 1 >= unlocked && r < 4; if (newOpen) unlocked = r + 2; solved = false; jam = false; go('lvdone'); sfx.win(); say(r === 4 ? null : 'lvup');
  }
  function leaveDone() { sfx.pop(); if (cur === 4) { say(); go('end'); sfx.win(); say('end'); } else { say(); newOpen = false; startLevel(cur + 1); } }
  function doneToMap() { sfx.pop(); toMap(); if (newOpen) { unlockT = T + .5; unlockDone = false; newOpen = false; } }
  function next() { if (qi + 1 >= Q.length || Q[qi + 1].round !== q().round) return finishLevel(); ask(qi + 1); }
  function answer(id) {
    if (phase !== 'q' || solved || jam) return; const me = q(), right = me.type === 'beep' ? id === me.n : id === me.a;
    if (right) { solved = true; okT = T; gain = (tries === 0 ? 3 : tries === 1 ? 2 : 1) * (jammed && crews === 1 ? 2 : 1); if (!tries) lvF[cur]++; lvS[cur][crew()] += gain; sumScore(); gainT = T; yes = L('YES')[(qi * 3 + tries) % L('YES').length]; sfx.ok(); say(me.id + 'y'); }
    else { tries++; badT = T; badId = id; beepT = -1; beepI = -1; no = L('NO')[(qi + tries) % L('NO').length]; sfx.no(); const tok = qi; say(me.id + 'h', () => { if (phase === 'q' && qi === tok && me.type === 'beep' && !solved) startBeeps(); }); }
  }

  // ---------- ui ----------
  const inside = (p, h) => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h;
  function hit(id, x, y, w, h, fn) { const o = { id, x, y, w, h, fn }; hits.push(o); return inside(ptr, o); }
  function btn(id, label, x, y, w, h, col, fn, o = {}) {
    if ((o.k ?? 1) <= 0) return; const hov = !o.off && hit(id, x - w / 2, y - h / 2, w, h, fn), k = (o.k ?? 1) * (hov ? 1.05 : 1);
    c.save(); c.translate(x + (o.bad ? Math.sin(T * 60) * 12 : 0), y); c.scale(k, k); if (o.dim) c.globalAlpha = .35;
    card(c, -w / 2, -h / 2, w, h, { col, r: o.r ?? 38 }); txt(c, label, 0, o.sub ? -h * .14 : 3, o.size || 60, { lw: 0, col: o.ink || C.ink, max: w - 50 });
    if (o.sub) txt(c, o.sub, 0, h * .26, o.ss || 40, { lw: 0, col: o.ink || C.ink, font: F.txt, max: w - 40 }); c.restore();
    if (o.ok) txt(c, '✔', x - w / 2 + 6, y - h / 2 + 10, 120, { col: C.lime, font: F.txt, k: spr(T - okT, 3, .4) });
  }
  function wrap(s, font, max) { c.font = font; const L = ['']; s.split(' ').forEach(w => { const t = L.at(-1) ? L.at(-1) + ' ' + w : w; if (c.measureText(t).width > max && L.at(-1)) L.push(w); else L[L.length - 1] = t; }); return L; }
  function plate(s, y, o = {}) {
    const size = o.size || 56, L = wrap(s, F.txt(size), o.max || 1500), w = Math.max(...L.map(l => c.measureText(l).width)) + 100, h = L.length * size * 1.2 + 40, k = o.k ?? 1; if (k <= 0) return;
    c.save(); c.translate(o.x || 960, y + h / 2); c.scale(k, k); card(c, -w / 2, -h / 2, w, h, { col: o.col || C.white, r: 36 }); L.forEach((l, i) => txt(c, l, 0, (i - (L.length - 1) / 2) * size * 1.2 + 2, size, { lw: 0, col: C.ink, font: F.txt })); c.restore();
  }
  function stars(n = 90, hh = H) { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 100) * hh, r = 1.5 + rnd(i + 200) * 3, k = .5 + .5 * Math.sin(T * (1 + rnd(i + 300) * 2) + i); c.globalAlpha = .3 + .7 * k; c.fillStyle = i % 7 ? '#ffffff' : C.yellow; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  function space(a = '#0d0a2c', b = '#2a1a6b', earth = 1) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); stars(90, H * .86);
    if (!earth) return; const R = 1700, cy = H + 1490;
    c.save(); c.beginPath(); c.arc(960, cy, R, 0, TAU); c.fillStyle = C.blue; c.fill(); c.clip();
    for (let i = 0; i < 7; i++) { const a2 = -PI / 2 + (i - 3) * .09 + Math.sin(T * .05) * .02; c.beginPath(); c.ellipse(960 + Math.cos(a2) * (R - 60 - rnd(i) * 90), cy + Math.sin(a2) * (R - 60 - rnd(i) * 90), 90 + rnd(i + 9) * 110, 34 + rnd(i + 4) * 30, a2 + PI / 2, 0, TAU); c.fillStyle = C.mint; c.fill(); }
    c.restore(); c.beginPath(); c.arc(960, cy, R, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke(); c.beginPath(); c.arc(960, cy, R + 14, 0, TAU); c.strokeStyle = 'rgba(92,200,255,.45)'; c.lineWidth = 14; c.stroke();
  }
  function school() {
    c.fillStyle = '#eaf2ff'; c.fillRect(0, 930, W, 150); c.fillStyle = C.ink; c.fillRect(0, 925, W, 8);
    card(c, 520, 800, 880, 135, { col: '#3a3360', r: 10, sh: 0 }); card(c, 500, 776, 920, 40, { col: '#eaf2ff', r: 18, sh: 0 }); card(c, 905, 850, 110, 85, { col: C.orange, r: 8, sh: 0, lw: 6 });
    for (let i = 0; i < 7; i++) { if (i === 3) continue; const on = rnd(i + 40) > .35; card(c, 560 + i * 118, 836, 76, 50, { col: on ? C.yellow : '#5d5685', r: 8, sh: 0, lw: 5 }); }
  }
  function sndBtns(x1, x2, y) {
    btn('music', '', x1, y, 78, 68, music && !mute ? C.white : '#9aa0b8', () => { audio(); music = !music; sfx.pop(); }, { r: 30 }); emo(c, '🎵', x1, y + 1, 38);
    if (!music || mute) { c.beginPath(); c.moveTo(x1 - 24, y + 22); c.lineTo(x1 + 24, y - 22); c.strokeStyle = C.red; c.lineWidth = 8; c.lineCap = 'round'; c.stroke(); }
    btn('mute', '', x2, y, 78, 68, C.white, () => { audio(); mute = !mute; if (mute) say(); }, { r: 30 }); emo(c, mute ? '🔇' : '🔊', x2, y + 1, 40);
  }
  function hud() {
    const inLv = phase === 'q' || phase === 'round', n = inLv ? Q.filter(v => v.round === cur).length : 1, done = phase === 'q' ? idx() + (solved ? 1 : 0) : 0, p = done / n, x = 92, y = 62;
    if (inLv) {
    card(c, 30, 14, 320, 96, { r: 48, sh: 0, lw: 6, col: C.ink });
    c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 34, 0, TAU); c.strokeStyle = '#4b4470'; c.lineWidth = 8; c.stroke();
    if (p > 0) { c.beginPath(); c.arc(x, y, 34, -PI / 2, -PI / 2 + p * TAU); c.strokeStyle = C.lime; c.lineWidth = 8; c.stroke(); }
    c.beginPath(); c.arc(x, y, 17, 0, TAU); c.fillStyle = C.blue; c.fill(); c.beginPath(); c.ellipse(x - 4, y - 3, 8, 5, .4, 0, TAU); c.fillStyle = C.mint; c.fill();
    const a = -PI / 2 + p * TAU; c.save(); c.translate(x + Math.cos(a) * 34, y + Math.sin(a) * 34); c.rotate(a); c.fillStyle = C.white; c.strokeStyle = C.ink; c.lineWidth = 4; rr(c, -7, -10, 14, 20, 3); c.fill(); c.stroke(); c.restore();
    txt(c, L('orbit') + (cur + 1), 228, 44, 24, { lw: 0, col: C.sky, max: 200 }); txt(c, done + ' / ' + n, 228, 80, 34, { lw: 0, col: C.white });
    } else if (phase === 'map') btn('menu', L('menu'), 130, 62, 200, 72, C.white, () => { sfx.pop(); say(); go('start'); }, { size: 28, r: 36 });
    const pk = 1 + .3 * Math.exp(-(T - gainT) * 4);
    if (crews === 1) { const pc = clamp(score[0] / maxCharge); c.save(); c.translate(1480, 62); c.scale(pk, pk); card(c, -220, -36, 440, 72, { r: 36, sh: 0, lw: 6, col: C.ink }); rr(c, -196, -20, 130, 40, 9); c.strokeStyle = C.white; c.lineWidth = 5; c.stroke(); rr(c, -62, -9, 9, 18, 3); c.fillStyle = C.white; c.fill(); if (pc > 0) { rr(c, -190, -14, Math.max(8, 118 * pc), 28, 5); c.fillStyle = pc < .34 ? C.orange : pc < .67 ? C.yellow : C.lime; c.fill(); } txt(c, L('charge') + Math.round(pc * 100) + '%', 82, 3, 30, { lw: 0, col: C.lime, max: 240 }); c.restore(); }
    else for (let i = 0; i < crews; i++) { const w = crews === 2 ? 360 : 290, xx = 1710 - (crews - i - .5) * (w + 14), on = phase === 'q' && crew() === i; c.save(); c.translate(xx, 62); const k = on ? pk * (1.05 + Math.sin(T * 5) * .02) : 1; c.scale(k, k); c.globalAlpha = on || phase !== 'q' ? 1 : .5; card(c, -w / 2, -34, w, 68, { r: 34, sh: 0, lw: on ? 9 : 6, col: CREW[i] }); txt(c, names[i] + '  ' + score[i], 0, 3, 30, { lw: 0, col: C.ink, max: w - 40 }); c.restore(); }
    sndBtns(1772, 1862, 62);
  }

  // ---------- screens ----------
  function startS() {
    const u = T - t0; space();
    txt(c, L('t1'), 960, 120, 96, { k: spr(u, 2.4, .45), col: C.sky }); txt(c, L('t2'), 960, 262 + Math.sin(T * 3) * 6, 190, { k: spr(u - .15, 2.4, .45), col: C.yellow, rot: -.02, max: 1500 });
    sndBtns(84, 176, 72);
    [['ru', 'РУССКИЙ', 1512], ['en', 'ENGLISH', 1764]].forEach(([id, s, x]) => btn('lang_' + id, s, x, 72, 236, 84, lang === id ? C.lime : '#8fa6ff', () => { audio(); setLang(id); }, { size: 30, r: 42 }));
    K.ded(c, 430, 520 + Math.sin(T * 2) * 10, { s: 1, t: T, face: 'happy', beep: bump((T % 2.4), 0, .5, .12) }); K.kubik(c, 960, 530 + Math.sin(T * 2.4) * 12, 620, { t: T, face: 'happy', yaw: Math.sin(T * 1.1) * .4, roll: Math.sin(T * 1.7) * .08, mouth: talk('kubik') }); K.cupa(c, 1500, 540, { s: .74, t: T });
    [[1, L('lv')[0], 690], [2, L('lv')[1], 1230]].forEach(([n, s, x]) => btn('lvl' + n, s, x, 760, 500, 100, lvl === n ? C.lime : '#8fa6ff', () => { audio(); lvl = n; sfx.pop(); }, { size: 50, r: 50 }));
    [[1, ...L('all'), 400, C.yellow], [2, L('c2'), names.slice(0, 2).join(L('and')), 960, C.orange], [3, L('c3'), names.join(', '), 1520, C.sky]].forEach(([n, s, sub, x, col], i) => btn('go' + n, s, x, 915, 520, 150, col, () => { audio(); begin(n); }, { size: 56, sub, ss: 34, k: spr(u - .3 - i * .08, 2.5, .6) }));
    txt(c, L('keys'), 960, 1040, 30, { lw: 0, font: F.txt, col: '#cfd5ee' });
  }
  function countS() {
    const u = T - t0; space(); if (cnt0 < 0 && u > 7) cnt0 = T;
    K.kapi(c, 1500, 640, { s: 1, t: T, mouth: talk('kapi') }); K.kubik(c, 420, 620 + Math.sin(T * 2.4) * 10, 560, { t: T, face: 'happy', yaw: .3, mouth: talk('kubik') });
    if (cnt0 < 0 || T < cnt0) { txt(c, L('cnt'), 960, 300, 110, { k: spr(u, 2.4, .5), col: C.white, max: 1500 }); txt(c, L('cnt2'), 960, 460, 80, { k: spr(u - .2, 2.4, .6), col: C.yellow }); }
    else {
      const e = T - cnt0, i = Math.floor(e / .8), n = 10 - i, f = e - i * .8;
      if (n >= 0) { if (tick !== n) { tick = n; sfx.tick(n === 0); } txt(c, L('cnt'), 960, 170, 70, { col: C.white }); c.save(); c.globalAlpha = .25; c.beginPath(); c.arc(960, 540, 290 + f * 60, 0, TAU); c.strokeStyle = C.yellow; c.lineWidth = 14; c.stroke(); c.restore(); txt(c, '' + n, 960, 540, 460, { k: spr(f, 3, .4), col: n <= 3 ? C.orange : C.yellow }); }
      else { if (tick !== -1) { tick = -1; say('go'); } txt(c, L('go'), 960, 520, 230, { k: spr(e - 8.8, 3, .4), col: C.lime, rot: -.05, max: 1500 }); confetti(c, e - 8.8, W, H, 70); if (e > 10.6) return toMap(true); }
    }
    btn('next', L('skip'), 960, 990, 380, 80, C.white, () => { sfx.pop(); toMap(true); }, { size: 34, r: 40 });
  }
  function roundS() {
    const r = q().round, u = T - t0; burst(c, T, ...BG[r], 960, 430); stars(40);
    txt(c, L('task') + (r + 1), 960, 220, 130, { k: spr(u, 2.5, .45), col: C.yellow, rot: -.03 }); txt(c, ROUNDS[lang][r][0], 960, 420, 130, { k: spr(u - .2, 2.4, .5), max: 1700 });
    txt(c, ROUNDS[lang][r][1], 960, 560, 58, { k: spr(u - .45, 2.4, .6), font: F.txt, max: 1700 });
    const x = lerp(-300, 470, out(u / 1.1)), y = 830;
    if (r === 0) K.kubik(c, x, y, 560, { t: T, face: 'happy', yaw: -.3, roll: Math.sin(T * 3) * .08 }); if (r === 1) K.ded(c, x + 60, y, { s: 1.05, t: T, face: 'happy', beep: bump(T % 1.6, 0, .4, .1) });
    if (r === 2) K.icon(c, 'moon', x, y, 1.3, T); if (r === 3) K.cupa(c, x, y - 20, { s: .9, t: T, face: 'happy', mouth: talk('cupa') }); if (r === 4) K.kapi(c, x, y - 60, { s: .95, t: T });
    if (u > .8) btn('next', L('tune'), 1350, 840, 620, 170, C.lime, () => { sfx.pop(); ask(qi); }, { size: 76, k: spr(u - .8) });
  }
  function skyQ() {
    const me = q(), u = T - t0; space('#0d0a2c', '#2a1a6b', 0); school();
    me.objs.forEach((id, i) => {
      const x = 380 + i * 580, y = 440 + Math.sin(T * 1.6 + i * 2) * 14, right = solved && id === me.a, k = spr(u - i * .12, 2.4, .55), bad = badId === id && T - badT < .6;
      const hov = !solved && hit(id, x - 230, y - 200, 460, 420, () => answer(id)); if (k <= 0) return;
      c.save(); c.translate(x + (bad ? Math.sin(T * 60) * 12 : 0), y); c.scale(k * (hov ? 1.06 : 1), k * (hov ? 1.06 : 1)); c.globalAlpha = solved && !right ? .3 : 1;
      c.beginPath(); c.arc(0, 0, 196, 0, TAU); c.fillStyle = right ? 'rgba(184,242,39,.28)' : 'rgba(255,255,255,.08)'; c.fill(); c.setLineDash([26, 20]); c.lineDashOffset = -T * 30; c.strokeStyle = right ? C.lime : 'rgba(255,255,255,.5)'; c.lineWidth = right ? 12 : 6; c.stroke(); c.setLineDash([]);
      K.icon(c, id, 0, -6, id === 'kubik' ? .82 : 1, T + i, { face: right ? 'happy' : 'normal' }); txt(c, L('NAME')[id], 0, 232, 36, { max: 440 }); c.restore();
    });
  }
  function kindQ() {
    const me = q(), u = T - t0; space();
    c.save(); c.translate(960, 520 + Math.sin(T * 1.6) * 12); const k = spr(u, 2.4, .55); c.scale(k, k); c.beginPath(); c.arc(0, 0, 230, 0, TAU); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); K.icon(c, me.obj, 0, 0, me.obj === 'kubik' ? 1.05 : 1.5, T, { face: solved ? 'happy' : 'normal' }); c.restore();
    [['nat', ...L('kind')[0], 440, C.mint], ['art', ...L('kind')[1], 1480, C.orange]].forEach(([id, s, sub, x, col], i) => btn(id, s, x, 880, 640, 200, col, () => answer(id), { size: 80, sub, ss: 42, dim: solved && id !== me.a, ok: solved && id === me.a, off: solved, bad: badId === id && T - badT < .6, k: spr(u - .3 - i * .1, 2.5, .6) }));
  }
  function dedSide(mouth) {
    const me = q(); let bp = 0, said = 0;
    if (me.type === 'beep' && beepT > 0) for (let i = 0; i < me.n; i++) { const l = T - (beepT + i * .66); if (l >= 0) { said = i + 1; if (i > beepI) { beepI = i; sfx.beep(); } if (l < .4) bp = Math.max(bp, 1 - l / .4); } }
    K.ded(c, 560, 610 + Math.sin(T * 2) * 10, { s: 1.5, t: T, beep: bp, face: solved ? 'happy' : 'normal', mouth: bp > .2 ? bp : talk('ded') });
    if (bp > 0) txt(c, L('beep'), 820, 360, 120, { k: .6 + bp * .5, col: C.yellow, rot: -.1 });
    return said;
  }
  function beepQ() {
    const me = q(), u = T - t0; burst(c, T, ...BG[1], 560, 600); stars(40); dedSide();
    me.opts.forEach((v, i) => btn('n' + v, '' + v, 1250 + (i % 2) * 340, 470 + Math.floor(i / 2) * 230, 300, 190, [C.sky, C.lime, C.yellow, C.pink][i], () => answer(v), { size: 120, dim: solved && v !== me.n, ok: solved && v === me.n, off: solved, bad: badId === v && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
    if (!solved) { if (beepT < 0) txt(c, L('listen'), 1420, 920, 48, { font: F.txt, lw: 10 }); else btn('again', L('again'), 1420, 920, 460, 110, C.white, () => { startBeeps(.2); }, { size: 50, k: spr(T - beepT - me.n * .66, 2.6, .6) }); }
  }
  function pickQ() {
    const me = q(), u = T - t0; burst(c, T, ...BG[1], 560, 600); stars(40); dedSide();
    (lang === 'en' && me.en.opts || me.opts).forEach((s, i) => btn('p' + i, s, 1400, 440 + i * 190, 720, 150, [C.sky, C.lime, C.yellow][i], () => answer(i), { size: 80, dim: solved && i !== me.a, ok: solved && i === me.a, off: solved, bad: badId === i && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
  }
  function lineCard(id, x, y, k, o = {}) {
    if (k <= 0) return; c.save(); c.translate(x + (o.bad ? Math.sin(T * 60) * 12 : 0), y); c.scale(k, k); card(c, -160, -140, 320, 280, { col: o.col || C.white, r: 36 });
    c.save(); rr(c, -146, -126, 292, 196, 26); c.fillStyle = '#1b1456'; c.fill(); c.clip(); K.icon(c, CICON[id], 0, -28, .72, T, {}); c.restore(); txt(c, L('CARD')[id][lvl - 1], 0, 104, 44, { lw: 0, col: C.ink, max: 290 }); c.restore();
  }
  function lineQ() {
    const me = q(), u = T - t0, order = Q.filter(x => x.round === me.round).map(x => x.a), n = order.length, tray = TRAY[lvl], done = idx() + (solved ? 1 : 0);
    burst(c, T, ...BG[2], 960, 500); stars(40);
    const sx = i => 960 + (i - (n - 1) / 2) * (n === 4 ? 420 : 500), tx = j => 960 + (j - (tray.length - 1) / 2) * (n === 4 ? 420 : 500), SY = 440, TY = 790;
    c.beginPath(); c.moveTo(110, SY); c.lineTo(1790, SY); c.strokeStyle = C.ink; c.lineWidth = 26; c.lineCap = 'round'; c.stroke(); c.strokeStyle = C.yellow; c.lineWidth = 12; c.stroke();
    c.beginPath(); A.trace(c, [[1770, SY - 34], [1830, SY], [1770, SY + 34]]); c.fillStyle = C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke();
    txt(c, L('long'), sx(0), SY + 180, 34, { col: C.white }); txt(c, L('now'), sx(n - 1), SY + 180, 34, { col: C.white });
    order.forEach((id, i) => {
      const x = sx(i);
      if (i < done) { const fly = solved && i === done - 1 ? out((T - okT) / .5) : 1, j = tray.indexOf(id); lineCard(id, lerp(tx(j), x, fly), lerp(TY, SY, fly), 1, { col: C.lime }); }
      else { c.save(); c.translate(x, SY); rr(c, -160, -140, 320, 280, 36); c.fillStyle = 'rgba(23,19,43,.55)'; c.fill(); c.setLineDash([24, 18]); c.strokeStyle = i === done ? C.yellow : 'rgba(255,255,255,.6)'; c.lineWidth = i === done ? 10 : 6; c.stroke(); c.setLineDash([]); txt(c, '?', 0, 6, 150, { col: i === done ? C.yellow : C.white, k: i === done ? 1 + Math.sin(T * 5) * .06 : 1 }); c.restore(); }
    });
    tray.forEach((id, j) => { if (order.indexOf(id) < done) return; const x = tx(j), bad = badId === id && T - badT < .6, hov = !solved && hit(id, x - 160, TY - 140, 320, 280, () => answer(id)); lineCard(id, x, TY, spr(u - j * .08, 2.6, .6) * (hov ? 1.05 : 1), { bad }); });
  }
  function jobQ() {
    const me = q(), u = T - t0; burst(c, T, ...BG[3], 960, 460); stars(40);
    c.save(); c.translate(500, 540); const k = spr(u, 2.4, .5); c.scale(k, k); c.rotate(-.03); card(c, -230, -190, 460, 380, { r: 50 }); emo(c, me.emo, 0, 10 + Math.sin(T * 3) * 8, 230); c.restore();
    K.cupa(c, 1400, 540, { s: 1.05, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    JOB.forEach(([id, col], i, _, [s, sub] = L('JOB')[id]) => btn(id, s, 285 + i * 450, 925, 420, 170, col, () => answer(id), { size: 50, sub, ss: 32, dim: solved && id !== me.a, ok: solved && id === me.a, off: solved, bad: badId === id && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
  }
  function tfQ() {
    const me = q(), u = T - t0; burst(c, T, ...BG[4], 960, 520); stars(40);
    if (solved && me.a === 'T') for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(960, 380, 120 + i * 60 + ((T * 80) % 60), PI * 1.15, PI * 1.85); c.strokeStyle = C.lime; c.lineWidth = 14; c.lineCap = 'round'; c.globalAlpha = .7 - i * .2; c.stroke(); c.globalAlpha = 1; }
    K.kapi(c, 960, 600, { s: 1.08, t: T }); if (solved && me.a === 'F') K.glush(c, 960, 380, { s: .55, t: T });
    emo(c, '🙌', 480, 610 + Math.sin(T * 4) * 10, 170); emo(c, '🙅', 1440, 610 - Math.sin(T * 4) * 10, 170);
    [['T', ...L('tf')[0], 480, C.lime], ['F', ...L('tf')[1], 1440, C.pink]].forEach(([id, s, sub, x, col], i) => btn(id, s, x, 850, 680, 190, col, () => answer(id), { size: 84, sub, ss: 40, dim: solved && id !== me.a, ok: solved && id === me.a, off: solved, bad: badId === id && T - badT < .6, k: spr(u - .3 - i * .1, 2.5, .6) }));
  }
  function jamS() {
    const u = T - t0, f = Math.floor(T * 12); burst(c, T, '#2a2445', '#3a3360', 960, 520);
    c.save(); c.globalAlpha = .35; for (let i = 0; i < 260; i++) { c.fillStyle = rnd(i + f * 17) > .5 ? '#ffffff' : '#17132b'; c.fillRect(rnd(i * 3 + f) * W, rnd(i * 7 + f * 5) * H, 40 + rnd(i) * 90, 6); } c.restore();
    K.glush(c, 960, 520, { s: 1.45, t: T }); txt(c, L('shh'), 960 + Math.sin(T * 40) * 6, 200, 190, { k: spr(u, 3, .4), col: C.white, rot: -.04 });
    plate(L('jam'), 760, { size: 50, k: spr(u - .4, 2.6, .6), col: C.white });
    btn('next', L('rep'), 960, 960, 640, 140, C.yellow, () => unjam(), { size: 80, k: spr(u - .7, 2.6, .5) * (1 + Math.sin(T * 6) * .03) });
  }
  function star(x, y, r, on, k = 1) {
    if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.08); c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, d = i % 2 ? r * .46 : r; i ? c.lineTo(Math.cos(a) * d, Math.sin(a) * d) : c.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
    c.closePath(); c.lineJoin = 'round'; c.fillStyle = on ? C.yellow : '#4b4470'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = Math.max(4, r * .12); c.stroke(); c.restore();
  }
  function lockIcon(x, y, k, open) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-24, 2); c.lineTo(-24, -20); c.arc(0, -20, 24, PI, 0); c.lineTo(24, open ? -22 : 2); c.strokeStyle = C.ink; c.lineWidth = 20; c.stroke(); c.strokeStyle = '#d9dcec'; c.lineWidth = 9; c.stroke();
    rr(c, -40, -2, 80, 62, 14); c.fillStyle = C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(0, 22, 9, 0, TAU); c.fillStyle = C.ink; c.fill(); rr(c, -4, 24, 8, 20, 3); c.fill(); c.restore();
  }
  function mapS() {
    const u = T - t0, X = f => 260 + f * 350, Y = f => 530 + Math.sin(PI * f / 4) * 100, live = unlocked - (T < unlockT ? 1 : 0), passed = lvStar.filter(v => v > 0).length;
    space(); if (!unlockDone && T >= unlockT) { unlockDone = true; sfx.round(); }
    txt(c, L('map'), 960, 178, 96, { k: spr(u, 2.4, .45), col: C.yellow, max: 1100 }); txt(c, L('mapSub'), 960, 268, 44, { k: spr(u - .15, 2.4, .6), font: F.txt, col: '#cfd5ee', lw: 10, max: 1100 });
    c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) i ? c.lineTo(X(i / 10), Y(i / 10)) : c.moveTo(X(0), Y(0)); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 10; c.setLineDash([6, 28]); c.stroke(); c.setLineDash([]);
    if (live > 1) { c.beginPath(); for (let i = 0; i <= (live - 1) * 10; i++) i ? c.lineTo(X(i / 10), Y(i / 10)) : c.moveTo(X(0), Y(0)); c.strokeStyle = C.ink; c.lineWidth = 22; c.stroke(); c.strokeStyle = C.lime; c.lineWidth = 10; c.stroke(); }
    for (let i = 0; i < 5; i++) {
      const x = X(i), y = Y(i), open = i < live, done = lvStar[i] > 0, now = open && !done, bad = lockI === i && T - lockT < .5, pop = i === unlocked - 1 && T >= unlockT ? spr(T - unlockT, 3, .4) : 1;
      const hov = hit('lv' + i, x - 120, y - 120, 240, 240, () => startLevel(i)), k = spr(u - .2 - i * .08, 2.6, .55) * pop * (now ? 1 + Math.sin(T * 4) * .04 : 1) * (hov && open ? 1.06 : 1); if (k <= 0) continue;
      c.save(); c.translate(x + (bad ? Math.sin(T * 60) * 10 : 0), y); c.scale(k, k);
      if (now) { c.beginPath(); c.arc(0, 0, 122 + Math.sin(T * 4) * 6, 0, TAU); c.strokeStyle = 'rgba(255,209,46,.55)'; c.lineWidth = 10; c.stroke(); }
      c.beginPath(); c.arc(8, 12, 104, 0, TAU); c.fillStyle = C.ink; c.fill(); c.beginPath(); c.arc(0, 0, 104, 0, TAU); c.fillStyle = !open ? '#3a3360' : done ? C.lime : C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke();
      if (open) { c.beginPath(); c.arc(0, 0, 84, 0, TAU); c.strokeStyle = 'rgba(23,19,43,.22)'; c.lineWidth = 5; c.setLineDash([14, 12]); c.stroke(); c.setLineDash([]); txt(c, '' + (i + 1), 0, 4, 110, { lw: 0, col: C.ink }); } else lockIcon(0, -6, 1.15);
      c.restore();
      if (open) for (let j = 0; j < 3; j++) star(x - 60 + j * 60, y + 152, 25, lvStar[i] > j, k > 0 ? 1 : 0);
      wrap(ROUNDS[lang][i][0], F.big(28), 320).forEach((l, j) => txt(c, l, x, y + (open ? 212 : 160) + j * 36, 28, { col: open ? C.white : '#8d93b3', lw: 8 }));
      if (now) K.kubik(c, x, y - 235 + Math.sin(T * 2.4) * 10, 250, { t: T, face: 'happy', yaw: Math.sin(T * 1.1) * .4, mouth: talk('kubik') });
    }
    if (T - lockT < 2.2 && lockI >= 0) plate(L('lockMsg')(Math.min(lockI, live)), 905, { size: 48, col: C.yellow, k: spr(T - lockT, 2.6, .6) });
    else if (passed === 5) btn('next', L('toPatch'), 960, 965, 620, 120, C.lime, () => { sfx.pop(); say(); go('end'); sfx.win(); say('end'); }, { size: 56, k: spr(u - .6) });
  }
  function lvdoneS() {
    const u = T - t0, r = cur; burst(c, T, ...BG[r], 960, 440); stars(40);
    txt(c, r === 4 ? L('allDone') : L('done')(r + 1), 960, 200, 100, { k: spr(u, 2.4, .45), col: C.yellow, max: 1500, rot: -.02 });
    for (let j = 0; j < 3; j++) { const at = .5 + j * .35; if (lvStars > j && u > at && starI < j + 1) { starI = j + 1; tone(660 * 2 ** (j * 4 / 12), .3, { type: 'triangle', g: .22 }); } star(960 + (j - 1) * 235, 440 - (j === 1 ? 45 : 0), 96, lvStars > j, spr(u - at, 3, .4)); }
    if (crews === 1) txt(c, L('lvCharge')(lvGain), 960, 640, 76, { k: spr(u - 1.5, 2.6, .5), col: C.lime });
    else for (let i = 0; i < crews; i++) { const k = spr(u - 1.5 - i * .1, 2.6, .55); if (k <= 0) continue; c.save(); c.translate(960 + (i - (crews - 1) / 2) * 400, 640); c.scale(k, k); card(c, -180, -44, 360, 88, { col: CREW[i], r: 40 }); txt(c, names[i] + '  +' + lvS[r][i], 0, 3, 36, { lw: 0, col: C.ink, max: 320 }); c.restore(); }
    if (newOpen) { const k = spr(u - 1.9, 2.6, .5); if (k > 0) { lockIcon(960 - 420 * k, 780, 1.1 * k, true); txt(c, L('open')(r + 2), 1010, 782, 64, { k, col: C.white, max: 760 }); } }
    K.kapi(c, 250, 790, { s: .82, t: T, mouth: talk('kapi') }); K.kubik(c, 1670, 760 + Math.sin(T * 2.4) * 10, 420, { t: T, face: 'happy', yaw: -.3, roll: Math.sin(T * 5) * .1, mouth: talk('kubik') });
    confetti(c, u, W, H, 80); btn('next', r === 4 ? L('toPatch') : L('nextLv'), 960, 960, 760, 120, C.lime, leaveDone, { size: 56, k: spr(u - 1.7) });
    if (r < 4) btn('map', L('toMap'), 150, 62, 240, 72, C.white, doneToMap, { size: 28, r: 36, k: spr(u - 1.9) });
  }
  function patch(x, y, r, k) {
    if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.05 + Math.sin(T * 1.5) * .02);
    c.beginPath(); c.arc(10, 14, r, 0, TAU); c.fillStyle = C.ink; c.fill(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = C.orange; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(0, 0, r - 20, 0, TAU); c.strokeStyle = C.white; c.lineWidth = 5; c.setLineDash([16, 12]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(0, 0, r - 42, 0, TAU); c.fillStyle = '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 14; i++) { const a = rnd(i + 60) * TAU, d = rnd(i + 80) * (r - 70); c.fillStyle = i % 3 ? '#ffffff' : C.yellow; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 4, 0, TAU); c.fill(); }
    c.save(); c.beginPath(); c.arc(0, 0, r - 46, 0, TAU); c.clip(); K.ded(c, 46, 0, { s: r / 270 * .72, t: T, face: 'happy', beep: bump(T % 1.6, 0, .5, .12) }); c.restore();
    txt(c, L('t1'), 0, -r + 88, r * .14, { lw: 0, col: C.yellow }); txt(c, L('t2'), 0, r - 96, r * .19, { col: C.white, lw: r * .04, max: r * 1.25 }); c.restore();
  }
  function endS() {
    const u = T - t0, tot = score[0] + score[1] + score[2], p = crews === 1 ? score[0] / maxCharge : 0; space();
    patch(520, 530, 300, spr(u, 2, .5)); txt(c, L('patch'), 1290, 170, 84, { k: spr(u - .2, 2.4, .5), col: C.yellow, max: 1100 });
    if (crews === 1) {
      const rk = L('rk')[p >= .8 ? 0 : p >= .5 ? 1 : 2];
      txt(c, rk, 1290, 360, 96, { k: spr(u - .4, 2.4, .5), col: C.lime, max: 1100 }); txt(c, L('charge') + Math.round(p * 100 * out(u / 1.6)) + '%', 1290, 520, 110, { k: spr(u - .6, 2.4, .5), col: C.white });
      txt(c, L('first')(firsts, Q.length), 1290, 640, 52, { k: spr(u - .8, 2.4, .6), font: F.txt, col: '#cfd5ee' });
    } else {
      const best = Math.max(...score.slice(0, crews)), win = [...Array(crews).keys()].filter(i => score[i] === best);
      txt(c, win.length > 1 ? L('tie') : L('best') + names[win[0]], 1290, 320, 76, { k: spr(u - .4, 2.4, .5), col: C.lime, max: 1100 });
      for (let i = 0; i < crews; i++) { const y = 450 + i * 120, k = spr(u - .6 - i * .12, 2.5, .6); if (k <= 0) continue; c.save(); c.translate(1290, y); c.scale(k, k); card(c, -420, -50, 840, 100, { col: CREW[i], r: 40 }); txt(c, names[i], -380, 3, 50, { al: 'left', lw: 0, col: C.ink, max: 520 }); txt(c, '' + Math.round(score[i] * out(u / 1.6)), 380, 3, 64, { al: 'right', lw: 0, col: C.ink }); c.restore(); }
    }
    K.kubik(c, 1760, 800, 420, { t: T, face: 'happy', yaw: -.3 + Math.sin(T * 2) * .2, roll: Math.sin(T * 5) * .1, mouth: talk('kubik') }); confetti(c, u % 6, W, H, 90);
    btn('again', L('again'), 1290, 920, 560, 140, C.lime, () => { sfx.pop(); say(); go('start'); }, { size: 72, k: spr(u - 1) });
  }
  const TYPES = { sky: skyQ, kind: kindQ, beep: beepQ, pick: pickQ, line: lineQ, job: jobQ, tf: tfQ };
  const NEXT = { sky: [960, 965], kind: [960, 880], beep: [560, 960], pick: [560, 960], line: [960, 990], job: [960, 745], tf: [960, 1008] };
  function frame() {
    hits = []; c.globalAlpha = 1; c.setLineDash([]);
    if (phase === 'start') return startS(); if (phase === 'count') return countS(); if (phase === 'end') return endS(); if (phase === 'round') { roundS(); return hud(); } if (phase === 'map') { mapS(); return hud(); } if (phase === 'lvdone') { lvdoneS(); return hud(); }
    if (jam) { jamS(); return hud(); }
    c.save(); const e = T - badT; if (e < .4) c.translate(Math.sin(e * 70) * 14 * (1 - e / .4), 0); TYPES[q().type](); c.restore();
    const hint = tries > 0 && !solved;
    plate(qt(solved ? 'yes' : hint ? 'hint' : 'text'), 128, { col: solved ? C.lime : hint ? C.yellow : C.white, k: spr(T - (solved ? okT : hint ? badT : t0), 2.6, .65), max: hint ? 1280 : 1560, size: 54, x: hint ? 900 : 960 });
    if (hint) { K.ded(c, 1790, 215, { s: .5, t: T, mouth: talk('ded'), beep: bump((T - badT) % 1.2, 0, .4, .1) }); }
    hud();
    if (e < 1 && !solved) txt(c, no, 960, 560, 150, { k: spr(e, 3, .4) * (1 - seg(e, .8, 1)), col: C.red, rot: -.08, max: 1700 });
    if (solved) {
      const u = T - okT; confetti(c, u + .6, W, H, 60); txt(c, yes, 960, 500, 170, { k: spr(u, 3, .4) * (1 - seg(u, 1.1, 1.3)), col: C.yellow, rot: -.07, max: 1750 });
      txt(c, L('gain')(gain, jammed && crews === 1), 960, 670, 90, { k: spr(u - .2, 3, .45) * (1 - seg(u, 1.2, 1.4)), col: C.lime, max: 1500 });
      if (u > 1.5) { const [bx, by] = NEXT[q().type], small = q().type === 'tf' || q().type === 'kind'; btn('next', L('next'), bx, by, small ? 300 : 480, small ? 110 : 120, C.yellow, () => { sfx.pop(); next(); }, { size: small ? 46 : 64, k: spr(u - 1.5, 2.6, .5) }); }
    }
  }

  // ---------- input ----------
  const pt = e => { const r = cv.getBoundingClientRect(); ptr = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
  let greeted = false;
  cv.addEventListener('pointerdown', e => { pt(e); audio(); if (!greeted && phase === 'start') { greeted = true; say('start'); } const h = [...hits].reverse().find(o => o.fn && inside(ptr, o)); if (h) h.fn(); });
  cv.addEventListener('pointermove', e => { pt(e); cv.style.cursor = hits.some(h => h.fn && inside(ptr, h)) ? 'pointer' : 'default'; });
  addEventListener('keydown', e => {
    if (e.repeat) return;
    if (e.code === 'KeyF') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    if (e.code === 'KeyM') { mute = !mute; if (mute) say(); }
    if (e.code === 'Escape') { say(); if (phase === 'start' || phase === 'map' || phase === 'count') go('start'); else toMap(); }
    if (e.code === 'KeyU' && e.shiftKey && phase === 'map') { unlocked = 5; unlockT = -9; unlockDone = true; sfx.round(); }
    if (e.code === 'KeyN' && phase === 'start') for (let i = 0; i < 3; i++) { const s = prompt(L('crewName') + (i + 1), names[i]); if (s === null) break; if (s.trim()) { names[i] = s.trim().toUpperCase().slice(0, 14); custom = true; } }
    if (e.code === 'Space' || e.code === 'Enter') { audio(); const h = hits.find(o => o.id === 'next'); if (h) h.fn(); e.preventDefault(); }
  });

  // ---------- loop: lowers its own resolution on slow computers ----------
  let res = 1, slow = 0, prev = 0; const size = () => { cv.width = W * res; cv.height = H * res; }; size();
  function loop(ms) { const dt = ms - prev; prev = ms; T = ms / 1000; if (dt > 34 && dt < 400) slow++; else slow = Math.max(0, slow - .5); if (slow > 40 && res > .5) { res -= .25; slow = 0; size(); } c.setTransform(res, 0, 0, res, 0, 0); musicTick(); frame(); requestAnimationFrame(loop); }
  Promise.all(['900 40px Unbounded', '900 40px NunitoB'].map(f => document.fonts.load(f, 'Aя1'))).finally(() => { say('start'); requestAnimationFrame(loop); });
})();
