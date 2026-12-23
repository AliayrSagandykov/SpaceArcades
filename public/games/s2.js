// "Сеанс 2. Орбита": check game for day 2 of the space week.
(function () {
  const A = window.ART, K = window.CH, { C, PI, TAU, clamp, lerp, sm, out, inn, seg, spr, bump, rnd, F, rr, card, txt, emo, burst, confetti } = A;
  const W = 1920, H = 1080, cv = document.getElementById('c'), c = cv.getContext('2d');
  const D = window.DATA, ROUNDS = D.ROUNDS, VOICE = window.VOICE || {};
  const STR = {
    ru: {
      doc: 'Сеанс 2. Орбита: игра-проверка про спутники', t1: 'СЕАНС 2', t2: 'ОРБИТА', names: ['ОРИОН', 'ВЕГА', 'СИРИУС'],
      YES: ['ОРБИТА!', 'ЧИСТЫЙ ПРИЁМ!', 'СИГНАЛ ЕСТЬ!', 'СИГМА!', 'ИЗИ!', 'ХАРОШ!', 'ПАДАЮ МИМО!'], NO: ['ПОМЕХИ!', 'МИМО ОРБИТЫ', 'ЦУП, У НАС УПС', 'ПОЧТИ!'],
      TH: { short: 'НЕДОЛЁТ! СИЛЬНЕЕ', long: 'ПЕРЕЛЁТ! СЛАБЕЕ', fell: 'УПАЛ! СИЛЬНЕЕ', away: 'УЛЕТЕЛ! СЛАБЕЕ', orbit: 'УЖЕ ОРБИТА! СЛАБЕЕ' },
      hit: 'ПОПАЛ!', pwr: 'СИЛА БРОСКА', weak: 'СЛАБО', strong: 'СИЛЬНО', fire: 'БРОСОК!', here: 'СЮДА', v8: 'ПОЧТИ 8 КМ В СЕКУНДУ',
      thHelp: ['Тяни снаряд назад и отпусти', 'или двигай ползунок и жми «Бросок»'],
      NAME: { car: 'МАШИНА', plane: 'САМОЛЁТ', kubik: 'КУБИК' }, city: ['АЛМАТЫ', 'АСТАНА'],
      HP: { bone: 'СКЕЛЕТ', heart: 'СЕРДЦЕ', brain: 'МОЗГ', eye: 'ЧУВСТВА', mouth: 'ГОЛОС', ear: 'УШИ' },
      SP: [{ frame: 'КОРПУС', batt: 'БАТАРЕЯ', comp: 'КОМПЬЮТЕР', sens: 'ДАТЧИКИ', radio: 'РАДИО', gs: 'ЦУПА' },
        { frame: 'КАРКАС', batt: 'ПЛАТА ПИТАНИЯ', comp: 'КОМПЬЮТЕР', sens: 'ДАТЧИКИ', radio: 'РАДИОМОДУЛЬ', gs: 'НАЗЕМНАЯ СТАНЦИЯ' }],
      order: 'ЗАКАЗ ЦУПЫ', add: '+ КУБИК', rem: 'УБРАТЬ', ready: 'ГОТОВО', cm10: '10 см', cubes: n => 'КУБИКОВ: ' + n, wait: 'Кубик за горизонтом. Ждём следующий виток…',
      lv: ['1–2 КЛАСС', '3–4 КЛАСС'], all: ['ВЕСЬ КЛАСС', 'играем вместе'], c2: '2 ЭКИПАЖА', c3: '3 ЭКИПАЖА', and: ' и ',
      keys: 'F: на весь экран      M: звук      ПРОБЕЛ: дальше      СТРЕЛКИ: сила броска      N: имена экипажей      ESC: назад', crewName: 'Имя экипажа ',
      cnt: 'СЧИТАЕМ ХОРОМ!', cnt2: 'от 10 до 0', go: 'ПОЕХАЛИ!', skip: 'ПРОПУСТИТЬ', task: 'УРОВЕНЬ ', tune: 'НА СВЯЗЬ!', again: 'ЕЩЁ РАЗ',
      shh: 'ШШШ!', jam: 'Глушила спрятал вопрос. Кричим хором!', rep: 'ПОВТОРИ!',
      patch: 'НАШИВКА ПОЛУЧЕНА', rk: ['СИГНАЛ ОТЛИЧНЫЙ', 'СИГНАЛ ХОРОШИЙ', 'СИГНАЛ СЛАБЫЙ, НО ЕСТЬ'], charge: 'ЗАРЯД ', first: (a, b) => 'с первого раза: ' + a + ' из ' + b,
      tie: 'НИЧЬЯ! ВСЕ НА СВЯЗИ', best: 'ЛУЧШИЙ СИГНАЛ: ', orbit: 'УРОВЕНЬ ', next: 'ДАЛЬШЕ', gain: (g, dbl) => '+' + g + (dbl ? '  ДВОЙНОЙ ЗАРЯД' : g === 1 ? ' ЗАРЯД' : ' ЗАРЯДА'),
      map: 'КАРТА МИССИИ', mapSub: 'Пройди уровень, и откроется следующий', play: 'ИГРАТЬ', lockMsg: n => 'Сначала пройди уровень ' + n, done: n => 'УРОВЕНЬ ' + n + ' ПРОЙДЕН!', open: n => 'ОТКРЫТ УРОВЕНЬ ' + n,
      allDone: 'ВСЕ УРОВНИ ПРОЙДЕНЫ!', toMap: 'НА КАРТУ', nextLv: 'СЛЕДУЮЩИЙ УРОВЕНЬ', toPatch: 'ЗА НАШИВКОЙ!', lvCharge: g => '+' + g + ' к заряду', menu: 'МЕНЮ',
    },
    en: {
      doc: 'Session 2. Orbit: a check game about satellites', t1: 'SESSION 2', t2: 'ORBIT', names: ['ORION', 'VEGA', 'SIRIUS'],
      YES: ['ORBIT!', 'LOUD AND CLEAR!', 'SIGNAL FOUND!', 'SIGMA!', 'EASY!', 'NICE ONE!', 'FALLING AROUND!'], NO: ['STATIC!', 'MISSED THE ORBIT', 'MISSION CONTROL, OOPS', 'ALMOST!'],
      TH: { short: 'TOO SHORT! HARDER', long: 'TOO FAR! SOFTER', fell: 'IT FELL! HARDER', away: 'FLEW AWAY! SOFTER', orbit: 'THAT IS AN ORBIT! SOFTER' },
      hit: 'ON TARGET!', pwr: 'THROW POWER', weak: 'SOFT', strong: 'HARD', fire: 'THROW!', here: 'HERE', v8: 'ALMOST 8 KM PER SECOND',
      thHelp: ['Pull the shot back and let go', 'or move the slider and press Throw'],
      NAME: { car: 'CAR', plane: 'PLANE', kubik: 'KUBIK' }, city: ['ALMATY', 'ASTANA'],
      HP: { bone: 'SKELETON', heart: 'HEART', brain: 'BRAIN', eye: 'SENSES', mouth: 'VOICE', ear: 'EARS' },
      SP: [{ frame: 'FRAME', batt: 'BATTERY', comp: 'COMPUTER', sens: 'SENSORS', radio: 'RADIO', gs: 'TSUPA' },
        { frame: 'FRAME', batt: 'POWER BOARD', comp: 'COMPUTER', sens: 'SENSORS', radio: 'RADIO MODULE', gs: 'GROUND STATION' }],
      order: "TSUPA'S ORDER", add: '+ CUBE', rem: 'REMOVE', ready: 'DONE', cm10: '10 cm', cubes: n => 'CUBES: ' + n, wait: 'Kubik is below the horizon. Waiting for the next pass...',
      lv: ['GRADES 1–2', 'GRADES 3–4'], all: ['WHOLE CLASS', 'we play together'], c2: '2 CREWS', c3: '3 CREWS', and: ' and ',
      keys: 'F: full screen      M: sound      SPACE: next      ARROWS: throw power      N: crew names      ESC: back', crewName: 'Crew name ',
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
  const BG = [['#0d0a2c', '#1b1456'], ['#3a1f9f', '#4a2cc0'], ['#0b5d8f', '#1272ad'], ['#0f7a66', '#14917a'], ['#8a1f6b', '#a32a80']];
  const CREW = [C.orange, C.sky, C.lime];
  let T = 0, phase = 'start', lvl = 1, crews = 1, names = L('names').slice(), Q = [], qi = 0, score = [0, 0, 0], firsts = 0, t0 = 0, solved = false, okT = 0, tries = 0, badT = -9, badId = null,
    yes = '', no = '', hits = [], ptr = { x: -1, y: -1 }, mute = false, gain = 0, gainT = -9, jam = false, jammed = false, beepT = -1, beepI = -1, cnt0 = -1, tick = 99, maxCharge = 1;
  // levels: one level per round; a level opens when the one before it is finished
  let cur = 0, unlocked = 1, lvStar = [0, 0, 0, 0, 0], lvS = [], lvF = [], maxLv = [], lvGain = 0, lvStars = 0, newOpen = false, unlockT = -9, unlockDone = true, lockT = -9, lockI = -1, starI = 0, music = true;
  // day 2: throw power, the flying shot, slingshot or gauge drag, throws made on this question, cubes stacked
  let DT = 0, warp = 1, pw = .2, fly = null, drag = null, moved = false, shots = [], stack = 0, addT = -9;
  window.GAME = { get s() { const me = Q[qi] || {}; return { lang, phase, cur, unlocked, passed: lvStar.filter(v => v > 0).length, music, qi, n: Q.length, id: me.id, type: me.type, a: me.a, goal: me.goal, solved, jam, score: [...score], tries, crews, lvl, firsts, pw, flying: !!fly, stack }; }, hits: () => hits.map(h => ({ id: h.id, x: h.x, y: h.y, w: h.w, h: h.h })), zone: g => ZONE[g], th: () => TH, throwAt: p => { pw = p; launch(); }, set warp(v) { warp = v; } };

  // ---------- sound ----------
  let ac; const audio = () => { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(f, d, o = {}) { if (mute || !ac) return; const t = ac.currentTime + (o.at || 0), g = ac.createGain(), s = ac.createOscillator(); s.type = o.type || 'square'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(o.g || .08, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(ac.destination); s.start(t); s.stop(t + d + .02); }
  function hiss(d = .8, g = .14) { if (mute || !ac) return; const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), gn = ac.createGain(); s.buffer = b; gn.gain.value = g; s.connect(gn); gn.connect(ac.destination); s.start(); }
  const sfx = { pop: () => tone(420, .12, { to: 900, type: 'sine', g: .2 }), ok: () => [659, 880, 1047, 1319].forEach((f, i) => tone(f, .2, { at: i * .07, type: 'triangle', g: .14 })), no: () => [300, 250, 200].forEach((f, i) => tone(f, .2, { at: i * .13, type: 'sawtooth', g: .08 })),
    win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, .3, { at: i * .12, type: 'triangle', g: .14 })), round: () => [392, 523, 784].forEach((f, i) => tone(f, .25, { at: i * .1, type: 'triangle', g: .14 })),
    beep: () => tone(1000, .2, { type: 'sine', g: .3 }), tick: z => tone(z ? 1040 : 520, z ? .6 : .14, { type: 'triangle', g: .2 }) };
  sfx.whoosh = () => tone(280, .4, { to: 1300, type: 'sine', g: .16 }); sfx.thud = () => tone(170, .22, { to: 55, type: 'sine', g: .3 });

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
  function speakQ() { say(q().id); }
  function ask(i) { qi = i; solved = false; tries = 0; badT = -9; badId = null; jammed = false; fly = null; drag = null; shots = []; stack = 0; pw = .2; go('q'); if (q().glush) { jam = true; hiss(1); say('jam'); } else { jam = false; speakQ(); } }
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
    if (phase !== 'q' || solved || jam) return; const me = q(), right = id === me.a;
    if (right) { solved = true; okT = T; gain = (tries === 0 ? 3 : tries === 1 ? 2 : 1) * (jammed && crews === 1 ? 2 : 1); if (!tries) lvF[cur]++; lvS[cur][crew()] += gain; sumScore(); gainT = T; yes = me.type === 'throw' ? (me.goal === 'orbit' ? L('YES')[0] : L('hit')) : L('YES')[(qi * 3 + tries) % L('YES').length]; sfx.ok(); say(me.id + 'y'); }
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
    K.kapi(c, 420, 500, { s: .82, t: T, mouth: talk('kapi') }); K.kubik(c, 960, 530 + Math.sin(T * 2.4) * 12, 620, { t: T, face: 'happy', yaw: Math.sin(T * 1.1) * .4, roll: Math.sin(T * 1.7) * .08, mouth: talk('kubik') }); K.cupa(c, 1500, 540, { s: .74, t: T });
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
    if (r === 0) K.kapi(c, x, y - 60, { s: .95, t: T, mouth: talk('kapi') }); if (r === 1 || r === 4) K.kubik(c, x, y, 560, { t: T, face: 'happy', yaw: -.3, roll: Math.sin(T * 3) * .08 });
    if (r === 2) K.cupa(c, x, y - 20, { s: .9, t: T, face: 'happy', mouth: talk('cupa') }); if (r === 3) { cube(x, y + 190, 150); cube(x, y + 40, 150, { face: 1 }); }
    if (u > .8) btn('next', L('tune'), 1350, 840, 620, 170, C.lime, () => { sfx.pop(); ask(qi); }, { size: 76, k: spr(u - .8) });
  }
  // ---------- level 1: throws ----------
  // A toy Newton's cannon. The Earth pulls with 1/r², the throw is horizontal from the mountain top.
  // Too soft: the shot falls. Just right: it keeps falling around the Earth. Too hard: it leaves.
  const TH = { cx: 600, cy: 655, R: 200, r0: 270, hm: 32, per: 4.6, pull: 290 }; TH.vc = TAU * TH.r0 / TH.per; TH.gm = TH.vc * TH.vc * TH.r0; TH.out = TH.r0 * 1.5;
  // gauge position -> launch speed in orbital speeds. The knots sit on the borders between outcomes, so every target gets a fair share of the gauge.
  const KNOT = [[0, .1], [.12, .3804], [.3, .7092], [.4, .8232], [.57, .9224], [.78, 1.0954], [1, 1.45]];
  const pv = p => { p = clamp(p); let i = 1; while (i < KNOT.length - 1 && p > KNOT[i][0]) i++; const [a, va] = KNOT[i - 1], [b, vb] = KNOT[i]; return TH.vc * lerp(va, vb, (p - a) / (b - a)); };
  const GOAL = { near: [20, 50], far: [75, 200] }; // flag zones, in degrees along the ground from the mountain
  const body = p => ({ x: 0, y: -TH.r0, vx: pv(p), vy: 0, th: 0, pa: -PI / 2 });
  function thStep(b, dt) {
    let r = Math.hypot(b.x, b.y), a = -TH.gm / (r * r * r); b.vx += a * b.x * dt / 2; b.vy += a * b.y * dt / 2; b.x += b.vx * dt; b.y += b.vy * dt;
    r = Math.hypot(b.x, b.y); a = -TH.gm / (r * r * r); b.vx += a * b.x * dt / 2; b.vy += a * b.y * dt / 2;
    const an = Math.atan2(b.y, b.x); let d = an - b.pa; if (d > PI) d -= TAU; if (d < -PI) d += TAU; b.th += d; b.pa = an;
    let gr = TH.R; if (b.th > PI) { const off = Math.abs(TAU - b.th) * 180 / PI; if (off < 13) gr = TH.R + TH.hm * (1 - off / 13); }
    return r <= gr ? 'land' : r > TH.out ? 'away' : b.th >= TAU ? 'orbit' : '';
  }
  function judge(goal, res, th) {
    if (goal === 'orbit') return res === 'orbit' ? 'ok' : res === 'away' ? 'away' : 'fell';
    if (res !== 'land') return res; const d = th * 180 / PI; return d < GOAL[goal][0] ? 'short' : d > GOAL[goal][1] ? 'long' : 'ok';
  }
  const ZONE = {}; { const raw = []; for (let i = 0; i <= 200; i++) { const b = body(i / 200); let s = ''; for (let k = 0; k < 9600 && !s; k++) s = thStep(b, 1 / 240); raw.push([s || 'away', b.th]); }
    for (const g of ['near', 'far', 'orbit']) { let a = -1, z = -1; raw.forEach(([s, th], i) => { if (judge(g, s, th) === 'ok') { if (a < 0) a = i / 200; z = i / 200; } }); ZONE[g] = [a, z]; } }
  function launch() { if (phase !== 'q' || solved || jam || q().type !== 'throw' || fly) return; audio(); fly = { b: body(pw), trail: [], res: '', n: 0, p: pw, end: 0 }; sfx.whoosh(); }
  function flyTick() {
    if (!fly) return; const me = q(); let left = DT * warp;
    while (left > 1e-6 && fly.res !== 'land') {
      const h = Math.min(left, 1 / 240); left -= h; const s = thStep(fly.b, h); if (++fly.n % 5 === 0) fly.trail.push([fly.b.x, fly.b.y]);
      if (!fly.res && s) { fly.res = s; fly.end = T; const v = judge(me.goal, s, fly.b.th); shots.push({ p: fly.p, ok: v === 'ok' }); if (s === 'land') sfx.thud(); if (v === 'ok') answer('ok'); else { answer(v); no = L('TH')[v]; } }
    }
    if (fly.trail.length > 420) fly.trail.splice(0, fly.trail.length - 420);
    if (fly.res && !solved && T - fly.end > 1.4) fly = null; // a miss: the shot is back in the slingshot
  }
  function mandarin(x, y, rot = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.arc(0, 0, 20, 0, TAU); c.fillStyle = '#ff9a1f'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.ellipse(7, -21, 10, 5, -.5, 0, TAU); c.fillStyle = C.mint; c.fill(); c.lineWidth = 3; c.stroke(); c.restore();
  }
  function flag(deg, col) {
    const an = (deg - 90) * PI / 180; c.save(); c.translate(TH.cx + Math.cos(an) * TH.R, TH.cy + Math.sin(an) * TH.R); c.rotate(an + PI / 2); c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -80); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke(); c.strokeStyle = C.white; c.lineWidth = 4; c.stroke();
    c.beginPath(); A.trace(c, [[2, -80], [58, -63 + Math.sin(T * 5) * 3], [2, -46]]); c.fillStyle = col; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); c.restore();
  }
  function planet() {
    const { cx, cy, R, hm } = TH, b0 = -PI / 2 - .25, b1 = -PI / 2 + .25;
    c.beginPath(); c.arc(cx, cy, R + 13, 0, TAU); c.strokeStyle = 'rgba(92,200,255,.35)'; c.lineWidth = 16; c.stroke(); c.lineJoin = 'round';
    c.beginPath(); A.trace(c, [[cx + Math.cos(b0) * (R - 8), cy + Math.sin(b0) * (R - 8)], [cx, cy - R - hm], [cx + Math.cos(b1) * (R - 8), cy + Math.sin(b1) * (R - 8)]]); c.fillStyle = '#8459ff'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
    c.beginPath(); A.trace(c, [[cx - 11, cy - R - hm + 16], [cx, cy - R - hm + 2], [cx + 11, cy - R - hm + 16]]); c.fillStyle = C.white; c.fill();
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fillStyle = C.blue; c.fill(); c.clip();
    [[-62, -74, 64, 40, .5], [74, 34, 50, 72, -.3], [-54, 92, 62, 34, .2], [104, -92, 36, 24, .8]].forEach(([x, y, a, b, r]) => { c.beginPath(); c.ellipse(cx + x * 1.25, cy + y * 1.25, a * 1.25, b * 1.25, r, 0, TAU); c.fillStyle = C.mint; c.fill(); });
    [[-4, -6, 30, 13], [22, 4, 24, 11], [-96, 22, 20, 9]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(cx + x * 1.25, cy + y * 1.25, a * 1.25, b * 1.25, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill(); });
    c.restore(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
  }
  const GA = { x: 1170, y: 450, w: 640 };
  function dragMove() {
    if (drag === 's') { const dx = TH.cx - ptr.x, dy = ptr.y - (TH.cy - TH.r0); if (Math.hypot(dx, dy) > 12) moved = true; pw = dx > 0 ? clamp(Math.hypot(dx, dy) / TH.pull, .02, 1) : .02; }
    if (drag === 'g') pw = clamp((ptr.x - GA.x) / GA.w, .02, 1);
  }
  function throwQ() {
    const me = q(), u = T - t0, { cx, cy, R, r0, hm } = TH, lx = cx, ly = cy - r0, zone = GOAL[me.goal]; flyTick(); space('#0d0a2c', '#2a1a6b', 0);
    if (me.goal === 'orbit') { c.beginPath(); c.arc(cx, cy, r0, 0, TAU); c.strokeStyle = solved ? 'rgba(184,242,39,.5)' : 'rgba(255,255,255,.22)'; c.lineWidth = 6; c.setLineDash([6, 20]); c.lineDashOffset = -T * 24; c.stroke(); c.setLineDash([]); }
    if (zone) { const a0 = (zone[0] - 90) * PI / 180, a1 = (zone[1] - 90) * PI / 180; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, R + 6, a0, a1); c.strokeStyle = C.ink; c.lineWidth = 30; c.stroke(); c.strokeStyle = solved ? C.lime : C.yellow; c.lineWidth = 16; c.stroke(); }
    planet(); if (zone) flag((zone[0] + Math.min(zone[1], 170)) / 2, solved ? C.lime : C.yellow);
    K.kapi(c, cx - 74, cy - R - 52, { s: .27, t: T, mand: 0, mouth: talk('kapi') });
    // slingshot: the fork stands on the peak, the pouch is the launch point
    const aim = !fly, px = lx - (aim ? pw * 112 : 0), py = ly + (aim ? pw * 44 : 0), pk = cy - R - hm; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(cx, pk + 4); c.lineTo(cx, pk - 6); c.moveTo(cx - 19, ly - 12); c.quadraticCurveTo(cx - 18, pk - 4, cx, pk - 6); c.quadraticCurveTo(cx + 18, pk - 4, cx + 19, ly - 12); c.strokeStyle = C.ink; c.lineWidth = 17; c.stroke(); c.strokeStyle = '#c98a4b'; c.lineWidth = 8; c.stroke();
    c.beginPath(); c.moveTo(cx - 19, ly - 10); c.lineTo(px, py); c.lineTo(cx + 19, ly - 10); c.strokeStyle = C.ink; c.lineWidth = 9; c.stroke(); c.strokeStyle = C.pink; c.lineWidth = 5; c.stroke();
    const shot = (x, y, st) => me.obj === 'kubik' ? K.kubik(c, x, y + 6, 225, { t: T, face: st, yaw: .5 + Math.sin(T * 2) * .25, roll: Math.sin(T * 3) * .12 }) : mandarin(x, y, T * 5);
    if (aim) { shot(px, py, 'normal'); if (!solved) hit('sling', lx - 400, ly - 170, 520, 340, () => { drag = 's'; moved = false; }); if (drag === 's' && pw > .04) { c.save(); c.globalAlpha = .5; c.setLineDash([4, 16]); c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + 70 + pw * 220, ly); c.strokeStyle = C.white; c.lineWidth = 6; c.stroke(); c.restore(); } }
    else {
      c.fillStyle = 'rgba(255,255,255,.75)'; fly.trail.forEach(([x, y], i) => { if (i % 2) return; c.beginPath(); c.arc(cx + x, cy + y, 4, 0, TAU); c.fill(); });
      const bx = cx + fly.b.x, by = cy + fly.b.y, bad = fly.res && !solved;
      if (fly.res === 'land' && bad) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3, d = 22 + Math.min(1, (T - fly.end) * 4) * 18; c.beginPath(); c.moveTo(bx + Math.cos(a) * 28, by + Math.sin(a) * 28); c.lineTo(bx + Math.cos(a) * (28 + d), by + Math.sin(a) * (28 + d)); c.strokeStyle = C.yellow; c.lineWidth = 6; c.stroke(); }
      shot(bx, by, solved ? 'happy' : bad ? 'sad' : 'wow');
    }
    // power gauge
    const { x: gx, y: gy, w: gw } = GA, k = spr(u - .15, 2.6, .6); if (k <= 0) return;
    txt(c, L('pwr'), gx + gw / 2, 352, 62, { col: C.white, k });
    card(c, gx - 16, gy - 16, gw + 32, 102, { col: C.ink, r: 51, sh: 0, lw: 0 });
    const g = c.createLinearGradient(gx, 0, gx + gw, 0); g.addColorStop(0, C.lime); g.addColorStop(.45, C.yellow); g.addColorStop(.75, C.orange); g.addColorStop(1, C.red); rr(c, gx, gy, gw, 70, 35); c.fillStyle = g; c.fill();
    if (!solved && tries >= (lvl === 1 ? 1 : 2)) { const [a, b] = ZONE[me.goal], x0 = gx + a * gw - 6, x1 = gx + b * gw + 6, pls = .5 + .5 * Math.sin(T * 6); rr(c, x0, gy - 8, x1 - x0, 86, 20); c.strokeStyle = C.white; c.lineWidth = 8; c.setLineDash([14, 10]); c.lineDashOffset = -T * 30; c.stroke(); c.setLineDash([]); txt(c, L('here'), (x0 + x1) / 2, gy - 44 - pls * 6, 34, { col: C.white }); }
    shots.forEach(s => txt(c, s.ok ? '✔' : '✖', gx + s.p * gw, gy + 104, 40, { col: s.ok ? C.lime : C.red, font: F.txt, lw: 8 }));
    txt(c, L('weak'), gx + 60, gy + 150, 30, { col: C.lime, lw: 8 }); txt(c, L('strong'), gx + gw - 70, gy + 150, 30, { col: C.orange, lw: 8 });
    const hx = gx + pw * gw; c.beginPath(); c.arc(hx + 5, gy + 41, 46, 0, TAU); c.fillStyle = C.ink; c.fill(); c.beginPath(); c.arc(hx, gy + 35, 46, 0, TAU); c.fillStyle = C.white; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke(); c.beginPath(); c.arc(hx, gy + 35, 16, 0, TAU); c.fillStyle = C.orange; c.fill();
    if (!solved) {
      hit('gauge', gx - 50, gy - 30, gw + 100, 130, () => { if (!fly) { drag = 'g'; dragMove(); } });
      btn('next', L('fire'), gx + gw / 2, 760, 520, 150, C.lime, launch, { size: 76, dim: !!fly, off: !!fly, k: spr(u - .4, 2.6, .5) });
      L('thHelp').forEach((s, i) => txt(c, s, gx + gw / 2, 900 + i * 46, 36, { font: F.txt, col: '#cfd5ee', lw: 8 }));
    } else if (me.goal === 'orbit') txt(c, L('v8'), gx + gw / 2, 920, 46, { col: C.lime, k: spr(T - okT - .4, 2.6, .5), max: 720 });
  }

  // ---------- level 2: race from Almaty to Astana ----------
  const RACERS = ['car', 'plane', 'kubik'];
  function racer(id, x, y, s, face) { if (id === 'kubik') K.kubik(c, x, y + 8 * s, 300 * s, { t: T, face: face || 'normal', yaw: .7, roll: -.12 + Math.sin(T * 3) * .05 }); else if (id === 'car') K.part(c, 'car', x, y, .6 * s, T); else K.icon(c, 'plane', x, y + Math.sin(T * 3) * 4, .56 * s, T); }
  function raceQ() {
    const me = q(), u = T - t0, one = me.type === 'rtime', ids = one ? [me.who] : RACERS, x0 = one ? 330 : 470, x1 = one ? 1590 : 1660, Y = i => one ? 500 : 395 + i * 165, e = solved ? T - okT : -1;
    burst(c, T, ...BG[1], 960, 520); stars(40); c.lineCap = 'round';
    [[x0, 0], [x1, 1]].forEach(([x, f]) => { const top = Y(0) - (one ? 150 : 96), bot = Y(ids.length - 1) + (one ? 120 : 76); c.beginPath(); c.moveTo(x, top); c.lineTo(x, bot); c.strokeStyle = C.ink; c.lineWidth = 16; c.stroke(); c.strokeStyle = f ? C.lime : C.white; c.lineWidth = 7; c.setLineDash(f ? [] : [14, 16]); c.stroke(); c.setLineDash([]); txt(c, L('city')[f], x, top - 40, 46, { col: f ? C.lime : C.white, k: spr(u - .1, 2.6, .6) }); });
    ids.forEach((id, i) => {
      const y = Y(i), right = solved && (one || id === me.a), pr = e < 0 ? 0 : id === 'kubik' ? out(e / .7) : id === 'plane' ? clamp(e / 7) : clamp(e / 36), bad = badId === id && T - badT < .6, k = spr(u - i * .1, 2.5, .6); if (k <= 0) return;
      const hov = !one && !solved && hit(id, 60, y - 78, 1800, 156, () => answer(id));
      c.save(); c.translate(bad ? Math.sin(T * 60) * 12 : 0, 0); if (!one) { rr(c, 60, y - 74, 1800, 148, 44); c.fillStyle = right ? 'rgba(184,242,39,.35)' : hov ? 'rgba(255,255,255,.22)' : 'rgba(23,19,43,.32)'; c.fill(); if (right) { c.strokeStyle = C.lime; c.lineWidth = 8; c.stroke(); } }
      c.beginPath(); c.moveTo(x0, y + (one ? 86 : 54)); c.lineTo(x1, y + (one ? 86 : 54)); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 6; c.setLineDash([6, 22]); c.stroke(); c.setLineDash([]);
      if (!one) txt(c, L('NAME')[id], 230, y, 42, { max: 300, k }); const x = lerp(x0, x1, pr);
      if (id === 'kubik' && e >= 0 && e < .7) { c.save(); c.globalAlpha = .7; for (let j = 0; j < 5; j++) { c.beginPath(); c.moveTo(x - 90 - j * 46, y - 30 + j * 14); c.lineTo(x - 170 - j * 60, y - 30 + j * 14); c.strokeStyle = C.white; c.lineWidth = 7; c.stroke(); } c.restore(); }
      c.save(); c.translate(x, y); c.scale(k, k); racer(id, 0, 0, one ? 1.7 : 1, right ? 'happy' : 'normal'); c.restore(); c.restore();
    });
    if (one) { const opts = lang === 'en' ? me.en.opts : me.opts; opts.forEach((s, i) => btn('t' + i, s, 340 + i * 620, 800, 580, 140, [C.sky, C.lime, C.yellow][i], () => answer(i), { size: 50, dim: solved && i !== me.a, ok: solved && i === me.a, off: solved, bad: badId === i && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) })); }
  }

  // ---------- generic pick: a host and three wide buttons ----------
  function pickQ() {
    const me = q(), u = T - t0, opts = lang === 'en' ? me.en.opts : me.opts, h = me.host || 'cupa'; burst(c, T, ...BG[me.round], 480, 620); stars(40);
    if (h === 'kubik') K.kubik(c, 460, 600 + Math.sin(T * 2.4) * 10, 640, { t: T, face: solved ? 'happy' : 'normal', yaw: .3 + Math.sin(T * 1.1) * .2, mouth: talk('kubik') });
    else if (h === 'kapi') K.kapi(c, 460, 640, { s: 1.15, t: T, mouth: talk('kapi') }); else if (h === 'ded') K.ded(c, 520, 620 + Math.sin(T * 2) * 10, { s: 1.4, t: T, face: solved ? 'happy' : 'normal', mouth: talk('ded') });
    else K.cupa(c, 440, 620, { s: 1.05, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    opts.forEach((s, i) => btn('p' + i, s, 1340, 420 + i * 180, 1000, 146, [C.sky, C.lime, C.yellow][i], () => answer(i), { size: 54, dim: solved && i !== me.a, ok: solved && i === me.a, off: solved, bad: badId === i && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
  }

  // ---------- level 3: find the pair ----------
  const TRAYS = { 1: ['comp', 'radio', 'frame', 'batt'], 2: ['sens', 'comp', 'gs', 'frame', 'radio', 'batt'] };
  function partCard(kind, id, x, y, w, h, k, o = {}) {
    if (k <= 0) return; c.save(); c.translate(x + (o.bad ? Math.sin(T * 60) * 12 : 0), y); c.scale(k, k); card(c, -w / 2, -h / 2, w, h, { col: o.col || C.white, r: 34 });
    c.save(); rr(c, -w / 2 + 14, -h / 2 + 14, w - 28, h - 84, 22); c.fillStyle = kind === 'h' ? '#ffe3cc' : '#1b1456'; c.fill(); c.clip(); K.part(c, id, 0, -34, (h - 84) / 270, T); c.restore();
    const lab = kind === 'h' ? L('HP')[id] : L('SP')[lvl - 1][id], fs = o.fs || 36, two = lab.includes(' ') && lab.length > 9;
    if (two) lab.split(' ').forEach((l, i) => txt(c, l, 0, h / 2 - 58 + i * fs * .82, fs * .8, { lw: 0, col: C.ink, max: w - 30 })); else txt(c, lab, 0, h / 2 - 34, fs, { lw: 0, col: C.ink, max: w - 30 }); c.restore();
  }
  function pairQ() {
    const me = q(), u = T - t0, tray = TRAYS[lvl], n = tray.length, w = n === 4 ? 320 : 256, hh = 236, sx = 1140, sy = 462;
    burst(c, T, ...BG[2], 960, 470); stars(40);
    partCard('h', me.h, 560, sy, 350, 290, spr(u, 2.4, .55)); txt(c, '=', 850, sy, 150, { col: C.yellow, k: spr(u - .15, 2.6, .5) });
    if (!solved) { c.save(); c.translate(sx, sy); const k = spr(u - .25, 2.6, .55); c.scale(k, k); rr(c, -175, -145, 350, 290, 34); c.fillStyle = 'rgba(23,19,43,.55)'; c.fill(); c.setLineDash([24, 18]); c.lineDashOffset = -T * 20; c.strokeStyle = C.yellow; c.lineWidth = 10; c.stroke(); c.setLineDash([]); txt(c, '?', 0, 6, 170, { col: C.yellow, k: 1 + Math.sin(T * 5) * .06 }); c.restore(); }
    K.cupa(c, 1630, 470, { s: .6, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    tray.forEach((id, j) => {
      const x = 960 + (j - (n - 1) / 2) * (w + 24), y = 872, fs = n === 4 ? 36 : 30;
      if (solved && id === me.a) return;
      const bad = badId === id && T - badT < .6, hov = !solved && hit(id, x - w / 2, y - hh / 2, w, hh, () => answer(id)); c.save(); if (solved) c.globalAlpha = .3; partCard('s', id, x, y, w, hh, spr(u - .3 - j * .06, 2.6, .6) * (hov ? 1.05 : 1), { bad, fs }); c.restore();
    });
    if (solved) { const j = tray.indexOf(me.a), f = out((T - okT) / .5); partCard('s', me.a, lerp(960 + (j - (n - 1) / 2) * (w + 24), sx, f), lerp(872, sy, f), lerp(w, 350, f), lerp(hh, 290, f), 1, { col: C.lime, fs: 36 }); }
  }

  // ---------- level 4: CubeSat builder ----------
  function cube(x, y, s, o = {}) { // x, y: bottom centre of the front face
    const d = s * .3, l = x - s / 2, r = x + s / 2, top = [[l, y - s], [l + d, y - s - d], [r + d, y - s - d], [r, y - s]], side = [[r, y - s], [r + d, y - s - d], [r + d, y - d], [r, y]]; c.lineJoin = 'round';
    c.beginPath(); A.trace(c, [[l, y], [l, y - s], top[1], top[2], side[2], [r, y]]); c.strokeStyle = C.ink; c.lineWidth = 13; c.stroke();
    c.beginPath(); A.trace(c, top); c.fillStyle = '#ffffff'; c.fill(); c.beginPath(); A.trace(c, side); c.fillStyle = '#c9cde6'; c.fill(); c.fillStyle = C.white; c.fillRect(l, y - s, s, s);
    c.fillStyle = C.orange; c.fillRect(l, y - s * .14, s, s * .14); c.beginPath(); A.trace(c, [[r, y - s * .14], [r + d, y - s * .14 - d], [r + d, y - d], [r, y]]); c.fillStyle = '#d9480f'; c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); A.trace(c, top); c.stroke(); c.beginPath(); A.trace(c, side); c.stroke(); c.strokeRect(l, y - s, s, s);
    if (o.face) { rr(c, x - s * .36, y - s * .78, s * .72, s * .46, s * .14); c.fillStyle = C.ink; c.fill(); c.strokeStyle = '#8dfff0'; c.lineWidth = s * .05; c.lineCap = 'round'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(x + sx * s * .16, y - s * .55, s * .075, PI, 0); c.stroke(); } c.beginPath(); c.arc(x, y - s * .5, s * .1, .3, PI - .3); c.stroke(); }
  }
  function buildQ() {
    const me = q(), u = T - t0, S = 140, bx = 880, by = 930; burst(c, T, ...BG[3], 900, 600); stars(40);
    K.cupa(c, 300, 720, { s: .72, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    c.save(); c.translate(330, 420); const k = spr(u, 2.4, .5); if (k > 0) { c.scale(k, k); c.rotate(-.03); card(c, -175, -95, 350, 190, { r: 44, col: C.yellow }); txt(c, L('order'), 0, -52, 32, { lw: 0, col: C.ink, font: F.txt }); txt(c, me.a + 'U', 0, 26, 108, { lw: 0, col: C.ink }); } c.restore();
    c.beginPath(); c.ellipse(bx + 20, by + 6, 200, 34, 0, 0, TAU); c.fillStyle = 'rgba(23,19,43,.45)'; c.fill();
    if (!stack) { c.save(); c.setLineDash([20, 16]); c.lineDashOffset = -T * 20; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 7; c.strokeRect(bx - S / 2, by - S, S, S); c.restore(); txt(c, '?', bx, by - S / 2 + 4, 80, { col: C.white }); }
    for (let i = 0; i < stack; i++) { const drop = i === stack - 1 ? 1 - out((T - addT) / .22) : 0; c.save(); c.globalAlpha = 1 - drop * .6; cube(bx, by - i * S - drop * 190, S, { face: solved && i === stack - 1 }); c.restore(); }
    if (stack) { const rx = bx - S / 2 - 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(rx, by); c.lineTo(rx, by - S); c.moveTo(rx - 14, by); c.lineTo(rx + 14, by); c.moveTo(rx - 14, by - S); c.lineTo(rx + 14, by - S); c.strokeStyle = C.ink; c.lineWidth = 12; c.stroke(); c.strokeStyle = C.yellow; c.lineWidth = 5; c.stroke(); txt(c, L('cm10'), rx - 92, by - S / 2, 40, { col: C.yellow, lw: 10 }); }
    if (solved) txt(c, me.a + 'U', bx + 240, by - stack * S + 40, 120, { col: C.lime, k: spr(T - okT - .2, 2.6, .45), rot: -.06 }); else txt(c, L('cubes')(stack), bx + 14, 1012, 40, { col: C.white, lw: 10 });
    const off = solved; btn('add', L('add'), 1500, 430, 520, 150, C.sky, () => { if (stack < 4) { stack++; addT = T; sfx.pop(); } }, { size: 62, off, dim: off || stack >= 4, k: spr(u - .3, 2.5, .6) });
    btn('rem', L('rem'), 1500, 610, 520, 120, C.white, () => { if (stack > 0) { stack--; sfx.pop(); } }, { size: 46, off, dim: off || !stack, k: spr(u - .38, 2.5, .6) });
    if (!solved) btn('next', L('ready'), 1500, 830, 520, 160, C.lime, () => answer(stack), { size: 72, bad: T - badT < .6, k: spr(u - .46, 2.5, .6) });
  }

  // ---------- level 5: contact window ----------
  function winQ() {
    const me = q(), u = T - t0, opts = lang === 'en' ? me.en.opts : me.opts, P = 40, w = u % (P + 5), up = w < P, f = w / P, X = g => lerp(130, 1790, g), Y = g => 440 - Math.sin(PI * g) * 130;
    space('#0d0a2c', '#2a1a6b', 0); c.fillStyle = '#eaf2ff'; c.fillRect(0, 945, W, 135); c.fillStyle = C.ink; c.fillRect(0, 940, W, 8); c.lineCap = 'round';
    c.beginPath(); for (let i = 0; i <= 40; i++) i ? c.lineTo(X(i / 40), Y(i / 40)) : c.moveTo(X(0), Y(0)); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.setLineDash([6, 20]); c.stroke(); c.setLineDash([]);
    if (up) { const x = X(f), y = Y(f); c.beginPath(); c.moveTo(262, 770); c.lineTo(x, y + 40); c.strokeStyle = solved ? C.lime : 'rgba(184,242,39,.7)'; c.lineWidth = 7; c.setLineDash([4, 18]); c.lineDashOffset = -T * 60; c.stroke(); c.setLineDash([]);
      K.kubik(c, x, y, 215, { t: T, face: solved ? 'happy' : 'normal', yaw: lerp(-.6, .6, f), mouth: talk('kubik') }); }
    else txt(c, L('wait'), 960, 370, 48, { col: '#cfd5ee', font: F.txt, lw: 10 });
    K.cupa(c, 170, 830, { s: .5, t: T, face: solved ? 'happy' : 'normal', mouth: talk('cupa') });
    opts.forEach((s, i) => btn('p' + i, s, 1060, 548 + i * 126, 1300, 110, [C.sky, C.lime, C.yellow][i], () => answer(i), { size: 48, dim: solved && i !== me.a, ok: solved && i === me.a, off: solved, bad: badId === i && T - badT < .6, k: spr(u - .3 - i * .08, 2.5, .6) }));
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
    c.beginPath(); c.arc(10, 14, r, 0, TAU); c.fillStyle = C.ink; c.fill(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = C.sky; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(0, 0, r - 20, 0, TAU); c.strokeStyle = C.white; c.lineWidth = 5; c.setLineDash([16, 12]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(0, 0, r - 42, 0, TAU); c.fillStyle = '#1b1456'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 14; i++) { const a = rnd(i + 60) * TAU, d = rnd(i + 80) * (r - 70); c.fillStyle = i % 3 ? '#ffffff' : C.yellow; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 4, 0, TAU); c.fill(); }
    const a = T * 1.6, ox = Math.cos(a) * r * .56, oy = Math.sin(a) * r * .2 + r * .04, s = r / 300, mand = () => { c.save(); c.translate(ox, oy); c.scale(s * 1.5, s * 1.5); mandarin(0, 0, T * 4); c.restore(); };
    c.save(); c.beginPath(); c.arc(0, 0, r - 46, 0, TAU); c.clip();
    c.beginPath(); c.ellipse(0, r * .04, r * .56, r * .2, 0, PI, TAU); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.setLineDash([6, 16]); c.stroke(); c.setLineDash([]);
    if (Math.sin(a) < 0) mand(); K.kapi(c, 0, r * .1, { s: s * .62, t: T, mand: 0 });
    c.beginPath(); c.ellipse(0, r * .04, r * .56, r * .2, 0, 0, PI); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.setLineDash([6, 16]); c.stroke(); c.setLineDash([]);
    if (Math.sin(a) >= 0) mand(); c.restore();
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
  const TYPES = { throw: throwQ, race: raceQ, rtime: raceQ, pick: pickQ, pair: pairQ, build: buildQ, win: winQ };
  const NEXT = { throw: [1490, 760], race: [960, 965], rtime: [960, 975], pick: [470, 965], pair: [960, 680], build: [1500, 830], win: [1060, 968] };
  function frame() {
    hits = []; c.globalAlpha = 1; c.setLineDash([]);
    if (phase === 'start') return startS(); if (phase === 'count') return countS(); if (phase === 'end') return endS(); if (phase === 'round') { roundS(); return hud(); } if (phase === 'map') { mapS(); return hud(); } if (phase === 'lvdone') { lvdoneS(); return hud(); }
    if (jam) { jamS(); return hud(); }
    const ty = q().type; c.save(); const e = T - badT; if (e < .4) c.translate(Math.sin(e * 70) * 14 * (1 - e / .4), 0); TYPES[ty](); c.restore();
    const hint = tries > 0 && !solved;
    plate(qt(solved ? 'yes' : hint ? 'hint' : 'text'), 128, { col: solved ? C.lime : hint ? C.yellow : C.white, k: spr(T - (solved ? okT : hint ? badT : t0), 2.6, .65), max: hint ? 1280 : 1560, size: 54, x: hint ? 900 : 960 });
    if (hint) { K.ded(c, 1790, 215, { s: .5, t: T, mouth: talk('ded'), beep: bump((T - badT) % 1.2, 0, .4, .1) }); }
    hud();
    if (e < 1.3 && !solved) { const th = ty === 'throw'; txt(c, no, th ? 1490 : 960, th ? 690 : 560, th ? 84 : 150, { k: spr(e, 3, .4) * (1 - seg(e, 1.1, 1.3)), col: C.red, rot: th ? -.04 : -.08, max: th ? 800 : 1700 }); }
    if (solved) {
      const u = T - okT; confetti(c, u + .6, W, H, 60); txt(c, yes, 960, 500, 170, { k: spr(u, 3, .4) * (1 - seg(u, 1.1, 1.3)), col: C.yellow, rot: -.07, max: 1750 });
      txt(c, L('gain')(gain, jammed && crews === 1), 960, 670, 90, { k: spr(u - .2, 3, .45) * (1 - seg(u, 1.2, 1.4)), col: C.lime, max: 1500 });
      if (u > 1.5) { const [bx, by] = NEXT[ty], small = ty === 'pair' || ty === 'win' || ty === 'rtime'; btn('next', L('next'), bx, by, small ? 340 : 480, small ? 104 : 120, C.yellow, () => { sfx.pop(); next(); }, { size: small ? 46 : 64, k: spr(u - 1.5, 2.6, .5) }); }
    }
  }

  // ---------- input ----------
  const pt = e => { const r = cv.getBoundingClientRect(); ptr = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
  let greeted = false;
  cv.addEventListener('pointerdown', e => { pt(e); audio(); if (!greeted && phase === 'start') { greeted = true; say('start'); } const h = [...hits].reverse().find(o => o.fn && inside(ptr, o)); if (h) h.fn(); if (drag) { try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
  cv.addEventListener('pointermove', e => { pt(e); if (drag) dragMove(); cv.style.cursor = drag ? 'grabbing' : hits.some(h => h.fn && inside(ptr, h)) ? 'pointer' : 'default'; });
  const drop = e => { if (e) pt(e); if (drag === 's' && moved && pw > .05) launch(); drag = null; };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', () => { drag = null; });
  addEventListener('keydown', e => {
    if ((e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'ArrowLeft' || e.code === 'ArrowDown') && phase === 'q' && !jam && !solved && !fly && q().type === 'throw') { pw = clamp(pw + (e.code === 'ArrowRight' || e.code === 'ArrowUp' ? .01 : -.01), .02, 1); e.preventDefault(); return; }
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
