const test = require('node:test'), assert = require('node:assert/strict');
const G = require('../js/game.js'), BANK = require('../js/questions.js');
const teams = n => Array.from({ length: n }, (_, i) => ({ name: 'S' + i, emblem: i }));
const only = (s, type) => { Object.values(s.cities).forEach(c => { c.type = type; }); return s; };
const start = (type, n = 3, level = 'semplice') => { const s = only(G.create({ teams: teams(n) }), type); G.travel(s, 'Gerico'); G.chooseLevel(s, level); return s; };
const wrong = l => G.LETTERS.find(x => x !== l);

test('contenuti: quantità, forma e nessun doppione', () => {
  const all = Object.values(G.byId), n = t => all.filter(q => q.type === t).length;
  assert.deepEqual(['diretta', 'chi', 'ordine', 'intruso', 'verso'].map(n), [396, 108, 108, 108, 108]);
  assert.equal(new Set(all.filter(q => q.type === 'diretta').map(q => q.question)).size, 396);
  all.forEach(q => {
    assert.equal(new Set(q.options).size, 4, q.id); assert.ok(q.ref && q.options.every(Boolean), q.id);
    if (q.type === 'chi') { assert.equal(q.clues.length, 5, q.id); assert.ok(q.clues.every(Boolean)); }
    if (q.type === 'diretta') assert.ok(q.question.endsWith('?') && q.note, q.id);
    if (q.type === 'intruso') assert.ok(q.note, q.id);
    if (q.type === 'verso') { // vale anche il versetto accanto: le opzioni sbagliate non possono essere vicine
      const [right, ...wrong] = q.options.map(o => o.match(/^(.+ \d+):(\d+)$/)); assert.ok(right && q.where, q.id);
      wrong.forEach(w => assert.ok(w && (w[1] !== right[1] || Math.abs(w[2] - right[2]) > 1), q.id));
    }
  });
  Object.values(BANK.items).forEach(areas => areas.forEach(a => assert.equal(new Set(Object.values(a).map(l => l.length)).size, 1))); // stesso numero a ogni livello
  all.filter(q => q.type === 'verso').forEach(q => assert.equal(/capitolo|Il Salmo/.test(q.where), q.level !== 'esperto', q.id)); // il capitolo fino a Intermedio, poi solo il libro
});

