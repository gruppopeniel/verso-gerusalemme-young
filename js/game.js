// Regole del gioco: nessun accesso alla pagina, solo lo stato della partita.
(function (root, factory) {
  if (typeof module !== 'undefined') module.exports = factory(require('./questions.js'), require('./questions.en.js'));
  else root.Game = factory(root.BANK, root.BANK_EN);
})(typeof window !== 'undefined' ? window : globalThis, function (BANK, BANK_EN) {
  const BANKS = { it: BANK, en: BANK_EN };
  const HUB = 'Gerusalemme', LETTERS = ['A', 'B', 'C', 'D'], LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
  const LEVELS = { semplice: { name: 'Semplice', mult: 1 }, intermedio: { name: 'Intermedio', mult: 2 }, esperto: { name: 'Esperto', mult: 3 } };
  const TYPES = { chi: 'Chi sono?', ordine: 'Metti in ordine', intruso: 'L\'intruso', verso: 'Indovina il verso', diretta: 'Risposta diretta' };
  const BASE = { ordine: 200, intruso: 300, verso: 400, diretta: 400 }, OTHERS = 100, FINAL = 500, WHY = 100;
  // «Indovina il verso»: secondi per cercare nella Bibbia, per livello
  const SEARCH = { semplice: 120, intermedio: 120, esperto: 150 };
  // Cambi di prova per squadra in tutta la partita: ognuno dimezza i punti della prova in corso
  const QUIZ = [0, 100, 200]; // «Mostra le opzioni»: punti di base con 0, 1 o 2 risposte giuste; con 3 punteggio pieno e sigillo
  const SWAPS = 5;
  // Sigilli necessari e numero massimo di giri
  const MODES = { breve: { goal: 3, rounds: 6 }, media: { goal: 4, rounds: 8 }, completa: { goal: 6, rounds: 12 } };
  // In solitario il viaggio è più lungo: il doppio dei giri e, oltre ai sigilli, un numero di prove da superare (need) prima della finale
  const SOLO = { breve: { goal: 3, need: 6, rounds: 12 }, media: { goal: 4, need: 8, rounds: 16 }, completa: { goal: 6, need: 12, rounds: 24 } };
  // Ogni area della Bibbia ha due città
  const CITIES = { Ebron: 0, Gerico: 0, Carmelo: 1, Ioppe: 1, Nazaret: 2, Capernaum: 2, Damasco: 3, Cesarea: 3, Samaria: 4, 'Beer-Sceba': 4, Tiro: 5, Nebo: 5 };
  const ROADS = [['Beer-Sceba', 'Ebron'], ['Ebron', HUB], [HUB, 'Gerico'], [HUB, 'Ioppe'], ['Ioppe', 'Cesarea'], [HUB, 'Samaria'], ['Samaria', 'Nazaret'], ['Cesarea', 'Carmelo'], ['Carmelo', 'Tiro'], ['Nazaret', 'Capernaum'], ['Gerico', 'Capernaum'], ['Capernaum', 'Damasco'], ['Nazaret', 'Carmelo'], ['Tiro', 'Capernaum'], ['Gerico', 'Nebo'], ['Nebo', 'Damasco'], ['Beer-Sceba', 'Ioppe']];
  // Sorprese: arrivano a caso tra un turno e l'altro e coinvolgono sempre tutte le squadre.
  // Per ogni frequenza: quante in media per giro e dopo quanti giri senza sorprese ne arriva una di sicuro
  const EVENTS = { tutti: 'Rispondono tutti', corsa: 'Corsa alla Bibbia', mimo: 'Senza parole', catena: 'La catena', coro: 'Tutta la sala' }, PRIZE = 200, CHANCE = { 1: [.7, 2.5], 2: [.35, 5] };
  // Imprevisti: possono arrivare all'inizio di un giro e valgono per tutto il giro, quindi in modo uguale per tutte le squadre
  const OMENS = { tempesta: 'Tempesta sul mare', briganti: 'Briganti sulla strada', acque: 'Le acque si aprono', stella: 'La stella', mura: 'Cadono le mura', manna: 'La manna' };
  // In solitario: turni di attesa e poi probabilità a ogni turno, cioè in media un imprevisto ogni 4-5 turni, oppure ogni 8
  const SOLO_OMEN = { 1: [3, .4], 2: [5, .25] };
  const OMEN_CHANCE = { 1: .55, 2: .3 }, SEA = ['Tiro', 'Carmelo', 'Cesarea', 'Ioppe'], AMBUSH = [HUB, 'Gerico'], STAR = 200, MANNA = 200;
  // Missioni segrete: si controllano da sole a fine partita, leggendo il registro delle prove (L: prove della squadra, finale esclusa)
  const MISSION = 500, wins = L => L.filter(x => x.ok), been = (L, ...c) => c.every(k => L.some(x => x.city === k));
  const MISSIONS = [
    { name: 'Come Giona', ref: 'Giona 1:3', task: 'Superate due prove in città sul mare: Tiro, Carmelo, Cesarea o Ioppe.', test: L => wins(L).filter(x => SEA.includes(x.city)).length > 1 },
    { name: 'Come Saulo', ref: 'Atti 9:3', task: 'Arrivate a Damasco e superate lì una prova.', test: L => wins(L).some(x => x.city === 'Damasco') },
    { name: 'Come Davide davanti a Golia', ref: '1 Samuele 17:45', task: 'Superate una prova di livello Esperto.', test: L => wins(L).some(x => x.level === 'esperto') },
    { name: 'Come Abramo', ref: 'Genesi 12:9', task: 'Fate tappa a Ebron e a Beer-Sceba.', test: L => been(L, 'Ebron', 'Beer-Sceba') },
    { name: 'Come Mosè', ref: 'Deuteronomio 34:1', task: 'Salite sul Nebo e superate lì una prova.', test: L => wins(L).some(x => x.city === 'Nebo') },
    { name: 'Come i Magi', ref: 'Matteo 2:1', task: 'Fate due marce lunghe.', test: L => L.filter(x => x.march).length > 1 },
    { name: 'Come i Giudei di Berea', ref: 'Atti 17:11', task: 'Usate «Apri la Bibbia» e superate quella prova.', test: L => wins(L).some(x => x.bible) },
    { name: 'Come Salomone', ref: '1 Re 4:29', task: 'Superate una prova «Chi sono?» usando al massimo tre indizi.', test: L => wins(L).some(x => x.type === 'chi' && x.clues < 4) },
    { name: 'Come Elia sul Carmelo', ref: '1 Re 18:20', task: 'Superate tre prove una dopo l\'altra, senza errori in mezzo.', test: L => L.some((x, i) => x.ok && L[i + 1] && L[i + 1].ok && L[i + 2] && L[i + 2].ok) },
    { name: 'Come la vedova insistente', ref: 'Luca 18:1-5', task: 'Superate una prova al turno subito dopo averne sbagliata una.', test: L => L.some((x, i) => !x.ok && L[i + 1] && L[i + 1].ok) },
    { name: 'Come Gesù in Galilea', ref: 'Matteo 4:13', task: 'Fate tappa a Nazaret e a Capernaum.', test: L => been(L, 'Nazaret', 'Capernaum') },
    { name: 'Come Ester', ref: 'Ester 4:14', task: 'Superate prove di tre tipi diversi.', test: L => new Set(wins(L).map(x => x.type)).size > 2 }
  ];
  const near = {};
  ROADS.forEach(([a, b]) => { (near[a] = near[a] || []).push(b); (near[b] = near[b] || []).push(a); });
  // Lingua: cambiano solo i testi. Id, chiavi e nomi delle città nello stato restano quelli italiani, così una partita salvata vale in entrambe le lingue
  const EN = {
    levels: { semplice: 'Easy', intermedio: 'Medium', esperto: 'Expert' },
    types: { chi: 'Who am I?', ordine: 'Put in order', intruso: 'Odd one out', verso: 'Find the verse', diretta: 'Direct answer' },
    events: { tutti: 'Everyone answers', corsa: 'Bible race', mimo: 'Without words', catena: 'The chain', coro: 'The whole room' },
    omens: { tempesta: 'Storm at sea', briganti: 'Robbers on the road', acque: 'The waters part', stella: 'The star', mura: 'The walls fall', manna: 'Manna' },
    cities: { Gerusalemme: 'Jerusalem', Ebron: 'Hebron', Gerico: 'Jericho', Carmelo: 'Carmel', Ioppe: 'Joppa', Nazaret: 'Nazareth', Capernaum: 'Capernaum', Damasco: 'Damascus', Cesarea: 'Caesarea', Samaria: 'Samaria', 'Beer-Sceba': 'Beersheba', Tiro: 'Tyre', Nebo: 'Nebo' },
    missions: [
      { name: 'Like Jonah', ref: 'Jonah 1:3', task: 'Pass two challenges in cities by the sea: Tyre, Carmel, Caesarea or Joppa.' },
      { name: 'Like Saul', ref: 'Acts 9:3', task: 'Reach Damascus and pass a challenge there.' },
      { name: 'Like David facing Goliath', ref: '1 Samuel 17:45', task: 'Pass an Expert challenge.' },
      { name: 'Like Abraham', ref: 'Genesis 12:9', task: 'Stop at both Hebron and Beersheba.' },
      { name: 'Like Moses', ref: 'Deuteronomy 34:1', task: 'Climb Nebo and pass a challenge there.' },
      { name: 'Like the Magi', ref: 'Matthew 2:1', task: 'Make two long marches.' },
      { name: 'Like the Jews of Berea', ref: 'Acts 17:11', task: 'Use “Open the Bible” and pass that challenge.' },
      { name: 'Like Solomon', ref: '1 Kings 4:29', task: 'Pass a “Who am I?” challenge using no more than three clues.' },
      { name: 'Like Elijah on Carmel', ref: '1 Kings 18:20', task: 'Pass three challenges in a row, with no mistakes in between.' },
      { name: 'Like the persistent widow', ref: 'Luke 18:1-5', task: 'Pass a challenge on the turn right after getting one wrong.' },
      { name: 'Like Jesus in Galilee', ref: 'Matthew 4:13', task: 'Stop at both Nazareth and Capernaum.' },
      { name: 'Like Esther', ref: 'Esther 4:14', task: 'Pass challenges of three different types.' }
    ]
  };
  const texts = o => ({ ...o }), IT = { levels: Object.fromEntries(LEVEL_IDS.map(l => [l, LEVELS[l].name])), types: texts(TYPES), events: texts(EVENTS), omens: texts(OMENS), missions: MISSIONS.map(({ name, ref, task }) => ({ name, ref, task })) };
  const byId = {};
  let lang;
  function setLanguage(l) {
    lang = l === 'en' ? 'en' : 'it'; BANK = BANKS[lang]; const t = lang === 'en' ? EN : IT;
    LEVEL_IDS.forEach(k => { LEVELS[k].name = t.levels[k]; });
    Object.assign(TYPES, t.types); Object.assign(EVENTS, t.events); Object.assign(OMENS, t.omens); MISSIONS.forEach((m, i) => Object.assign(m, t.missions[i]));
    Object.values(BANK.items).forEach(areas => areas.forEach(levels => Object.values(levels).flat().forEach(q => { byId[q.id] = q; })));
    return BANK;
  }
  const cityName = c => lang === 'en' ? EN.cities[c] : c;
  setLanguage('it');

  // Strada più breve da una città a tutte le altre. Passare da Gerusalemme non costa una tappa.
  function routes(from, closed) {
    const best = { [from]: { steps: 0, path: [from] } }, queue = [from];
    while (queue.length) {
      queue.sort((a, b) => best[a].steps - best[b].steps || best[a].path.length - best[b].path.length);
      const c = queue.shift();
      near[c].forEach(n => {
        if (closed && closed.includes(c) && closed.includes(n)) return;
        const steps = best[c].steps + (n === HUB ? 0 : 1), path = best[c].path.concat(n);
        if (!best[n] || steps < best[n].steps || (steps === best[n].steps && path.length < best[n].path.length)) { best[n] = { steps, path }; queue.push(n); }
      });
    }
    return best;
  }
  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function create({ teams, mode = 'media', surprises = 0, missions = false, lots = false, seen = [], rng = Math.random }) {
    if (teams.length < 1 || teams.length > 6) throw new Error('Servono da 1 a 6 squadre');
    const s = { version: 4, phase: lots ? 'lots' : 'map', drawn: false, ...(teams.length === 1 ? SOLO : MODES)[mode], round: 1, turn: 0, seen: seen.slice(), used: [], cities: {}, surprises, quiet: 0, calm: 0, deck: [], event: null, told: [], omen: null, omens: [], log: [], awards: null,
      teams: teams.map(t => ({ name: t.name, emblem: t.emblem, score: 0, seals: [], city: HUB, bible: true, barnaba: true, swaps: SWAPS, finished: false })) };
    if (missions) shuffle(MISSIONS.map((_, i) => i), rng).slice(0, teams.length).forEach((m, i) => { s.teams[i].mission = m; });
    Object.keys(CITIES).forEach(c => { s.cities[c] = { type: null, won: 0 }; });
    Object.keys(CITIES).forEach(c => assign(s, c, rng));
    return s;
  }
  // Sorteggio: chi esce comincia, le altre squadre seguono nell'ordine in cui sono state scritte
  function castLots(s, rng = Math.random) {
    if (s.phase !== 'lots' || s.drawn) return false;
    const n = Math.floor(rng() * s.teams.length); s.teams = s.teams.slice(n).concat(s.teams.slice(0, n)); s.drawn = true; return true;
  }
  function begin(s) { if (s.phase !== 'lots' || !s.drawn) return false; s.phase = s.teams[0].mission === undefined ? 'map' : 'missions'; return true; }
  function embark(s) { if (s.phase !== 'missions') return false; s.phase = 'map'; return true; }
  const left = (s, type, area, level) => BANK.items[type][area][level].filter(q => !s.used.includes(q.id));
  const stocked = (s, type, area) => LEVEL_IDS.every(l => left(s, type, area, l).length);
  // La prova di una città cambia dopo ogni visita ed è diversa da quella della città gemella
  function assign(s, city, rng) {
    const area = CITIES[city], twin = Object.keys(CITIES).find(c => c !== city && CITIES[c] === area), was = s.cities[city].type;
    const ok = Object.keys(TYPES).filter(t => t !== s.cities[twin].type && stocked(s, t, area)), fresh = ok.filter(t => t !== was);
    const open = fresh.length ? fresh : ok.length ? ok : ['diretta'], games = open.filter(t => t !== 'diretta');
    const list = games.length && rng() < .6 ? games : open; // le risposte dirette escono di rado: le altre prove fanno ragionare di più
    s.cities[city].type = list[Math.floor(rng() * list.length)];
  }

  const team = s => s.teams[s.turn];
  // Gioco solitario: una sola «squadra», il gioco corregge da solo. Senza avversari è il viaggio a farsi più duro:
  // due sigilli a qualsiasi livello, due almeno a Intermedio, gli ultimi a Esperto
  const solo = s => s.teams.length === 1;
  const passed = s => s.log.filter(x => x.ok && !x.final).length;
  const ready = s => team(s).seals.length >= s.goal && (!solo(s) || passed(s) >= (s.need || 0)); // le partite salvate prima di questa regola non hanno need
  const omen = (s, type) => !!s.omen && !s.omen.fresh && s.omen.type === type;
  const shut = (s, city) => omen(s, 'tempesta') && SEA.includes(city);
  const ways = (s, from) => routes(from, omen(s, 'briganti') ? AMBUSH : null);
  const sealLevel = (s, c) => omen(s, 'mura') ? 0 : Math.min(2, solo(s) ? Math.floor(team(s).seals.length / 2) : s.cities[c].won);
  const waiting = s => !!s.event || !!(s.omen && s.omen.fresh);
  function destinations(s) {
    const r = ways(s, team(s).city), reach = omen(s, 'acque') ? 9 : 2;
    return Object.keys(CITIES).filter(c => c !== team(s).city && r[c] && r[c].steps <= reach && !shut(s, c))
      .map(c => ({ city: c, steps: r[c].steps, area: CITIES[c], type: s.cities[c].type, won: s.cities[c].won, sealLevel: sealLevel(s, c), has: team(s).seals.includes(CITIES[c]) }))
      .sort((a, b) => a.steps - b.steps || a.has - b.has || a.city.localeCompare(b.city));
  }
  function travel(s, city) {
    const d = destinations(s).find(x => x.city === city);
    if (s.phase !== 'map' || waiting(s) || ready(s) || !d) return false;
    s.from = team(s).city; s.march = d.steps > 1 && !omen(s, 'acque'); team(s).city = city; s.phase = 'level'; return true;
  }
  function goFinal(s) { if (s.phase !== 'map' || waiting(s) || !ready(s)) return false; s.from = team(s).city; team(s).city = HUB; s.phase = 'final'; return true; }

  function draw(s, type, area, level, rng) {
    // Se una casella è esaurita si passa a un'altra prova della stessa area e dello stesso livello
    const pool = left(s, type, area, level).length ? BANK.items[type][area][level] : Object.keys(TYPES).flatMap(t => BANK.items[t][area][level]);
    const free = pool.filter(q => !s.used.includes(q.id)), list = free.length ? free : pool, fresh = list.filter(q => !s.seen.includes(q.id));
    const q = fresh.length ? fresh[Math.floor(rng() * fresh.length)] : list.slice().sort((a, b) => s.seen.indexOf(a.id) - s.seen.indexOf(b.id))[0];
    s.seen = s.seen.filter(id => id !== q.id).concat(q.id); s.used.push(q.id);
    let order; do order = shuffle([0, 1, 2, 3], rng); while (q.type === 'ordine' && order.every((v, i) => v === i));
    Object.assign(s, { phase: 'trial', step: 'think', item: { id: q.id, order }, clues: 1, pick: null, seq: [], others: s.teams.map(() => null), ok: null, why: false, quiz: null, shown: false, cut: [] });
    if (solo(s) && q.type === 'diretta') s.quiz = 0; // in solitario le risposte dirette sono sempre la serie di tre domande
  }
  // In solitario, in «Chi sono?» e «Indovina il verso» prima si pensa e poi si guardano le quattro risposte: da lì niente altri indizi né cambi
  const canShow = s => solo(s) && s.phase === 'trial' && s.step === 'think' && !s.shown && ['chi', 'verso'].includes(byId[s.item.id].type);
  function showOptions(s) { if (!canShow(s)) return false; s.shown = true; return true; }
  // In solitario Barnaba toglie due risposte sbagliate
  const canHint = s => solo(s) && s.phase === 'trial' && s.step === 'think' && !s.final && !!team(s).barnaba && byId[s.item.id].type !== 'ordine' && !canShow(s);
  function useHint(s, rng = Math.random) {
    if (!canHint(s)) return false;
    team(s).barnaba = false; s.cut = shuffle(LETTERS.filter(l => l !== trial(s).right), rng).slice(0, 2); if (s.cut.includes(s.pick)) s.pick = null; return true;
  }
  const canSwap = s => s.phase === 'trial' && s.step === 'think' && !s.shown && (!quizzing(s) || (solo(s) && s.quiz === 0)) && !!swapsLeft(s);
  const canLevel = (s, level) => !s.march || level !== 'semplice';
  const givesSeal = (s, i, level) => { const c = s.teams[s.turn].city; return !s.teams[i].seals.includes(CITIES[c]) && LEVEL_IDS.indexOf(level) >= sealLevel(s, c); };
  function chooseLevel(s, level, rng = Math.random) {
    if (s.phase !== 'level' || !canLevel(s, level)) return false;
    const c = team(s).city; s.level = level; s.final = false; s.ally = null; s.opened = false; s.halved = 0;
    draw(s, s.cities[c].type, CITIES[c], level, rng); return true;
  }
  function startFinal(s, area, rng = Math.random) { s.level = 'intermedio'; s.final = true; s.ally = null; s.opened = false; s.halved = 0; s.finalArea = area; draw(s, 'diretta', area, 'intermedio', rng); }
  const swapsLeft = s => team(s).swaps ?? SWAPS; // le partite salvate prima di questa regola non hanno il conto
  function redraw(s, rng = Math.random) {
    if (!canSwap(s)) return false;
    const q = byId[s.item.id]; team(s).swaps = swapsLeft(s) - 1; s.halved = (s.halved || 0) + 1;
    draw(s, q.type, q.area, q.level, rng); return true;
  }

  // Risposta diretta con le opzioni: diventano tre domande e ci si ferma al primo errore. s.quiz conta quelle già superate
  const quizzing = s => typeof s.quiz === 'number'; // nelle partite salvate prima di questa regola il campo non c'è
  function canQuiz(s) {
    if (s.phase !== 'trial' || s.step !== 'think' || s.final || quizzing(s)) return false;
    const q = byId[s.item.id]; return q.type === 'diretta' && left(s, 'diretta', q.area, q.level).length > 1;
  }
  function useQuiz(s) { if (!canQuiz(s)) return false; s.quiz = 0; s.pick = null; return true; }
  const more = s => quizzing(s) && s.step === 'verdict' && s.ok === true && s.quiz < 2;
  function nextQuestion(s, rng = Math.random) {
    if (!more(s)) return false;
    const q = byId[s.item.id], n = s.quiz + 1; draw(s, 'diretta', q.area, q.level, rng); s.quiz = n; return true;
  }

  const trial = s => resolve(s.item);
  function resolve(item) {
    const q = byId[item.id], order = item.order;
    return { ...q, options: order.map(i => q.options[i]), right: LETTERS[order.indexOf(0)], sequence: [0, 1, 2, 3].map(i => LETTERS[order.indexOf(i)]) };
  }
  const canBible = s => s.phase === 'trial' && s.step === 'think' && !!team(s).bible && byId[s.item.id].type !== 'verso'; // lì la Bibbia è già aperta
  function useBible(s) { if (!canBible(s)) return false; team(s).bible = false; s.opened = true; return true; }
  // Con due squadre l'alleata sarebbe sempre l'unica avversaria: l'aiuto non avrebbe effetto
  const canBarnaba = s => s.teams.length > 2 && s.phase === 'trial' && s.step === 'think' && !s.final && !s.quiz && s.ally === null && team(s).barnaba; // non a serie già cominciata
  function useBarnaba(s, i) {
    if (!canBarnaba(s) || i === s.turn || !s.teams[i]) return false;
    team(s).barnaba = false; s.ally = i; return true;
  }
  function nextClue(s) { if (s.clues < 5 && !s.shown) s.clues++; }
  function choose(s, letter) { // risposta della squadra di turno per intruso e ordine
    if ((s.cut || []).includes(letter)) return;
    if (trial(s).type === 'ordine') s.seq = s.seq.includes(letter) ? s.seq.slice(0, s.seq.indexOf(letter)) : s.seq.concat(letter);
    else s.pick = s.pick === letter ? null : letter;
  }
  const complete = s => { const t = trial(s).type; return t === 'ordine' ? s.seq.length === 4 : t === 'intruso' || quizzing(s) || solo(s) ? !!s.pick : true; };
  const rivals = s => s.teams.map((t, i) => i).filter(i => i !== s.turn && i !== s.ally);
  function answer(s, i, letter) { s.others[i] = s.others[i] === letter ? null : letter; }
  function reveal(s) {
    const t = trial(s); s.step = 'verdict';
    if (t.type === 'ordine') s.ok = t.sequence.every((l, i) => l === s.seq[i]);
    if (t.type !== 'ordine' && (t.type === 'intruso' || quizzing(s) || solo(s))) s.ok = s.pick === t.right;
  }
  function back(s) { s.step = 'think'; s.ok = null; s.why = false; s.others = s.teams.map(() => null); }
  // Punti della prova: quelli pieni e quelli rimasti dopo i cambi, ognuno dei quali dimezza
  function worth(s) {
    if (s.final) return FINAL;
    const type = byId[s.item.id].type;
    return (type === 'chi' ? 600 - s.clues * 100 : BASE[type]) * LEVELS[s.level].mult;
  }
  const halve = (s, n, times = s.halved || 0) => Math.round(n / 2 ** times);
  const quizValue = (s, n) => halve(s, QUIZ[n] * LEVELS[s.level].mult);
  const value = s => halve(s, worth(s)), why = s => halve(s, WHY);
  // La stella premia chi supera la prova nella città che illumina
  const starred = s => !s.final && omen(s, 'stella') && s.omen.city === team(s).city;
  // Effetto della prova, calcolato ma non ancora applicato: l'animatore può ancora correggere
  function outcome(s) {
    const gains = s.teams.map(() => 0), seals = [];
    if (more(s)) return { gains, seals }; // la serie continua: i punti si contano alla fine
    if (s.ok) [s.turn, s.ally].filter(i => i !== null).forEach(i => {
      gains[i] = value(s) + (s.why ? why(s) : 0) + (starred(s) ? STAR : 0);
      if (!s.final && givesSeal(s, i, s.level)) seals.push(i);
    });
    else if (s.ok === false) {
      if (quizzing(s) && !s.final) [s.turn, s.ally].filter(i => i !== null).forEach(i => { gains[i] = quizValue(s, s.quiz); });
      const t = trial(s); rivals(s).forEach(i => { if (t.type === 'ordine' ? s.others[i] === 'ok' : s.others[i] === t.right) gains[i] = OTHERS * LEVELS[s.level].mult; });
    }
    return { gains, seals };
  }
  function next(s, rng = Math.random) {
    if (s.phase !== 'trial' || s.step !== 'verdict' || s.ok === null || more(s)) return false;
    const { gains, seals } = outcome(s), city = team(s).city;
    s.log.push({ team: s.turn, ally: s.ally, id: s.item.id, type: byId[s.item.id].type, city, level: s.level, ok: s.ok, clues: s.clues, bible: !!s.opened, swaps: s.halved || 0, march: !s.final && !!s.march, final: s.final, gain: gains[s.turn], seal: seals.includes(s.turn) });
    s.teams.forEach((t, i) => { t.score += gains[i]; });
    if (s.final) { if (s.ok) team(s).finished = true; }
    else {
      seals.forEach(i => s.teams[i].seals.push(CITIES[city]));
      if (seals.length) s.cities[city].won++;
      assign(s, city, rng);
      restock(s, rng);
    }
    s.item = null; s.phase = 'map';
    const newRound = ++s.turn === s.teams.length;
    if (newRound) {
      s.turn = 0; s.omen = null;
      if (s.teams.some(t => t.finished) || s.round === s.rounds) finish(s);
      else s.round++;
    }
    if (s.phase === 'map') { if (surprise(s, rng)) prepareEvent(s, rng); else if (newRound && twist(s, rng)) prepareOmen(s, rng); }
    return true;
  }
  // Fine del viaggio: le missioni riuscite valgono punti prima della classifica
  function finish(s) {
    s.phase = 'end';
    s.awards = s.teams.map((t, i) => t.mission === undefined ? null : MISSIONS[t.mission].test(s.log.filter(x => x.team === i && !x.final)));
    s.awards.forEach((ok, i) => { if (ok) s.teams[i].score += MISSION; });
  }

  // ---------- Imprevisti ----------
  // A squadre si sorteggia a ogni giro. In solitario un giro è un turno solo: dopo ogni imprevisto passano sempre alcuni turni tranquilli
  function twist(s, rng) {
    if (!s.surprises) return false;
    if (!solo(s)) return rng() < OMEN_CHANCE[s.surprises];
    const [rest, chance] = SOLO_OMEN[s.surprises]; s.calm = (s.calm || 0) + 1;
    if (s.calm < rest || rng() >= chance) return false;
    s.calm = 0; return true;
  }
  // Nessuno si ripete finché non sono usciti tutti; resta «fresh» finché l'animatore non lo legge
  function prepareOmen(s, rng = Math.random, type) {
    if (s.omens.length === Object.keys(OMENS).length) s.omens = [];
    const free = Object.keys(OMENS).filter(o => !s.omens.includes(o)); type = type || free[Math.floor(rng() * free.length)]; s.omens.push(type);
    s.omen = { type, fresh: true };
    if (type === 'stella') { const c = Object.keys(CITIES).filter(k => !s.teams.some(t => t.city === k)); s.omen.city = c[Math.floor(rng() * c.length)]; }
  }
  const needy = s => { const r = ranking(s), last = s.teams[r.at(-1)]; return r.filter(i => cmp(s.teams[i], last) === 0).sort((a, b) => a - b); };
  // Restituisce i punti guadagnati subito (solo la manna ne dà)
  function acceptOmen(s) {
    if (s.phase !== 'map' || !s.omen || !s.omen.fresh) return false;
    const gains = s.teams.map(() => 0); s.omen.fresh = false;
    if (s.omen.type === 'manna') {
      needy(s).forEach(i => { const t = s.teams[i]; if (t.bible && t.barnaba) gains[i] = MANNA; t.bible = t.barnaba = true; });
      s.teams.forEach((t, i) => { t.score += gains[i]; }); s.omen = null;
    }
    return gains;
  }

  // Ricordi del viaggio per la schermata finale
  function memories(s) {
    const own = i => s.log.filter(x => x.team === i), ok = s.log.filter(x => x.ok && !x.final), out = {};
    out.hardest = ok.slice().sort((a, b) => LEVEL_IDS.indexOf(b.level) - LEVEL_IDS.indexOf(a.level) || b.gain - a.gain)[0] || null;
    const best = f => { const v = s.teams.map((_, i) => f(own(i))), m = Math.max(...v); return m ? { n: m, teams: v.flatMap((x, i) => x === m ? [i] : []) } : null; };
    out.traveller = best(L => new Set(L.filter(x => !x.final).map(x => x.city)).size);
    out.streak = best(L => { let m = 0, n = 0; L.forEach(x => { n = x.ok ? n + 1 : 0; m = Math.max(m, n); }); return m; });
    out.friends = s.log.filter(x => x.ally !== null && x.ok).map(x => [x.team, x.ally]);
    out.reread = [...new Set(s.log.filter(x => !x.ok).map(x => byId[x.id].ref).filter(r => !/^(Indice|Da|Contents|From) |–/.test(r)))].slice(-6);
    return out;
  }
  const restock = (s, rng) => Object.keys(CITIES).forEach(c => { if (!stocked(s, s.cities[c].type, CITIES[c])) assign(s, c, rng); });

  // ---------- Sorprese ----------
  // Mai in due turni di fila; il caso non dipende dal numero di squadre, ma solo dai giri
  function surprise(s, rng) {
    s.quiet++;
    if (solo(s) || !s.surprises || s.quiet < 2) return false; // le sorprese sono sfide tra squadre
    const [perRound, limit] = CHANCE[s.surprises], n = s.teams.length;
    return s.quiet >= Math.ceil(limit * n) || rng() < perRound / n;
  }
  // La sorpresa resta sigillata (step 'closed') sulla mappa finché l'animatore non la apre
  function prepareEvent(s, rng = Math.random, type) {
    if (!s.deck.length) s.deck = s.told.length ? shuffle(Object.keys(EVENTS), rng) : ['tutti', ...shuffle(Object.keys(EVENTS).slice(1), rng)];
    if (s.deck[0] === s.lastEvent) s.deck.push(s.deck.shift());
    type = type || s.deck.shift(); s.lastEvent = type;
    const ev = { type, step: 'closed', win: null, votes: s.teams.map(() => null), out: [], found: [], turn: ranking(s).at(-1) };
    if (type === 'tutti') {
      const pool = Object.values(BANK.items.diretta).flatMap(a => a.semplice.concat(a.intermedio)), free = pool.filter(q => !s.used.includes(q.id)), list = free.length ? free : pool, fresh = list.filter(q => !s.seen.includes(q.id));
      const from = fresh.length ? fresh : list, q = from[Math.floor(rng() * from.length)];
      ev.item = { id: q.id, order: shuffle([0, 1, 2, 3], rng) };
      s.seen = s.seen.filter(id => id !== q.id).concat(q.id); s.used.push(q.id); s.told.push(q.id); restock(s, rng);
    } else {
      const all = BANK.events[type].map((_, i) => i), free = all.filter(i => !s.told.includes(type + i)), list = free.length ? free : all;
      ev.n = list[Math.floor(rng() * list.length)]; s.told.push(type + ev.n);
    }
    s.event = ev; s.quiet = 0;
  }
  function openEvent(s) { if (!s.event || s.phase !== 'map') return false; s.phase = 'event'; s.event.step = 'intro'; return true; }
  const content = s => s.event.type === 'tutti' ? resolve(s.event.item) : BANK.events[s.event.type][s.event.n];
  const coroGoal = s => Math.max(5, content(s).items.length - 2);
  const alive = s => s.teams.map((t, i) => i).filter(i => !s.event.out.includes(i));
  function pass(s) { const n = s.teams.length; do s.event.turn = (s.event.turn + 1) % n; while (s.event.out.includes(s.event.turn)); }
  function knockOut(s) { s.event.out.push(s.event.turn); pass(s); if (alive(s).length === 1) s.event.step = 'done'; }
  function reopenEvent(s) { if (s.event.type === 'catena') s.event.turn = s.event.out.pop(); s.event.step = 'play'; }
  function eventWinners(s) {
    const ev = s.event, all = s.teams.map((t, i) => i);
    if (ev.step !== 'done') return [];
    if (ev.type === 'tutti') { const r = content(s).right; return all.filter(i => ev.votes[i] === r); }
    if (ev.type === 'coro') return ev.found.length >= coroGoal(s) ? all : [];
    if (ev.type === 'catena') return alive(s);
    if (ev.win === null) return [];
    return ev.type === 'mimo' ? all.filter(i => i === ev.win || i === ev.turn) : [ev.win];
  }
  // Premio: punti e, se era già stato usato, di nuovo l'aiuto della Bibbia
  function closeEvent(s) {
    if (s.phase !== 'event') return false;
    eventWinners(s).forEach(i => { s.teams[i].score += PRIZE; s.teams[i].bible = true; });
    s.event = null; s.phase = 'map'; return true;
  }

  // Prima chi ha superato la prova finale, poi i sigilli, poi i punti
  const cmp = (a, b) => b.finished - a.finished || (a.finished ? 0 : b.seals.length - a.seals.length) || b.score - a.score;
  const ranking = s => s.teams.map((t, i) => i).sort((a, b) => cmp(s.teams[a], s.teams[b]));
  const winners = s => { const r = ranking(s); return r.filter(i => cmp(s.teams[i], s.teams[r[0]]) === 0); };

  return { solo, passed, canShow, showOptions, canHint, useHint, canSwap, quizzing, canQuiz, useQuiz, more, nextQuestion, quizValue, setLanguage, cityName, HUB, LETTERS, LEVELS, LEVEL_IDS, TYPES, MODES, SOLO, CITIES, ROADS, OTHERS, FINAL, WHY, SWAPS, SEARCH, byId, routes, create, castLots, begin, team, ready, destinations, travel, goFinal, canLevel, givesSeal, chooseLevel, startFinal, redraw, swapsLeft, worth, halve, why, trial, canBible, useBible, canBarnaba, useBarnaba, nextClue, choose, complete, rivals, answer, reveal, back, value, outcome, next, ranking, winners, EVENTS, PRIZE, prepareEvent, openEvent, content, coroGoal, alive, pass, knockOut, reopenEvent, eventWinners, closeEvent, OMENS, SEA, AMBUSH, STAR, MANNA, MISSION, MISSIONS, omen, shut, ways, starred, prepareOmen, acceptOmen, needy, embark, memories };
});
