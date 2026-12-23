// "Сеанс 3. Сборка": check game for day 3 of the space week.
(function () {
  const A = window.ART, K = window.CH, { C, PI, TAU, clamp, lerp, sm, out, inn, seg, spr, bump, rnd, F, rr, card, txt, emo, burst, confetti } = A;
  const W = 1920, H = 1080, cv = document.getElementById('c'), c = cv.getContext('2d');
  const D = window.DATA, ROUNDS = D.ROUNDS, VOICE = window.VOICE || {};
  const STR = {
    ru: {
      doc: 'Сеанс 3. Сборка: игра-проверка про спутники', t1: 'СЕАНС 3', t2: 'СБОРКА', pt: 'ИНЖЕНЕР', names: ['ОРИОН', 'ВЕГА', 'СИРИУС'],
      YES: ['ДЫМ ВНУТРИ!', 'ЧИСТЫЙ ПРИЁМ!', 'СИГНАЛ ЕСТЬ!', 'СИГМА!', 'ИЗИ!', 'ХАРОШ!', 'ИНЖЕНЕР!'], NO: ['ПОМЕХИ!', 'ЦУП, У НАС УПС', 'ПОЧТИ!'],
      list: 'ОПИСЬ', IT: { frame: 'РАМА', boards: '3 ПЛАТЫ', batt: 'АККУМУЛЯТОР', wires: 'ПРОВОДА', ant: 'АНТЕННА' }, mem: 'ЗАПОМИНАЙ!', slam: 'ХЛОП!', mine: 'ЭТО МОЁ',
      goB: 'МОЖНО!', stopB: 'СТОП!', on: 'ВКЛ', off: 'ВЫКЛ', goWord: 'МОЖНО!', hush: 'ШШШ... ВКЛЮЧАЙ',
      pshik: 'ПШИК! ДЫМ ВЫШЕЛ', pwrOff: 'ПИТАНИЕ ВЫКЛЮЧЕНО', wireHelp: ['Перетащи провод к контакту', 'или нажми на провод, потом на контакт'],
      up: 'ВВЕРХ', down: 'ВНИЗ', GR: { t: 'ТЕМПЕРАТУРА', l: 'СВЕТ' },
      ST: { frame: 'РАМА', pboard: 'ПЛАТА ПИТАНИЯ', esp: 'ESP32', wires: 'ПРОВОДА ПИТАНИЯ', clip: 'ЧЕК-ЛИСТ', sw: 'ВКЛЮЧЕНИЕ' },
      ckT: 'ЧЕК-ЛИСТ', CK: { off: 'ПИТАНИЕ ВЫКЛЮЧЕНО?', polar: 'КРАСНЫЙ НА ПЛЮСЕ?', bare: 'ГОЛЫХ ПРОВОДОВ НЕТ?', metal: 'МЕТАЛЛА НА ПЛАТЕ НЕТ?', go: 'МЕНТОР СКАЗАЛ «МОЖНО»?' },
      ready: 'ГОТОВ!', fix: 'СТОП! ИСПРАВЬ', fixed: 'ИСПРАВИЛИ!', alive: 'Я ЖИВОЙ!',
      lv: ['1–2 КЛАСС', '3–4 КЛАСС'], all: ['ВЕСЬ КЛАСС', 'играем вместе'], c2: '2 ЭКИПАЖА', c3: '3 ЭКИПАЖА', and: ' и ',
      keys: 'F: на весь экран      M: звук      ПРОБЕЛ: дальше      N: имена экипажей      ESC: назад', crewName: 'Имя экипажа ',
      cnt: 'СЧИТАЕМ ХОРОМ!', cnt2: 'от 10 до 0', go: 'ПОЕХАЛИ!', skip: 'ПРОПУСТИТЬ', task: 'УРОВЕНЬ ', tune: 'НА СВЯЗЬ!', again: 'ЕЩЁ РАЗ',
      shh: 'ШШШ!', jam: 'Глушила спрятал вопрос. Кричим хором!', rep: 'ПОВТОРИ!',
      patch: 'НАШИВКА ПОЛУЧЕНА', rk: ['СИГНАЛ ОТЛИЧНЫЙ', 'СИГНАЛ ХОРОШИЙ', 'СИГНАЛ СЛАБЫЙ, НО ЕСТЬ'], charge: 'ЗАРЯД ', first: (a, b) => 'с первого раза: ' + a + ' из ' + b,
      tie: 'НИЧЬЯ! ВСЕ НА СВЯЗИ', best: 'ЛУЧШИЙ СИГНАЛ: ', orbit: 'УРОВЕНЬ ', next: 'ДАЛЬШЕ', gain: (g, dbl) => '+' + g + (dbl ? '  ДВОЙНОЙ ЗАРЯД' : g === 1 ? ' ЗАРЯД' : ' ЗАРЯДА'),
      map: 'КАРТА МИССИИ', mapSub: 'Пройди уровень, и откроется следующий', play: 'ИГРАТЬ', lockMsg: n => 'Сначала пройди уровень ' + n, done: n => 'УРОВЕНЬ ' + n + ' ПРОЙДЕН!', open: n => 'ОТКРЫТ УРОВЕНЬ ' + n,
      allDone: 'ВСЕ УРОВНИ ПРОЙДЕНЫ!', toMap: 'НА КАРТУ', nextLv: 'СЛЕДУЮЩИЙ УРОВЕНЬ', toPatch: 'ЗА НАШИВКОЙ!', lvCharge: g => '+' + g + ' к заряду', menu: 'МЕНЮ',
    },
    en: {
      doc: 'Session 3. Assembly: a check game about satellites', t1: 'SESSION 3', t2: 'ASSEMBLY', pt: 'ENGINEER', names: ['ORION', 'VEGA', 'SIRIUS'],
      YES: ['SMOKE STAYS IN!', 'LOUD AND CLEAR!', 'SIGNAL FOUND!', 'SIGMA!', 'EASY!', 'NICE ONE!', 'ENGINEER!'], NO: ['STATIC!', 'MISSION CONTROL, OOPS', 'ALMOST!'],
      list: 'PARTS LIST', IT: { frame: 'FRAME', boards: '3 BOARDS', batt: 'BATTERY', wires: 'WIRES', ant: 'ANTENNA' }, mem: 'REMEMBER!', slam: 'SNAP!', mine: "THAT'S MINE",
      goB: 'GO!', stopB: 'STOP!', on: 'ON', off: 'OFF', goWord: 'GO!', hush: 'SHHH... SWITCH IT ON',
      pshik: 'PSSHT! SMOKE IS OUT', pwrOff: 'POWER IS OFF', wireHelp: ['Drag a wire to a contact', 'or tap a wire, then a contact'],
      up: 'UP', down: 'DOWN', GR: { t: 'TEMPERATURE', l: 'LIGHT' },
      ST: { frame: 'FRAME', pboard: 'POWER BOARD', esp: 'ESP32', wires: 'POWER WIRES', clip: 'CHECKLIST', sw: 'SWITCH ON' },
      ckT: 'CHECKLIST', CK: { off: 'POWER OFF?', polar: 'RED ON PLUS?', bare: 'NO BARE WIRES?', metal: 'NO METAL ON THE BOARD?', go: 'MENTOR SAID GO?' },
      ready: 'READY!', fix: 'STOP! FIX IT', fixed: 'FIXED!', alive: "I'M ALIVE!",
      lv: ['GRADES 1–2', 'GRADES 3–4'], all: ['WHOLE CLASS', 'we play together'], c2: '2 CREWS', c3: '3 CREWS', and: ' and ',
      keys: 'F: full screen      M: sound      SPACE: next      N: crew names      ESC: back', crewName: 'Crew name ',
      cnt: 'COUNT TOGETHER!', cnt2: 'from 10 to 0', go: "LET'S GO!", skip: 'SKIP', task: 'LEVEL ', tune: 'TUNE IN!', again: 'AGAIN',
      shh: 'SHHH!', jam: 'Jammer hid the question. Shout together!', rep: 'SAY AGAIN!',
      patch: 'PATCH EARNED', rk: ['EXCELLENT SIGNAL', 'GOOD SIGNAL', 'WEAK SIGNAL, BUT IT IS THERE'], charge: 'CHARGE ', first: (a, b) => 'right on the first try: ' + a + ' of ' + b,
      tie: "IT'S A TIE! EVERYONE IS ONLINE", best: 'BEST SIGNAL: ', orbit: 'LEVEL ', next: 'NEXT', gain: (g, dbl) => '+' + g + (dbl ? '  DOUBLE CHARGE' : ' CHARGE'),
      map: 'MISSION MAP', mapSub: 'Finish a level and the next one opens', play: 'PLAY', lockMsg: n => 'Finish level ' + n + ' first', done: n => 'LEVEL ' + n + ' COMPLETE!', open: n => 'LEVEL ' + n + ' UNLOCKED',
      allDone: 'ALL LEVELS COMPLETE!', toMap: 'TO THE MAP', nextLv: 'NEXT LEVEL', toPatch: 'GET THE PATCH!', lvCharge: g => '+' + g + ' charge', menu: 'MENU',
    },
  };
  let lang = 'ru', custom = false; try { if (localStorage.getItem('sat_lang') === 'en') lang = 'en'; } catch (e) {}
  const L = k => STR[lang][k];
  const BG = [['#3a1f9f', '#4a2cc0'], ['#0b5d8f', '#1272ad'], ['#0d0a2c', '#1b1456'], ['#0f7a66', '#14917a'], ['#8a1f6b', '#a32a80']];
  const CREW = [C.orange, C.sky, C.lime];
  let T = 0, phase = 'start', lvl = 1, crews = 1, names = L('names').slice(), Q = [], qi = 0, score = [0, 0, 0], firsts = 0, t0 = 0, solved = false, okT = 0, tries = 0, badT = -9, badId = null,
    yes = '', no = '', hits = [], ptr = { x: -1, y: -1 }, mute = false, gain = 0, gainT = -9, jam = false, jammed = false, beepT = -1, beepI = -1, cnt0 = -1, tick = 99, maxCharge = 1;
  // levels: one level per round; a level opens when the one before it is finished
  let cur = 0, unlocked = 1, lvStar = [0, 0, 0, 0, 0], lvS = [], lvF = [], maxLv = [], lvGain = 0, lvStars = 0, newOpen = false, unlockT = -9, unlockDone = true, lockT = -9, lockI = -1, starI = 0, music = true;
  // day 3: the dragged wire, where each plug sits, the plug picked by a tap, the pending wiring check, the smoke puff
  let DT = 0, drag = null, moved = false, down = { x: 0, y: 0 }, plug = { red: null, black: null }, sel = null, checkT = 0, puffT = 0;
  const RN = () => (lvl === 1 ? D.ROUNDS1 : D.ROUNDS)[lang];
  window.GAME = { get s() { const me = Q[qi] || {}; return { lang, phase, cur, unlocked, passed: lvStar.filter(v => v > 0).length, music, qi, n: Q.length, id: me.id, type: me.type, a: me.a, mode: me.mode, lay: me.lay, solved, jam, score: [...score], tries, crews, lvl, firsts, plug: { ...plug }, active: me.type !== 'case' || caseActive(), puff: !!puffT }; }, hits: () => hits.map(h => ({ id: h.id, x: h.x, y: h.y, w: h.w, h: h.h })), wire: (p, i) => attach(p, i), pins: () => pins().map(([k, y]) => ({ k, x: PX, y })), home: () => HOME };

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
  let voice; const KQ = new Set(D.Q.filter(x => x.round === 4 && x.type === 'check').map(x => x.id)); const WHO = id => KQ.has(id) || id === 'count' || id === 'lvup' || id === 'locked' ? 'kapi' : /h$/.test(id) ? 'ded' : /y$/.test(id) || id === 'start' || id === 'end' || id === 'go' ? 'kubik' : 'cupa';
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
  function speakQ() { say(q().id); }
  function ask(i) { qi = i; solved = false; tries = 0; badT = -9; badId = null; jammed = false; drag = null; plug = { red: null, black: null }; sel = null; checkT = 0; puffT = 0; go('q'); if (q().glush) { jam = true; hiss(1); say('jam'); } else { jam = false; speakQ(); } }
  function unjam() { if (!jam) return; jam = false; jammed = true; t0 = T; sfx.pop(); speakQ(); }
  function begin(n) { crews = n; Q = D.Q.filter(x => !x.lv || x.lv === lvl); maxCharge = Q.reduce((s, x) => s + (x.glush && n === 1 ? 6 : 3), 0); cur = 0; unlocked = 1; lvStar = [0, 0, 0, 0, 0]; lvS = [0, 1, 2, 3, 4].map(() => [0, 0, 0]); lvF = [0, 0, 0, 0, 0]; maxLv = [0, 1, 2, 3, 4].map(r => Q.filter(x => x.round === r).reduce((s, x) => s + (x.glush && n === 1 ? 6 : 3), 0)); unlockT = -9; unlockDone = true; newOpen = false; score = [0, 0, 0]; firsts = 0; qi = 0; solved = false; jam = false; cnt0 = -1; tick = 99; go('count'); say('count', () => { if (phase === 'count' && cnt0 < 0) cnt0 = T + .2; }); }
  function toRound() { go('round'); sfx.round(); say('r' + q().round + (lvl === 1 && q().round === 3 ? 'a' : '')); }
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
    if (phase !== 'q' || solved || jam) return; const me = q(), right = id === me.a;
    if (right) { solved = true; okT = T; gain = (tries === 0 ? 3 : tries === 1 ? 2 : 1) * (jammed && crews === 1 ? 2 : 1); if (!tries) lvF[cur]++; lvS[cur][crew()] += gain; sumScore(); gainT = T;
      yes = me.type === 'tf' ? L(me.a === 'go' ? 'goB' : 'stopB') : me.type === 'check' ? L(me.a === 'ready' ? 'ready' : 'stopB') : me.type === 'wire' ? L('YES')[0] : L('YES')[1 + (qi * 3 + tries) % (L('YES').length - 1)]; sfx.ok(); say(me.id + 'y'); }
    else { tries++; badT = T; badId = id; no = L('NO')[(qi + tries) % L('NO').length]; sfx.no(); say(me.id + 'h'); }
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
    K.ded(c, 400, 520 + Math.sin(T * 2) * 10, { s: 1.0, t: T, mouth: talk('ded') }); K.kubik(c, 960, 530 + Math.sin(T * 2.4) * 12, 620, { t: T, face: 'happy', yaw: Math.sin(T * 1.1) * .4, roll: Math.sin(T * 1.7) * .08, mouth: talk('kubik') }); K.kapi(c, 1500, 500, { s: .82, t: T, mouth: talk('kapi') });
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
    txt(c, L('task') + (r + 1), 960, 220, 130, { k: spr(u, 2.5, .45), col: C.yellow, rot: -.03 }); txt(c, RN()[r][0], 960, 420, 130, { k: spr(u - .2, 2.4, .5), max: 1700 });
    txt(c, RN()[r][1], 960, 560, 58, { k: spr(u - .45, 2.4, .6), font: F.txt, max: 1700 });
    const x = lerp(-300, 470, out(u / 1.1)), y = 830;
    if (r === 0 || r === 4) K.kapi(c, x, y - 60, { s: .95, t: T, mouth: talk('kapi') }); if (r === 3) K.kubik(c, x, y, 560, { t: T, face: 'happy', yaw: -.3, roll: Math.sin(T * 3) * .08 });
    if (r === 1) K.cupa(c, x, y - 20, { s: .9, t: T, face: 'happy', mouth: talk('cupa') }); if (r === 2) { K.ded(c, x + 40, y + 30, { s: .9, t: T, mouth: talk('ded') }); K.part(c, 'smoke', x + 330, y - 60 + Math.sin(T * 3) * 10, .9, T, { face: 'happy' }); }
    if (u > .8) btn('next', L('tune'), 1350, 840, 620, 170, C.lime, () => { sfx.pop(); ask(qi); }, { size: 76, k: spr(u - .8) });
  }
  // ---------- shared drawings ----------
  const BLK = '#4a4466';
  // The board from the video: the magic smoke lives in the dark window.
  function board(x, y, s, o = {}) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
    K.box2(c, -190, -125, 380, 250, 22, C.mint, 10);
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-160, 92); c.lineTo(-70, 92); c.lineTo(-70, 106); c.moveTo(70, -104); c.lineTo(70, -92); c.lineTo(120, -92); c.stroke();
    for (const [a, b] of [[-166, -101], [166, 101], [-166, 101]]) K.el(c, a, b, 9, 9, C.yellow, 4);
    K.box2(c, -118, -80, 164, 160, 22, C.ink, 0); c.setLineDash([10, 10]); rr(c, -118, -80, 164, 160, 22); c.strokeStyle = C.white; c.lineWidth = 4; c.stroke(); c.setLineDash([]);
    if (o.smoke) K.part(c, 'smoke', -36, 4 + Math.sin(T * 3) * 4, .6, T, { face: o.smoke });
    K.box2(c, 72, -46, 96, 92, 18, C.ink, 6); c.fillStyle = c.strokeStyle = '#8dfff0'; c.lineWidth = 7;
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(120 + sx * 20, -12, 8, 0, TAU); c.fill(); }
    c.beginPath(); if (o.face === 'sad') c.arc(120, 30, 14, PI + .5, -.5); else c.arc(120, 10, 14, .5, PI - .5); c.stroke();
    K.part(c, 'led', 162, -98, .5, T, { on: o.led }); c.restore();
  }
  function sparks(x, y, r = 50) {
    const f = Math.floor(T * 10); c.save(); c.translate(x, y); c.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + f * .4, d = r * (.55 + rnd(i + f) * .6); c.beginPath(); c.moveTo(Math.cos(a) * r * .3, Math.sin(a) * r * .3); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); c.strokeStyle = C.ink; c.lineWidth = 12; c.stroke(); c.strokeStyle = C.yellow; c.lineWidth = 6; c.stroke(); }
    c.restore();
  }
  function wire(x0, y0, x1, y1, col, sag = 80) { c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(lerp(x0, x1, .35), y0 + sag, lerp(x0, x1, .65), y1 + sag, x1, y1); c.strokeStyle = C.ink; c.lineWidth = 24; c.stroke(); c.strokeStyle = col; c.lineWidth = 12; c.stroke(); }
  function pinDot(x, y, kd, r = 34, gold) {
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = gold ? C.yellow : kd === '+' ? C.red : kd === '-' ? BLK : C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = r * .24; c.stroke();
    if (gold || kd === 'd') return; c.fillStyle = C.white; c.fillRect(x - r * .5, y - r * .12, r, r * .24); if (kd === '+') c.fillRect(x - r * .12, y - r * .5, r * .24, r);
  }
  function bubble(s, x, y, col = C.white) {
    c.font = F.big(44); const w = c.measureText(s).width + 70; card(c, x - w / 2, y - 50, w, 100, { r: 42, col });
    c.beginPath(); A.trace(c, [[x - 26, y + 44], [x - 50, y + 92], [x + 14, y + 44]]); c.fillStyle = col; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke(); c.fillStyle = col; c.fillRect(x - 30, y + 34, 48, 12);
    txt(c, s, x, y + 2, 44, { lw: 0, col: C.ink });
  }

  // ---------- level 1: the Captain's parts list ----------
  // The case shows its parts, snaps shut and opens again with one part gone or one stranger inside.
  const ITEMS = ['frame', 'boards', 'batt', 'wires', 'ant'], PERM = [[0, 1, 2, 3, 4, 5], [2, 5, 0, 4, 1, 3], [4, 3, 5, 1, 0, 2], [1, 0, 4, 5, 3, 2], [5, 2, 3, 0, 4, 1], [3, 4, 1, 2, 5, 0]];
  const CASE = { x: 96, y: 368, cw: 330, ch: 214, g: 14, open: 3 };
  const caseActive = () => solved || tries > 0 || T - t0 > CASE.open + 1.7;
  function caseQ() {
    const me = q(), u = T - t0, { x: X, y: Y, cw, ch, g, open } = CASE, W2 = 3 * cw + 2 * g + 48, H2 = 2 * ch + g + 48, perm = PERM[idx() % 6], act = caseActive(), e = solved ? T - okT : -1;
    const cl = act ? 0 : clamp((u - open) / .4) * (1 - clamp((u - open - 1.2) / .4)), changed = act || u > open + .8, sh = cl > .95 ? Math.sin(T * 50) * 5 : 0, extra = me.mode === 'extra';
    burst(c, T, ...BG[0], 620, 600); stars(40);
    const cont = ITEMS.map(id => ({ id })).concat([{ id: null }]);
    if (changed) { if (extra) cont[5].id = me.a; else if (me.n) cont[1].n = solved ? 3 : me.n; else cont[ITEMS.indexOf(me.a)].gone = true; }
    const capX = 1585, capY = 968;
    c.save(); c.translate(sh, 0); c.lineJoin = 'round';
    c.beginPath(); A.trace(c, [[X + 30, Y + 8], [X + W2 - 30, Y + 8], [X + W2 - 84, Y - 46 + cl * 44], [X + 84, Y - 46 + cl * 44]]); c.fillStyle = '#2a2445'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke();
    card(c, X, Y, W2, H2, { col: C.ink, r: 34 });
    let fly3 = null;
    for (let i = 0; i < 6; i++) {
      const k = cont[perm[i]], x = X + 24 + (i % 3) * (cw + g), y = Y + 24 + Math.floor(i / 3) * (ch + g), cx = x + cw / 2, cy = y + ch / 2, bad = k.id && badId === k.id && T - badT < .6;
      const hov = extra && act && !solved && k.id && hit('cell_' + k.id, x, y, cw, ch, () => answer(k.id));
      rr(c, x, y, cw, ch, 22); c.fillStyle = hov ? '#5a5480' : '#3a3550'; c.fill();
      if (!k.id) continue; if (extra && solved && k.id === me.a) { fly3 = [cx, cy]; continue; }
      let s = .78; if (k.gone) { if (!solved) continue; s *= spr(e - .25, 2.6, .45); if (s <= 0) continue; }
      c.save(); c.translate(bad ? Math.sin(T * 60) * 10 : 0, 0); K.part(c, k.id, cx, cy, s * (hov ? 1.08 : 1), T, { n: k.n }); c.restore();
      if (solved && !extra && k.id === me.a) { rr(c, x + 5, y + 5, cw - 10, ch - 10, 18); c.strokeStyle = C.lime; c.lineWidth = 10; c.stroke(); }
    }
    if (cl > 0) { rr(c, X, Y, W2, H2 * cl, 34); c.fillStyle = '#2a2445'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke(); if (cl > .6) for (const lx of [X + 150, X + W2 - 210]) K.box2(c, lx, Y + H2 * cl - 46, 60, 34, 8, '#8f8aa8', 7); if (cl > .95) txt(c, L('slam'), X + W2 / 2, Y + H2 / 2, 130, { col: C.yellow, rot: -.06 }); }
    c.restore();
    if (!act && u < open) { const f = 1 - u / open; txt(c, L('mem'), X + 30, Y + H2 + 70, 54, { al: 'left', col: C.yellow }); K.box2(c, X + 610, Y + H2 + 52, 440, 36, 18, C.ink, 0); if (f > .03) K.box2(c, X + 616, Y + H2 + 58, 428 * f, 24, 12, C.yellow, 0); }
    // the list
    const lx = 1215, ly = 338, lw = 630, k0 = spr(u - .1, 2.4, .6);
    if (k0 > 0) {
      c.save(); c.translate(lx + lw / 2, ly + 250); c.scale(k0, k0); c.translate(-lx - lw / 2, -ly - 250); card(c, lx, ly, lw, 512, { r: 36 }); txt(c, L('list'), lx + lw / 2, ly + 52, 50, { lw: 0, col: C.violet });
      ITEMS.forEach((id, i) => {
        const y = ly + 98 + i * 80, live = !extra && act && !solved, bad = badId === id && T - badT < .6, hov = live && hit('row_' + id, lx + 18, y, lw - 36, 72, () => answer(id)), mine = solved && !extra && id === me.a;
        c.save(); c.translate(bad ? Math.sin(T * 60) * 10 : 0, 0); rr(c, lx + 18, y, lw - 36, 72, 20); c.fillStyle = mine ? C.lime : hov ? C.yellow : live ? '#e6e0ff' : '#f1eefc'; c.fill(); if (live || mine) { c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); }
        K.part(c, id, lx + 70, y + 36, .2, T, {}); txt(c, L('IT')[id], lx + 124, y + 38, 36, { al: 'left', lw: 0, col: C.ink, max: lw - 230 });
        const tick = extra || solved; rr(c, lx + lw - 84, y + 14, 44, 44, 10); c.fillStyle = tick ? C.lime : C.white; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); if (tick) txt(c, '✔', lx + lw - 62, y + 37, 34, { lw: 0, col: C.ink, font: F.txt }); c.restore();
      });
      c.restore();
    }
    const gotMand = extra && solved && me.a === 'mand' && e > .7;
    K.kapi(c, 1720, 968, { s: .4, t: T, mand: gotMand ? 1 : 0, mouth: talk('kapi') });
    if (fly3 && !gotMand) { const f = out(e / .7); K.part(c, me.a, lerp(fly3[0], capX, f), lerp(fly3[1], capY, f) - Math.sin(PI * f) * 160, lerp(.78, .42, f), T, {}); }
    if (extra && solved && me.a === 'mand') txt(c, L('mine'), 1470, 940, 50, { col: C.orange, rot: -.06, k: spr(e - .8, 3, .4) });
  }

  // ---------- level 2: go or stop ----------
  function scene(id) { // drawn around 0,0 inside 1080 x 420
    const sw = (x, y, on) => { K.part(c, 'sw', x, y, .95, T, { on }); txt(c, L(on ? 'on' : 'off'), x, y - 132, 36, { col: on ? C.lime : '#cfd5ee', lw: 9 }); };
    if (id === 'wire_on' || id === 'wire_off') {
      const on = id === 'wire_on'; sw(-390, 40, on); board(230, 10, .82, { smoke: on ? 'wow' : 'happy', led: on }); pinDot(230 - 190 * .82, -40, '+', 22); pinDot(230 - 190 * .82, 60, '-', 22);
      wire(-540, 215, 46, -36, C.red, 70); c.save(); c.translate(-14, 46); c.rotate(.95); K.part(c, 'hand', 0, 0, .72, T, { col: C.sky }); c.restore(); if (on) sparks(60, -40, 66);
    }
    if (id === 'edges') { board(0, 0, 1.05, { smoke: 'happy' }); for (const sx of [-1, 1]) { c.save(); c.translate(sx * 262, 16); c.rotate(-sx * PI / 2); K.part(c, 'hand', 0, 0, .92, T, { col: C.sky }); c.restore(); } }
    if (id === 'screw') { board(0, 6, 1.05, { smoke: 'wow' }); K.part(c, 'screw', 60, -96, 1.15, T); sparks(20, -84, 62); }
    if (id === 'smell') {
      board(0, 40, .98, { smoke: 'wow', face: 'sad' }); c.save(); c.globalAlpha = .3 + .15 * Math.sin(T * 7); K.el(c, 0, 40, 250, 170, C.red, 0); c.restore(); c.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const x0 = -150 + i * 100; c.beginPath(); for (let j = 0; j <= 12; j++) { const y = -90 - j * 9, x = x0 + Math.sin(j * .9 + T * 5 + i) * 16; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = C.ink; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#cfd5ee'; c.lineWidth = 8; c.stroke(); }
    }
    if (id === 'mentor' || id === 'sneak') {
      sw(-370, 30, false); K.part(c, 'finger', -360, 188 + Math.sin(T * 4) * 6, .8, T, { col: C.lime });
      if (id === 'mentor') { K.part(c, 'thumb', 230, 96, 1.35, T, { col: C.violet }); bubble(L('goWord'), 330, -130, C.lime); }
      else { K.glush(c, 250, 60, { s: .78, t: T }); bubble(L('hush'), 130, -150); }
    }
  }
  function tfQ() {
    const me = q(), u = T - t0, col = solved ? (me.a === 'go' ? C.lime : C.red) : C.white, k = spr(u, 2.4, .6); burst(c, T, ...BG[1], 960, 560); stars(40);
    K.kapi(c, 190, 640, { s: .62, t: T, mouth: talk('kapi') });
    if (k > 0) {
      c.save(); c.translate(1010, 548); c.scale(k, k); card(c, -560, -226, 1120, 452, { col: '#1b1456', r: 44 }); rr(c, -546, -212, 1092, 424, 32); c.strokeStyle = col; c.lineWidth = 10; c.stroke(); c.save(); rr(c, -541, -207, 1082, 414, 28); c.clip(); scene(me.sc); c.restore();
      if (solved) { const kk = spr(T - okT, 3, .4); c.save(); c.translate(0, -222); c.rotate(-.04); c.scale(kk, kk); card(c, -160, -56, 320, 112, { col, r: 30 }); txt(c, L(me.a === 'go' ? 'goB' : 'stopB'), 0, 3, 64, { lw: 0, col: me.a === 'go' ? C.ink : C.white }); c.restore(); }
      c.restore();
    }
    if (!solved) {
      btn('b_go', L('goB'), 640, 905, 560, 170, C.lime, () => answer('go'), { size: 84, bad: badId === 'go' && T - badT < .6, k: spr(u - .3, 2.5, .6) });
      btn('b_stop', L('stopB'), 1380, 905, 560, 170, C.red, () => answer('stop'), { size: 84, ink: C.white, bad: badId === 'stop' && T - badT < .6, k: spr(u - .38, 2.5, .6) });
    }
  }

  // ---------- level 3: don't let the smoke out ----------
  const PINS = { std: [['+', 520], ['-', 705]], swap: [['-', 520], ['+', 705]], four: [['d', 462, 'D2'], ['-', 572, 'GND'], ['d', 682, 'D4'], ['+', 792, '5V']] }, PX = 1047;
  const HOME = { red: [660, 525], black: [660, 715] }, SRC = { red: [396, 565], black: [396, 675] };
  const pins = () => PINS[q().lay];
  const plugAt = p => plug[p] !== null ? [PX - 40, pins()[plug[p]][1]] : drag === p ? [ptr.x, ptr.y] : HOME[p];
  function attach(p, i) { if (phase !== 'q' || solved || jam || puffT || q().type !== 'wire' || plug.red === i || plug.black === i) return; plug[p] = i; sel = null; sfx.pop(); if (plug.red !== null && plug.black !== null) checkT = T; }
  function dropPlug() { const p = drag; drag = null; if (!moved) return; let best = -1, bd = 130; pins().forEach((pn, i) => { const d = Math.hypot(ptr.x - PX, ptr.y - pn[1]); if (d < bd) { bd = d; best = i; } }); if (best >= 0) attach(p, best); else sel = null; }
  function wireQ() {
    const me = q(), u = T - t0, pn = pins(), four = me.lay === 'four'; burst(c, T, ...BG[2], 700, 620); stars(40);
    if (checkT && T - checkT > .55 && !solved) { checkT = 0; if (pn[plug.red][0] === '+' && pn[plug.black][0] === '-') answer('ok'); else { answer('bad'); no = L('pshik'); puffT = T; hiss(.5, .2); } }
    if (puffT && T - puffT > 1.7) { puffT = 0; plug = { red: null, black: null }; }
    const puff = puffT ? T - puffT : -1;
    board(1370, 615, 1.7, { smoke: solved ? 'happy' : puff >= 0 ? null : 'normal', led: solved, face: puff >= 0 ? 'sad' : 'ok' });
    if (puff >= 0) { c.save(); c.globalAlpha = 1 - clamp(puff / 1.6); K.part(c, 'smoke', 1310 + puff * 130, 620 - puff * 340, 1 + puff * .5, T, { face: 'wow' }); c.restore(); }
    K.part(c, 'batt', 300, 620, 1.5, T); K.part(c, 'sw', 150, 908, .4, T, { on: false }); txt(c, L('pwrOff'), 205, 908, 34, { al: 'left', col: '#cfd5ee', lw: 9 });
    pn.forEach(([kd, y, lab], i) => {
      const free = plug.red !== i && plug.black !== i, hov = !solved && free && hit('pin' + i, PX - 95, y - 52, 190, 104, () => { if (sel) attach(sel, i); });
      if (sel && free && !solved) { c.beginPath(); c.arc(PX, y, 48 + Math.sin(T * 6) * 5, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 6; c.stroke(); }
      pinDot(PX, y, kd, hov && sel ? 40 : 34, four);
      if (four) { const sg = kd !== 'd'; txt(c, lab, PX - (sg ? 96 : 48), y - 48, 40, { al: 'right', col: C.white, lw: 10 }); if (sg) pinDot(PX - 64, y - 48, kd, 20); }
    });
    for (const p of ['black', 'red']) {
      const [x, y] = plugAt(p), col = p === 'red' ? C.red : BLK, home = plug[p] === null && drag !== p; wire(SRC[p][0], SRC[p][1], x - 34, y, col, home ? 70 : 40);
      if (sel === p && home) { c.beginPath(); c.arc(x, y, 64 + Math.sin(T * 6) * 5, 0, TAU); c.strokeStyle = C.yellow; c.lineWidth = 8; c.stroke(); }
      K.box2(c, x - 40, y - 24, 62, 48, 12, col, 8); K.box2(c, x + 20, y - 12, 30, 24, 6, C.yellow, 6);
      if (!solved && puff < 0) hit('plug_' + p, x - 80, y - 60, 160, 120, () => { if (plug[p] !== null) { plug[p] = null; checkT = 0; } drag = p; moved = false; sel = p; });
    }
    c.beginPath(); c.arc(SRC.red[0], SRC.red[1], 14, 0, TAU); c.arc(SRC.black[0], SRC.black[1], 14, 0, TAU); c.fillStyle = C.ink; c.fill();
    if (!solved) L('wireHelp').forEach((s, i) => txt(c, s, 1370, 900 + i * 46, 36, { font: F.txt, col: '#cfd5ee', lw: 8, k: spr(u - .5, 2.6, .6) }));
  }

  // ---------- generic pick: a host and three wide buttons ----------
  function pickQ() {
    const me = q(), u = T - t0, opts = lang === 'en' ? me.en.opts : me.opts, h = me.host || 'cupa'; burst(c, T, ...BG[me.round], 480, 620); stars(40);
    if (h === 'ded') K.ded(c, 520, 620 + Math.sin(T * 2) * 10, { s: 1.4, t: T, face: solved ? 'happy' : 'normal', mouth: talk('ded') }); else K.cupa(c, 440, 620, { s: 1.05, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    opts.forEach((s, i) => btn('p' + i, s, 1340, 420 + i * 180, 1000, 146, [C.sky, C.lime, C.yellow][i], () => answer(i), { size: 54, dim: solved && i !== me.a, ok: solved && i === me.a, off: solved, bad: badId === i && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
  }

  // ---------- level 4, grades 1-2: where will the graph go ----------
  function gscene(id, e) { // around 0,0 inside 760 x 430
    const press = e < 0 ? Math.sin(T * 3) * 6 : 0;
    if (id === 'palm') { K.part(c, 'sens', 0, 70, 1.25, T); c.save(); c.translate(0, -66 + press); c.rotate(PI); K.part(c, 'hand', 0, 0, 1.15, T, { col: C.pink }); c.restore(); for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(sx * 150, 60, 40 + i * 30, sx > 0 ? -.7 : PI - .7, sx > 0 ? .7 : PI + .7); K.ink(c, 9, C.orange); } }
    if (id === 'bottle') { K.part(c, 'sens', -170, 60, 1.15, T); K.part(c, 'bottle', 190, 10 + press * .4, 1.5, T); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(190, 30, 110 + i * 34, PI - .5, PI + .5); K.ink(c, 9, C.sky); } }
    if (id === 'torch') { K.part(c, 'torch', -200, 30 + press * .4, 1.05, T); K.part(c, 'lsens', 220, 30, 1.2, T, {}); }
    if (id === 'cover') { K.part(c, 'lsens', 0, 70, 1.25, T, { dark: true }); c.save(); c.globalAlpha = .45; K.el(c, 0, 70, 190, 130, C.ink, 0); c.restore(); c.save(); c.translate(0, -60 + press); c.rotate(PI); K.part(c, 'hand', 0, 0, 1.15, T, { col: C.pink }); c.restore(); }
  }
  function graphQ() {
    const me = q(), u = T - t0, e = solved ? T - okT : -1, up = me.a === 'up'; burst(c, T, ...BG[3], 960, 560); stars(40);
    let k = spr(u, 2.4, .6); if (k > 0) { c.save(); c.translate(500, 555); c.scale(k, k); card(c, -400, -232, 800, 464, { col: '#1b1456', r: 44 }); c.save(); rr(c, -392, -224, 784, 448, 38); c.clip(); gscene(me.sc, e); c.restore(); c.restore(); }
    k = spr(u - .12, 2.4, .6); if (k > 0) {
      c.save(); c.translate(1400, 555); c.scale(k, k); card(c, -420, -232, 840, 464, { col: C.ink, r: 44 }); txt(c, L('GR')[me.kind], -384, -184, 42, { al: 'left', col: me.kind === 't' ? C.orange : C.yellow, lw: 0 });
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 5; i++) { c.moveTo(-380, -130 + i * 80); c.lineTo(380, -130 + i * 80); } for (let i = 0; i < 9; i++) { c.moveTo(-380 + i * 95, -140); c.lineTo(-380 + i * 95, 200); } c.stroke();
      const n = e < 0 ? 27 : 60, gy = i => { const f = i / 60; return 30 + Math.sin(i * 1.7 + T * 2) * 4 + (e < 0 ? 0 : (up ? -150 : 150) * sm(clamp((f - .45) / .5)) * out(e / 1.2)); };
      c.beginPath(); for (let i = 0; i <= n; i++) i ? c.lineTo(-380 + i / 60 * 760, gy(i)) : c.moveTo(-380, gy(0)); c.strokeStyle = C.lime; c.lineWidth = 10; c.lineCap = c.lineJoin = 'round'; c.stroke();
      const ex = -380 + n / 60 * 760, ey = gy(n); K.el(c, ex, ey, 14, 14, C.white, 6);
      if (e < 0) { c.save(); c.globalAlpha = .55 + .3 * Math.sin(T * 5); A.arrow(c, ex + 40, ey - 30, -.75, 170, { w: 26, col: C.white, lw: 10 }); A.arrow(c, ex + 40, ey + 30, .75, 170, { w: 26, col: C.white, lw: 10 }); c.restore(); txt(c, '?', ex + 250, ey, 130, { col: C.yellow, k: 1 + Math.sin(T * 5) * .06 }); }
      c.restore();
    }
    if (!solved) for (const [id, x, col, a] of [['up', 640, C.lime, -PI / 2], ['down', 1300, C.sky, PI / 2]]) {
      const kk = spr(u - .3, 2.5, .6); btn('b_' + id, L(id), x + 40, 915, 560, 164, col, () => answer(id), { size: 76, bad: badId === id && T - badT < .6, k: kk }); if (kk > 0) A.arrow(c, x - 190, 915 - Math.sin(a) * 46, a, 92, { w: 26, col: C.white, lw: 10 });
    }
  }

  // ---------- level 4, grades 3-4: what comes next ----------
  const STEPS = ['frame', 'pboard', 'esp', 'wires', 'clip', 'sw'], TRAY3 = ['clip', 'esp', 'sw', 'frame', 'wires', 'pboard'];
  function stepCard(id, x, y, w, h, k, o = {}) {
    if (k <= 0) return; c.save(); c.translate(x + (o.bad ? Math.sin(T * 60) * 12 : 0), y); c.scale(k, k); card(c, -w / 2, -h / 2, w, h, { col: o.col || C.white, r: 30 });
    c.save(); rr(c, -w / 2 + 12, -h / 2 + 12, w - 24, h - 80, 20); c.fillStyle = '#1b1456'; c.fill(); c.clip(); K.part(c, id, 0, -34, (h - 80) / 250, T, id === 'sw' ? { on: !!o.on } : {}); c.restore();
    const lab = L('ST')[id], two = lab.includes(' ') && lab.length > 9; if (two) lab.split(' ').forEach((l, i) => txt(c, l, 0, h / 2 - 52 + i * 26, 25, { lw: 0, col: C.ink, max: w - 26 })); else txt(c, lab, 0, h / 2 - 36, 30, { lw: 0, col: C.ink, max: w - 26 });
    c.restore();
  }
  function orderQ() {
    const me = q(), u = T - t0, done = idx(), X = j => 960 + (j - 2.5) * 298, sy = 452, ty = 872, e = solved ? T - okT : -1, last = me.a === 'clip'; burst(c, T, ...BG[3], 960, 520); stars(40);
    for (let j = 0; j < 6; j++) {
      const x = X(j), k = spr(u - j * .05, 2.6, .6); if (j < 5 && k > 0) A.arrow(c, x + 134, sy, 0, 30, { w: 16, lw: 8, col: j < done ? C.lime : C.yellow });
      if (j < done) { stepCard(STEPS[j], x, sy, 258, 222, 1, { col: C.lime }); continue; } if (k <= 0) continue;
      c.save(); c.translate(x, sy); c.scale(k, k); rr(c, -129, -111, 258, 222, 30); c.fillStyle = 'rgba(23,19,43,.5)'; c.fill(); c.setLineDash([22, 16]); if (j === done && !solved) c.lineDashOffset = -T * 24; c.strokeStyle = j === done ? C.yellow : 'rgba(255,255,255,.45)'; c.lineWidth = j === done ? 10 : 6; c.stroke(); c.setLineDash([]);
      if (j === done && !solved) txt(c, '?', 0, 6, 130, { col: C.yellow, k: 1 + Math.sin(T * 5) * .06 }); c.restore();
    }
    TRAY3.forEach((id, j) => {
      if (STEPS.indexOf(id) < done || solved && (id === me.a || last && id === 'sw')) return; const x = X(j), bad = badId === id && T - badT < .6, hov = !solved && hit('card_' + id, x - 129, ty - 105, 258, 210, () => answer(id));
      c.save(); if (solved) c.globalAlpha = .3; stepCard(id, x, ty, 258, 210, spr(u - .3 - j * .06, 2.6, .6) * (hov ? 1.05 : 1), { bad }); c.restore();
    });
    if (solved) { const f = out(e / .5); stepCard(me.a, lerp(X(TRAY3.indexOf(me.a)), X(done), f), lerp(ty, sy, f), 258, lerp(210, 222, f), 1, { col: C.lime });
      if (last) { const g = out((e - .7) / .5); stepCard('sw', lerp(X(TRAY3.indexOf('sw')), X(5), g), lerp(ty, sy, g), 258, lerp(210, 222, g), 1, { col: g >= 1 ? C.lime : C.white, on: g >= 1 }); } }
  }

  // ---------- level 5: Capybara's checklist ----------
  function ckPic(key, bad) { // around 0,0 inside 660 x 430
    if (key === 'off') { K.part(c, 'sw', 0, 30, 1.45, T, { on: false }); txt(c, L('off'), 0, -165, 54, { col: '#cfd5ee' }); }
    if (key === 'polar') { const bx = 160 - 190 * .78; K.part(c, 'batt', -235, 20, .95, T); board(160, 10, .78, { smoke: bad ? 'wow' : 'happy', face: bad ? 'sad' : 'ok' }); wire(-172, -24, bx - 16, bad ? 80 : -60, C.red, bad ? 20 : 34); wire(-172, 60, bx - 16, bad ? -60 : 80, BLK, bad ? -20 : 34); pinDot(bx, -60, '+', 26); pinDot(bx, 80, '-', 26); }
    if (key === 'bare') {
      wire(-320, 90, 320, 60, BLK, 50); wire(-320, -60, 320, -90, C.red, 60);
      if (bad) { c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, -28); c.quadraticCurveTo(0, -14, 70, -30); c.strokeStyle = C.ink; c.lineWidth = 30; c.stroke(); c.strokeStyle = '#ffb347'; c.lineWidth = 14; c.stroke();
        for (const [x, a] of [[-30, -1.1], [10, -1.6], [44, -.8], [-6, 1.2]]) { c.beginPath(); c.moveTo(x, -22); c.lineTo(x + Math.cos(a) * 46, -22 + Math.sin(a) * 46); c.strokeStyle = C.ink; c.lineWidth = 11; c.stroke(); c.strokeStyle = '#ffb347'; c.lineWidth = 5; c.stroke(); } sparks(0, -24, 40); }
    }
    if (key === 'metal') { board(0, 14, 1.1, { smoke: bad ? 'wow' : 'happy' }); if (bad) { K.part(c, 'screw', 64, -98, 1.2, T); sparks(22, -86, 56); } }
    if (key === 'go') {
      if (solved) { K.kubik(c, -120, 40 + Math.sin(T * 2.4) * 8, 430, { t: T, face: 'happy', yaw: Math.sin(T * 1.3) * .3 }); K.part(c, 'led', 190, 40, 1.6, T, { on: true }); txt(c, L('alive'), 110, -160, 60, { col: C.lime, rot: -.06, k: spr(T - okT - .2, 3, .4) }); }
      else { K.part(c, 'thumb', -150, 80, 1.5, T, { col: C.violet }); bubble(L('goWord'), 120, -110, C.lime); }
    }
  }
  function checkQ() {
    const me = q(), u = T - t0, keys = Q.filter(x => x.round === 4).map(x => x.ck), at = idx(), fixed = solved && me.a === 'stop' && T - okT > .6, lx = 370, ly = 322, lw = 700, rh = 80; burst(c, T, ...BG[4], 960, 560); stars(40);
    K.kapi(c, 190, 700, { s: .62, t: T, mand: 0, mouth: talk('kapi') });
    let k = spr(u, 2.4, .6); if (k > 0) {
      const h = 108 + keys.length * rh; c.save(); c.translate(lx + lw / 2, ly + h / 2); c.scale(k, k); c.translate(-lx - lw / 2, -ly - h / 2); card(c, lx, ly, lw, h, { r: 36 }); txt(c, L('ckT'), lx + lw / 2, ly + 52, 48, { lw: 0, col: C.violet });
      keys.forEach((kk, i) => { const y = ly + 94 + i * rh, cur = i === at, tick = i < at || cur && solved;
        if (cur) { rr(c, lx + 16, y, lw - 32, rh - 8, 20); c.fillStyle = solved ? C.lime : C.yellow; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); }
        rr(c, lx + 34, y + 13, 46, 46, 10); c.fillStyle = tick ? C.lime : C.white; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 6; c.stroke(); if (tick) txt(c, '✔', lx + 57, y + 37, 36, { lw: 0, col: C.ink, font: F.txt });
        txt(c, L('CK')[kk], lx + 100, y + 38, 33, { al: 'left', lw: 0, col: i > at ? '#8f8aa8' : C.ink, max: lw - 130 }); });
      c.restore();
    }
    k = spr(u - .1, 2.4, .6); if (k > 0) {
      c.save(); c.translate(1470, 558); c.scale(k, k); card(c, -350, -236, 700, 472, { col: '#1b1456', r: 44 }); rr(c, -336, -222, 672, 444, 32); c.strokeStyle = !solved ? C.white : me.a === 'ready' || fixed ? C.lime : C.red; c.lineWidth = 10; c.stroke();
      ckPic(me.ck, me.st === 'bad' && !fixed); if (fixed) txt(c, L('fixed'), 110, -172, 50, { col: C.lime, rot: .05, max: 420, k: spr(T - okT - .6, 3, .4) }); c.restore();
    }
    if (!solved) {
      btn('b_ready', L('ready'), 640, 928, 560, 160, C.lime, () => answer('ready'), { size: 78, bad: badId === 'ready' && T - badT < .6, k: spr(u - .3, 2.5, .6) });
      btn('b_stop', L('fix'), 1330, 928, 640, 160, C.red, () => answer('stop'), { size: 62, ink: C.white, bad: badId === 'stop' && T - badT < .6, k: spr(u - .38, 2.5, .6) });
    }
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
      wrap(RN()[i][0], F.big(28), 320).forEach((l, j) => txt(c, l, x, y + (open ? 212 : 160) + j * 36, 28, { col: open ? C.white : '#8d93b3', lw: 8 }));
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
    c.beginPath(); c.arc(10, 14, r, 0, TAU); c.fillStyle = C.ink; c.fill(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = C.lime; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(0, 0, r - 20, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 5; c.setLineDash([16, 12]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(0, 0, r - 42, 0, TAU); c.fillStyle = '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 14; i++) { const a = rnd(i + 60) * TAU, d = rnd(i + 80) * (r - 70); c.fillStyle = i % 3 ? '#ffffff' : C.yellow; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 4, 0, TAU); c.fill(); }
    board(0, r * .03, r / 330, { smoke: 'happy', led: true });
    txt(c, L('t1'), 0, -r + 92, r * .14, { lw: r * .035, col: C.yellow }); txt(c, L('pt'), 0, r - 96, r * .18, { col: C.white, lw: r * .04, max: r * 1.25 }); c.restore();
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
  const TYPES = { case: caseQ, tf: tfQ, wire: wireQ, pick: pickQ, graph: graphQ, order: orderQ, check: checkQ };
  const NEXT = { case: [629, 972], tf: [1010, 905], wire: [1370, 925], pick: [470, 965], graph: [960, 915], order: [960, 662], check: [985, 928] };
  function frame() {
    hits = []; c.globalAlpha = 1; c.setLineDash([]);
    if (phase === 'start') return startS(); if (phase === 'count') return countS(); if (phase === 'end') return endS(); if (phase === 'round') { roundS(); return hud(); } if (phase === 'map') { mapS(); return hud(); } if (phase === 'lvdone') { lvdoneS(); return hud(); }
    if (jam) { jamS(); return hud(); }
    const ty = q().type; c.save(); const e = T - badT; if (e < .4) c.translate(Math.sin(e * 70) * 14 * (1 - e / .4), 0); TYPES[ty](); c.restore();
    const hint = tries > 0 && !solved;
    plate(qt(solved ? 'yes' : hint ? 'hint' : 'text'), 128, { col: solved ? C.lime : hint ? C.yellow : C.white, k: spr(T - (solved ? okT : hint ? badT : t0), 2.6, .65), max: hint ? 1280 : 1560, size: 54, x: hint ? 900 : 960 });
    if (hint) { K.ded(c, 1790, 215, { s: .5, t: T, mouth: talk('ded'), beep: bump((T - badT) % 1.2, 0, .4, .1) }); }
    hud();
    if (e < 1.3 && !solved) txt(c, no, 960, 560, 150, { k: spr(e, 3, .4) * (1 - seg(e, 1.1, 1.3)), col: C.red, rot: -.08, max: 1700 });
    if (solved) {
      const u = T - okT; confetti(c, u + .6, W, H, 60); txt(c, yes, 960, 500, 170, { k: spr(u, 3, .4) * (1 - seg(u, 1.1, 1.3)), col: C.yellow, rot: -.07, max: 1750 });
      txt(c, L('gain')(gain, jammed && crews === 1), 960, 670, 90, { k: spr(u - .2, 3, .45) * (1 - seg(u, 1.2, 1.4)), col: C.lime, max: 1500 });
      if (u > 1.5) { const [bx, by] = NEXT[ty], small = ty === 'order'; btn('next', L('next'), bx, by, small ? 340 : 480, small ? 100 : 120, C.yellow, () => { sfx.pop(); next(); }, { size: small ? 46 : 64, k: spr(u - 1.5, 2.6, .5) }); }
    }
  }

  // ---------- input ----------
  const pt = e => { const r = cv.getBoundingClientRect(); ptr = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
  let greeted = false;
  cv.addEventListener('pointerdown', e => { pt(e); down = { ...ptr }; audio(); if (!greeted && phase === 'start') { greeted = true; say('start'); } const h = [...hits].reverse().find(o => o.fn && inside(ptr, o)); if (h) h.fn(); if (drag) { try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
  cv.addEventListener('pointermove', e => { pt(e); if (drag && Math.hypot(ptr.x - down.x, ptr.y - down.y) > 14) moved = true; cv.style.cursor = drag ? 'grabbing' : hits.some(h => h.fn && inside(ptr, h)) ? 'pointer' : 'default'; });
  cv.addEventListener('pointerup', e => { pt(e); if (drag) dropPlug(); }); cv.addEventListener('pointercancel', () => { drag = null; });
  addEventListener('keydown', e => {
    if (e.repeat) return;
    if (e.code === 'KeyF') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    if (e.code === 'KeyM') { mute = !mute; if (mute) say(); }
    if (e.code === 'Escape') { say(); drag = null; if (phase === 'start' || phase === 'map' || phase === 'count') go('start'); else toMap(); }
    if (e.code === 'KeyU' && e.shiftKey && phase === 'map') { unlocked = 5; unlockT = -9; unlockDone = true; sfx.round(); }
    if (e.code === 'KeyN' && phase === 'start') for (let i = 0; i < 3; i++) { const s = prompt(L('crewName') + (i + 1), names[i]); if (s === null) break; if (s.trim()) { names[i] = s.trim().toUpperCase().slice(0, 14); custom = true; } }
    if (e.code === 'Space' || e.code === 'Enter') { audio(); const h = hits.find(o => o.id === 'next'); if (h) h.fn(); e.preventDefault(); }
  });

  // ---------- loop: lowers its own resolution on slow computers ----------
  let res = 1, slow = 0, prev = 0; const size = () => { cv.width = W * res; cv.height = H * res; }; size();
  function loop(ms) { const dt = ms - prev; prev = ms; T = ms / 1000; DT = clamp(dt / 1000, 0, .05); if (dt > 34 && dt < 400) slow++; else slow = Math.max(0, slow - .5); if (slow > 40 && res > .5) { res -= .25; slow = 0; size(); } c.setTransform(res, 0, 0, res, 0, 0); musicTick(); frame(); requestAnimationFrame(loop); }
  Promise.all(['900 40px Unbounded', '900 40px NunitoB'].map(f => document.fonts.load(f, 'Aя1'))).finally(() => { say('start'); requestAnimationFrame(loop); });
})();