test('inglese: stesse prove, stessi riferimenti e nessun testo rimasto in italiano', () => {
  const EN = require('../js/questions.en.js'), flat = b => Object.values(b.items).flatMap(a => a.flatMap(l => Object.values(l).flat())), it = flat(BANK), en = flat(EN);
  const nums = t => (t.match(/\d+/g) || []).join(), italian = /[àèéìòù«»]|\b(il|gli|della|dei|di|che|per|con|una|nel|sono|quale|chi)\b/i;
  assert.deepEqual(en.map(q => q.id), it.map(q => q.id));
  en.forEach((q, i) => {
    assert.equal(new Set(q.options).size, 4, q.id); assert.ok(q.options.every(Boolean), q.id);
    ['question', 'note', 'where', 'ref'].forEach(k => assert.equal(!!q[k], !!it[i][k], q.id + k)); assert.equal((q.clues || []).filter(Boolean).length, (it[i].clues || []).length, q.id);
    if (!/^(Michea 5|Galati 5:22$)/.test(it[i].ref)) assert.equal(nums(q.ref), nums(it[i].ref), q.id); // Michea 5:1 è 5:2 nelle Bibbie inglesi
    assert.doesNotMatch([q.question, q.note, q.where, q.ref, ...q.options, ...(q.clues || [])].join(' '), italian, q.id);
    if (q.type === 'verso') { const [r, ...w] = q.options.map(o => o.match(/^(.+ \d+):(\d+)$/)); w.forEach(x => assert.ok(x[1] !== r[1] || Math.abs(x[2] - r[2]) > 1, q.id)); }
  });
  Object.keys(BANK.events).forEach(k => assert.equal(EN.events[k].length, BANK.events[k].length, k));
  EN.events.coro.forEach((c, i) => assert.equal(c.items.length, BANK.events.coro[i].items.length));
});
test('inglese: si cambia lingua a partita iniziata senza toccare lo stato', () => {
  const s = start('diretta'), before = JSON.stringify(s), it = G.trial(s), names = [G.TYPES.chi, G.LEVELS.esperto.name, G.MISSIONS[0].name];
  G.setLanguage('en'); const en = G.trial(s);
  assert.equal(JSON.stringify(s), before); assert.equal(en.id, it.id); assert.equal(en.right, it.right); assert.notEqual(en.question, it.question);
  assert.deepEqual([G.TYPES.chi, G.LEVELS.esperto.name, G.MISSIONS[0].name, G.cityName('Gerico')], ['Who am I?', 'Expert', 'Like Jonah', 'Jericho']);
  Object.keys(G.CITIES).concat(G.HUB).forEach(c => assert.ok(G.cityName(c), c));
  G.setLanguage('it'); assert.deepEqual([G.TYPES.chi, G.LEVELS.esperto.name, G.MISSIONS[0].name], names); assert.equal(G.trial(s).question, it.question);
});
test('mappa: strade, passaggio libero da Gerusalemme, marcia lunga', () => {
  assert.equal(G.routes('Ebron').Gerico.steps, 1);
  assert.deepEqual(G.routes('Ebron').Gerico.path, ['Ebron', 'Gerusalemme', 'Gerico']);
  const s = G.create({ teams: teams(2) });
  assert.equal(G.travel(s, 'Damasco'), false);
  const far = G.destinations(s).find(d => d.steps === 2).city;
  assert.ok(G.travel(s, far)); assert.equal(G.chooseLevel(s, 'semplice'), false); assert.ok(G.chooseLevel(s, 'intermedio'));
});
test('punti per tipo di prova e livello', () => {
  assert.equal(G.value(start('diretta', 3, 'esperto')), 1200);
  assert.equal(G.value(start('ordine', 3, 'intermedio')), 400);
  const s = start('chi'); assert.equal(G.value(s), 500); G.nextClue(s); G.nextClue(s); assert.equal(G.value(s), 300);
  for (let i = 0; i < 9; i++) G.nextClue(s); assert.equal(G.value(s), 100);
});
test('ordine e intruso si correggono da soli; bonus per il perché', () => {
  let s = start('ordine'); G.trial(s).sequence.forEach(l => G.choose(s, l)); assert.ok(G.complete(s)); G.reveal(s); assert.equal(s.ok, true);
  s = start('intruso'); G.choose(s, G.trial(s).right); G.reveal(s); s.why = true; assert.equal(G.outcome(s).gains[0], 400);
});
test('le altre squadre guadagnano solo se chi è di turno sbaglia', () => {
  const s = start('diretta', 3, 'intermedio'), r = G.trial(s).right;
  G.answer(s, 1, r); G.answer(s, 2, wrong(r)); G.reveal(s);
  s.ok = true; assert.deepEqual(G.outcome(s).gains, [800, 0, 0]);
  s.ok = false; assert.deepEqual(G.outcome(s).gains, [0, 200, 0]);
});
test('sigilli: una città già conquistata richiede un livello più alto', () => {
  const s = start('diretta'); G.reveal(s); s.ok = true; G.next(s);
  assert.deepEqual(s.teams[0].seals, [0]); assert.equal(s.cities.Gerico.won, 1);
  G.travel(s, 'Gerico'); assert.equal(G.givesSeal(s, 1, 'semplice'), false); assert.equal(G.givesSeal(s, 1, 'intermedio'), true);
});
test('Barnaba: punti e sigillo a entrambe; aiuti una volta sola', () => {
  const s = start('diretta'); assert.ok(G.useBarnaba(s, 2)); assert.equal(G.useBarnaba(s, 1), false);
  assert.ok(G.useBible(s)); assert.equal(G.useBible(s), false);
  G.reveal(s); s.ok = true; G.next(s);
  assert.deepEqual(s.teams.map(t => t.seals.length), [1, 0, 1]); assert.deepEqual(s.teams.map(t => t.score), [400, 0, 400]);
});
test('Barnaba non esiste con due squadre', () => { const s = start('diretta', 2); assert.equal(G.canBarnaba(s), false); assert.equal(G.useBarnaba(s, 1), false); assert.ok(G.canBarnaba(start('diretta', 3))); });
test('non si avanza senza verdetto', () => { const s = start('diretta'); G.reveal(s); assert.equal(G.next(s), false); });
test('prova finale: vince chi la supera, a giro completato', () => {
  const s = G.create({ teams: teams(2) }); s.teams[0].seals = [0, 1, 2, 3]; s.teams[1].score = 9000;
  assert.ok(G.goFinal(s)); G.startFinal(s, 2); G.reveal(s); s.ok = true; G.next(s);
  assert.equal(s.phase, 'map');
  G.travel(s, 'Gerico'); G.chooseLevel(s, 'semplice'); G.reveal(s); s.ok = false; G.next(s);
  assert.equal(s.phase, 'end'); assert.deepEqual(G.winners(s), [0]);
});
test('sorteggio: ogni squadra può iniziare e l\'ordine del giro resta lo stesso', () => {
  const first = new Set();
  for (let k = 0; k < 4; k++) {
    const s = G.create({ teams: teams(4), lots: true }), names = s.teams.map(t => t.name);
    assert.equal(G.begin(s), false); assert.equal(G.travel(s, 'Gerico'), false);
    assert.ok(G.castLots(s, () => k / 4)); assert.equal(G.castLots(s), false);
    const at = names.indexOf(s.teams[0].name); first.add(at); assert.deepEqual(s.teams.map(t => t.name), names.slice(at).concat(names.slice(0, at)));
    assert.ok(G.begin(s)); assert.equal(s.turn, 0); assert.ok(G.travel(s, 'Gerico'));
  }
  assert.equal(first.size, 4);
});
test('musica: brano intero, senza stacchi né distorsioni', () => {
  const M = require('../js/music.js'); Object.values(M.PIECES).flat().forEach(([m]) => assert.equal(m.split(/\s+/).reduce((n, x) => n + +x.split(':')[1], 0), 64));
  const x = M.render(8000); assert.equal(x.length, Math.round(M.LENGTH * 8000)); assert.ok(x.every(v => Math.abs(v) <= .9)); assert.ok(Math.abs(x[0] - x.at(-1)) < .05);
  const a = M.render(8000, 'arrivo'); assert.equal(a.length, Math.round(3 * 64 * 30 / M.BPM * 8000)); assert.ok(a.every(v => Math.abs(v) <= .9));
});
const withEvent = (type, n = 3) => { const s = G.create({ teams: teams(n) }); G.prepareEvent(s, Math.random, type); assert.equal(G.travel(s, 'Gerico'), false); assert.ok(G.openEvent(s)); s.event.step = 'play'; return s; };
test('sorprese: casuali, mai di fila, senza ripetizioni e prima quella con la domanda per tutti', () => {
  for (const n of [2, 4, 6]) for (const [freq, limit, min, max] of [[0, Infinity, 0, 0], [1, 2.5, .35, .9], [2, 5, .2, .5]]) {
    let count = 0, rounds = 0; const mid = new Set();
    for (let k = 0; k < 60; k++) {
      const s = G.create({ teams: teams(n), surprises: freq, mode: 'completa' }), types = []; let quiet = 0;
      while (s.phase !== 'end') {
        if (s.event) { count++; mid.add(s.turn); assert.ok(quiet >= 2); quiet = 0; types.push(s.event.type); assert.ok(G.content(s)); G.openEvent(s); assert.ok(G.closeEvent(s)); }
        else assert.ok(quiet < Math.ceil(limit * n)); if (s.omen) G.acceptOmen(s);
        G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); G.reveal(s); s.ok = false; G.next(s); quiet++;
      }
      rounds += s.rounds; assert.equal(s.event, null);
      if (types.length) assert.equal(types[0], 'tutti');
      assert.equal(new Set(types.slice(0, 5)).size, Math.min(5, types.length)); types.forEach((t, i) => assert.notEqual(t, types[i - 1]));
    }
    assert.ok(count / rounds >= min && count / rounds <= max, `${n} ${freq} ${count / rounds}`);
    assert.equal(mid.size, freq ? n : 0);
  }
});
test('sorprese: vincitori e premio', () => {
  let s = withEvent('tutti'); const r = G.content(s).right, w = G.LETTERS.find(l => l !== r); s.event.votes = [r, w, r]; s.teams[0].bible = false;
  assert.deepEqual(G.eventWinners(s), []); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), [0, 2]);
  G.closeEvent(s); assert.deepEqual(s.teams.map(t => t.score), [200, 0, 200]); assert.ok(s.teams[0].bible); assert.equal(s.phase, 'map'); assert.equal(s.event, null);
  s = withEvent('corsa'); s.event.win = 1; s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), [1]);
  s = withEvent('mimo'); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), []); s.event.win = s.event.turn; assert.equal(G.eventWinners(s).length, 1); s.event.win = (s.event.turn + 1) % 3; assert.equal(G.eventWinners(s).length, 2);
  s = withEvent('coro'); s.event.found = Array.from({ length: G.coroGoal(s) - 1 }, (_, i) => i); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), []); s.event.found.push(99); assert.deepEqual(G.eventWinners(s), [0, 1, 2]);
  s = withEvent('catena'); const first = s.event.turn; G.knockOut(s); assert.notEqual(s.event.turn, first); const second = s.event.turn; G.knockOut(s); assert.equal(s.event.step, 'done'); assert.equal(G.eventWinners(s).length, 1);
  G.reopenEvent(s); assert.equal(s.event.turn, second); assert.equal(G.alive(s).length, 2); G.pass(s); assert.ok(!s.event.out.includes(s.event.turn));
});
test('imprevisti: effetti sulla mappa e sui punti', () => {
  const at = (type, city, k = G) => { const s = G.create({ teams: teams(3), surprises: 1 }); s.teams[0].city = city; G.prepareOmen(s, Math.random, type); assert.equal(G.travel(s, G.destinations(s)[0].city), false); assert.ok(G.acceptOmen(s)); assert.equal(G.acceptOmen(s), false); return s; };
  // nessuna squadra resta mai bloccata, ovunque si trovi
  for (const type of Object.keys(G.OMENS)) for (const c of [G.HUB, ...Object.keys(G.CITIES)]) { const s = at(type, c); assert.ok(G.destinations(s).length, type + c); assert.ok(G.ways(s, c)[G.HUB]); }
  let s = at('tempesta', 'Samaria'); assert.ok(!G.destinations(s).some(d => G.SEA.includes(d.city))); assert.equal(G.travel(s, 'Ioppe'), false);
  s = at('briganti', G.HUB); assert.ok(!G.destinations(s).some(d => d.city === 'Gerico' && d.steps === 1));
  s = at('acque', G.HUB); assert.equal(G.destinations(s).length, 12); G.travel(s, 'Damasco'); assert.ok(G.chooseLevel(s, 'semplice'));
  s = at('mura', G.HUB); s.cities.Gerico.won = 2; G.travel(s, 'Gerico'); assert.ok(G.givesSeal(s, 0, 'semplice'));
  s = at('stella', G.HUB); s.omen.city = 'Gerico'; only(s, 'diretta'); G.travel(s, 'Gerico'); G.chooseLevel(s, 'semplice'); G.reveal(s); s.ok = true; assert.equal(G.outcome(s).gains[0], 400 + G.STAR);
  s = G.create({ teams: teams(3) }); s.teams[0].score = 500; s.teams[1].bible = false; G.prepareOmen(s, Math.random, 'manna'); assert.deepEqual(G.needy(s), [1, 2]); assert.deepEqual(G.acceptOmen(s), [0, 0, G.MANNA]); assert.ok(s.teams[1].bible); assert.equal(s.omen, null);
});
test('imprevisti: durano un giro, senza ripetizioni e mai insieme a una sorpresa', () => {
  let n = 0;
  for (let k = 0; k < 40; k++) { const s = G.create({ teams: teams(3), surprises: 1, mode: 'completa' }); let seen = []; let last = null;
    while (s.phase !== 'end') {
      if (s.event) { assert.ok(!s.omen || !s.omen.fresh); G.openEvent(s); G.closeEvent(s); }
      if (s.omen && s.omen.fresh) { n++; assert.equal(s.turn, 0); if (seen.length < 6) assert.ok(!seen.includes(s.omen.type)); seen.push(s.omen.type); G.acceptOmen(s); last = s.round; }
      if (s.omen) assert.equal(s.round, last);
      G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); G.reveal(s); s.ok = false; G.next(s);
    } }
  assert.ok(n > 80);
  const s = G.create({ teams: teams(2) }); for (let i = 0; i < 6; i++) { G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); G.reveal(s); s.ok = false; G.next(s); assert.equal(s.omen, null); }
});
test('missioni: diverse per ogni squadra, si svelano solo alla fine e danno punti', () => {
  const s = G.create({ teams: teams(6), missions: true, lots: true, mode: 'breve' }); assert.equal(new Set(s.teams.map(t => t.mission)).size, 6);
  G.castLots(s); assert.ok(G.begin(s)); assert.equal(s.phase, 'missions'); assert.ok(G.embark(s)); s.teams.forEach((t, i) => { t.mission = i === 0 ? 2 : 1; });
  while (s.phase !== 'end') { assert.equal(s.awards, null); G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); G.reveal(s); s.ok = s.turn === 0 && s.round === 1; G.next(s); }
  assert.deepEqual(s.awards, [true, false, false, false, false, false]); assert.ok(s.teams[0].score >= G.MISSION + 600);
  const m = G.memories(s); assert.equal(m.hardest.team, 0); assert.ok(m.reread.length); G.MISSIONS.forEach(x => assert.ok(x.name && x.task && x.ref));
});
test('simulazione: ogni partita finisce, senza ripetizioni, anche dopo il salvataggio', () => { const per = {};
  for (const mode of Object.keys(G.MODES)) for (const n of [2, 4, 6]) { let turns = 0, fin = 0, mis = 0; const N = 60;
    for (let k = 0; k < N; k++) {
      let s = G.create({ teams: teams(n), mode, surprises: 1, missions: true });
      while (s.phase !== 'end') {
        if (s.event) { G.openEvent(s); G.closeEvent(s); }
        if (s.omen && s.omen.fresh) G.acceptOmen(s);
        s = JSON.parse(JSON.stringify(s));
        if (G.ready(s)) { G.goFinal(s); G.startFinal(s, Math.floor(Math.random() * 6)); }
        else { const d = G.destinations(s), good = d.filter(x => !x.has); const x = good[0] || d[0]; G.travel(s, x.city);
          const lv = G.LEVEL_IDS[Math.max(x.sealLevel, G.omen(s, 'acque') ? 0 : x.steps - 1)]; assert.ok(G.chooseLevel(s, lv)); }
        if (Math.random() < .5) G.useQuiz(s);
        while (G.quizzing(s) && Math.random() < .7) { G.reveal(s); s.ok = true; if (!G.nextQuestion(s)) break; s = JSON.parse(JSON.stringify(s)); }
        G.reveal(s); s.ok = Math.random() < [.7, .55, .4][G.LEVEL_IDS.indexOf(s.level)]; if (G.more(s)) s.ok = false; assert.ok(G.next(s)); turns++;
      }
      s.used.forEach((id, i) => { if (s.used.indexOf(id) < i) { const { area, level } = G.byId[id]; // una prova torna solo se la casella è del tutto esaurita
        assert.ok(Object.values(BANK.items).flatMap(t => t[area][level]).every(q => s.used.slice(0, i).includes(q.id)), id); } }); if (s.teams.some(t => t.finished)) fin++; mis += s.awards.filter(Boolean).length / n; s.teams.forEach((t, i) => { const m = per[t.mission] = per[t.mission] || [0, 0]; m[1]++; m[0] += s.awards[i]; });
    }
    console.log(`${mode} ${n} squadre: ${Math.round(turns / N)} turni, prova finale superata ${Math.round(fin / N * 100)}%, missioni riuscite ${Math.round(mis / N * 100)}%`);
  }
  console.log('missioni', Object.entries(per).map(([m, [a, b]]) => `${G.MISSIONS[m].name} ${Math.round(a / b * 100)}%`).join(', '));
});

test('cambio prova: dimezza i punti, cinque per squadra in tutta la partita', () => {
  const s = start('intruso', 3, 'semplice'), first = s.item.id;
  assert.equal(G.value(s), 300);
  assert.ok(G.redraw(s)); assert.notEqual(s.item.id, first); assert.equal(G.value(s), 150); assert.equal(G.why(s), 50); assert.equal(G.swapsLeft(s), 4);
  assert.ok(G.redraw(s)); assert.equal(G.value(s), 75);
  s.pick = G.trial(s).right; s.step = 'others'; assert.equal(G.redraw(s), false); G.reveal(s); assert.equal(G.outcome(s).gains[0], 75); assert.deepEqual(G.outcome(s).seals, [0]); G.next(s);
  assert.equal(s.teams[0].score, 75); assert.equal(G.swapsLeft(s), 5, 'ogni squadra ha i suoi cambi');
  s.turn = 0; G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); assert.equal(s.halved, 0, 'la prova nuova vale di nuovo tutto'); assert.equal(G.swapsLeft(s), 3);
  for (let i = 0; i < 3; i++) assert.ok(G.redraw(s)); assert.equal(G.redraw(s), false);
  const old = start('ordine'); delete old.teams[0].swaps; assert.equal(G.swapsLeft(old), 5, 'partita salvata prima della regola');
});
test('indovina il verso: niente aiuto della Bibbia, gli altri alzano i cartelli', () => {
  const s = start('verso', 3, 'intermedio'), q = G.trial(s);
  assert.equal(G.value(s), 800); assert.equal(G.useBible(s), false); assert.ok(s.teams[0].bible); assert.ok(G.complete(s));
  s.step = 'others'; G.answer(s, 1, q.right); G.answer(s, 2, wrong(q.right)); G.reveal(s); assert.equal(s.ok, null); s.ok = false;
  assert.deepEqual(G.outcome(s).gains, [0, 200, 0]);
});

test('mostra le opzioni: tre domande, punti ridotti fino al primo errore, tutto con tre giuste', () => {
  const right = s => { G.choose(s, G.trial(s).right); G.reveal(s); }, miss = s => { G.choose(s, wrong(G.trial(s).right)); G.reveal(s); };
  for (const n of [0, 1, 2]) {
    const s = start('diretta', 3, 'intermedio'); assert.ok(G.useQuiz(s)); assert.equal(G.useQuiz(s), false); assert.equal(G.complete(s), false); assert.equal(G.redraw(s), false);
    const ids = new Set([s.item.id]);
    for (let i = 0; i < n; i++) { right(s); assert.deepEqual(G.outcome(s), { gains: [0, 0, 0], seals: [] }); assert.equal(G.next(s), false); assert.ok(G.nextQuestion(s)); ids.add(s.item.id); assert.equal(G.trial(s).type, 'diretta'); assert.equal(G.trial(s).level, 'intermedio'); }
    assert.equal(ids.size, n + 1); G.answer(s, 1, G.trial(s).right); G.answer(s, 2, wrong(G.trial(s).right)); miss(s);
    assert.deepEqual(G.outcome(s), { gains: [n * 200, 200, 0], seals: [] }); assert.ok(G.next(s)); assert.equal(s.cities.Gerico.won, 0); assert.equal(s.log[0].ok, false);
  }
  const s = start('diretta'); G.redraw(s); G.useQuiz(s); assert.ok(G.useBarnaba(s, 1)); right(s); G.nextQuestion(s); right(s); G.back(s); assert.equal(s.quiz, 1); G.reveal(s); G.nextQuestion(s); right(s);
  assert.equal(G.nextQuestion(s), false); assert.deepEqual(G.outcome(s), { gains: [200, 200, 0], seals: [0, 1] }); assert.ok(G.next(s));
  const late = start('diretta'); G.useQuiz(late); right(late); G.nextQuestion(late); assert.equal(G.canBarnaba(late), false);
  assert.equal(G.canQuiz(start('chi')), false); const f = start('diretta'); G.startFinal(f, 0); assert.equal(G.canQuiz(f), false);
  const old = start('diretta'); delete old.quiz; assert.equal(G.quizzing(old), false); assert.ok(G.canQuiz(old)); G.reveal(old); old.ok = true; assert.equal(G.outcome(old).gains[0], 400);
});

const play = (type, level = 'semplice') => { const s = G.create({ teams: teams(1) }); only(s, type); G.travel(s, 'Gerico'); G.chooseLevel(s, level); return s; };
const tap = (s, good) => { if (G.canShow(s)) G.showOptions(s); const q = G.trial(s); if (q.type === 'ordine') (good ? q.sequence : q.sequence.slice().reverse()).forEach(l => G.choose(s, l)); else G.choose(s, good ? q.right : G.LETTERS.find(l => l !== q.right && !s.cut.includes(l))); assert.ok(G.complete(s)); G.reveal(s); };
test('solitario: il gioco corregge ogni prova; in chi sono e verso prima si pensa, poi si scelgono le risposte', () => {
  for (const type of ['chi', 'verso', 'intruso', 'ordine']) for (const good of [true, false]) { const s = play(type); tap(s, good); assert.equal(s.ok, good, type); assert.equal(G.outcome(s).seals.length, good ? 1 : 0); assert.ok(G.next(s)); assert.equal(s.round, 2); }
  let s = play('chi'); G.nextClue(s); assert.equal(G.value(s), 400); assert.equal(G.complete(s), false); assert.equal(G.canHint(s), false); assert.ok(G.canSwap(s));
  assert.ok(G.showOptions(s)); assert.equal(G.showOptions(s), false); G.nextClue(s); assert.equal(s.clues, 2); assert.equal(G.redraw(s), false);
  assert.ok(G.useHint(s)); assert.equal(s.cut.length, 2); assert.ok(!s.cut.includes(G.trial(s).right)); G.choose(s, s.cut[0]); assert.equal(s.pick, null); assert.equal(G.useHint(s), false);
  s = play('diretta'); assert.equal(s.quiz, 0); assert.ok(G.redraw(s)); assert.equal(s.quiz, 0);
  for (let i = 0; i < 3; i++) { tap(s, true); if (i < 2) assert.ok(G.nextQuestion(s)); } assert.equal(G.redraw(s), false); assert.deepEqual(G.outcome(s), { gains: [200], seals: [0] });
  s = start('chi', 2); assert.equal(G.canShow(s), false); assert.equal(G.canHint(s), false); assert.ok(G.complete(s)); G.reveal(s); assert.equal(s.ok, null, 'a squadre decide sempre l\'animatore');
});
test('solitario: i sigilli si fanno più difficili e la prova finale chiede tre risposte', () => {
  const s = G.create({ teams: teams(1) }); [0, 0, 1, 1, 2, 2].forEach((lv, n) => { s.teams[0].seals = [0, 1, 2, 3, 4, 5].slice(0, n); assert.ok(G.destinations(s).every(d => d.sealLevel === lv)); });
  for (const miss of [0, 1, 2, 3]) { const f = G.create({ teams: teams(1), mode: 'breve' }); f.teams[0].seals = [0, 1, 2]; assert.equal(G.ready(f), false, 'servono anche le prove'); f.log = Array.from({ length: 6 }, () => ({ ok: true, final: false })); assert.ok(G.goFinal(f)); G.startFinal(f, 1); assert.equal(G.canHint(f), false);
    for (let i = 0; i < 3; i++) { tap(f, i !== miss); if (i === miss) break; if (i < 2) assert.ok(G.nextQuestion(f)); }
    assert.ok(G.next(f)); assert.equal(f.teams[0].score, miss === 3 ? G.FINAL : 0); assert.equal(f.phase, miss === 3 ? 'end' : 'map'); }
});
test('solitario: la partita finisce sempre, senza sorprese, e si può vincere', () => {
  for (const mode of Object.keys(G.MODES)) for (const skill of [.6, .8]) { let fin = 0; const N = 150;
    for (let k = 0; k < N; k++) { let s = G.create({ teams: teams(1), mode, surprises: 1, missions: true }), turns = 0;
      while (s.phase !== 'end') { assert.equal(s.event, null); assert.ok(++turns <= G.SOLO[mode].rounds); if (s.omen && s.omen.fresh) G.acceptOmen(s); s = JSON.parse(JSON.stringify(s));
        if (G.ready(s)) { G.goFinal(s); G.startFinal(s, turns % 6); } else { const d = G.destinations(s), x = d.find(y => !y.has) || d[0]; G.travel(s, x.city); assert.ok(G.chooseLevel(s, G.LEVEL_IDS[Math.max(x.sealLevel, G.omen(s, 'acque') ? 0 : x.steps - 1)])); }
        for (;;) { const p = G.quizzing(s) ? Math.cbrt(skill) : skill; tap(s, Math.random() < p); if (!G.nextQuestion(s)) break; } assert.ok(G.next(s)); }
      assert.equal(s.log.length, turns); if (s.teams[0].finished) fin++; G.memories(s); }
    console.log(`solitario, ${mode}: con ${skill * 100}% di prove superate si arriva alla meta ${Math.round(fin / N * 100)}% delle volte`); assert.ok(fin); }
});
test('solitario: più lungo che a squadre e con pochi imprevisti, mai ravvicinati', () => {
  for (const m of Object.keys(G.MODES)) { const a = G.create({ teams: teams(1), mode: m }), b = G.create({ teams: teams(2), mode: m }); assert.equal(a.rounds, b.rounds * 2); assert.equal(a.need, a.goal * 2); assert.equal(b.need, undefined); assert.equal(a.goal, b.goal); }
  const old = G.create({ teams: teams(1), mode: 'breve' }); delete old.need; delete old.calm; old.teams[0].seals = [0, 1, 2]; assert.ok(G.ready(old), 'una partita salvata prima si può finire');
  for (const [surprises, min, max] of [[1, 4, 5], [2, 7, 9], [0, 0, 0]]) { let turns = 0, omens = 0;
    for (let k = 0; k < 400; k++) { const s = G.create({ teams: teams(1), mode: 'completa', surprises }); let last = -9;
      while (s.phase !== 'end') { if (s.omen && s.omen.fresh) { assert.ok(s.round - last > 2); last = s.round; omens++; G.acceptOmen(s); }
        const d = G.destinations(s)[0]; G.travel(s, d.city); G.chooseLevel(s, 'intermedio'); tap(s, false); G.next(s); turns++; } }
    if (surprises) assert.ok(turns / omens > min && turns / omens < max + 1, `uno ogni ${turns / omens}`); else assert.equal(omens, 0); }
});
test('mappe dei viaggi: ogni mappa corrisponde alla sua domanda, con quattro tappe dentro il disegno', () => {
  const J = require('../js/journeys.js'), all = Object.values(BANK.items.ordine).flatMap(a => Object.values(a).flat());
  for (const [id, m] of Object.entries(J.MAPS)) { const q = all.find(x => x.id === id); assert.equal(q && q.options[0], m.first, id); assert.equal(m.stops.length, 4);
    m.stops.forEach(([x, y]) => assert.ok(x > 0 && x < 600 && y > 0 && y < m.h, id));
    for (const l of ['it', 'en']) { const svg = J.draw(id, l); assert.ok(!/undefined|NaN/.test(svg), id); assert.equal(svg.match(/class="j-num"/g).length, 4); } }
  all.filter(q => /viaggio|tapp[ea]|luoghi d/i.test(q.question) && !/Dove cade il seme/.test(q.question)).forEach(q => assert.ok(J.MAPS[q.id], `manca la mappa: ${q.question}`));
  assert.equal(J.draw('ordine-5-esperto-3', 'it'), '');
});
