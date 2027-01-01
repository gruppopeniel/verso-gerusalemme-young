(function () {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], G = window.Game, SC = window.Scene;
let BANK = window.BANK;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Salvataggio nel browser ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('vgyoung.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('vgyoung.' + k, JSON.stringify(v)); } catch { /* memoria non disponibile: si gioca lo stesso */ } },
  del(k) { try { localStorage.removeItem('vgyoung.' + k); } catch { /* idem */ } }
};
const EMBLEMS = [['Stella di Davide', 'magen', '#255f94', 'Star of David'], ['Menorà', 'menora', '#a8620c', 'Menorah'], ['Melograno', 'melograno', '#b3382c', 'Pomegranate'], ['Shofar', 'shofar', '#2d6b3f', 'Shofar'], ['Arpa di Davide', 'arpa', '#7a4391', 'David\'s Harp'], ['Tavole della legge', 'tavole', '#3d5058', 'Stone Tablets']];
const prefs = Object.assign({ sound: true, music: .5, vol: .5, motion: true, timer: 45, big: true, mode: 'media', surprises: 1, missions: true, soloName: '', soloEmblem: 0, count: 4, names: [] }, store.get('prefs', {}));
// ---------- Lingua ----------
// Chi ha già giocato resta in italiano; a chi arriva per la prima volta con un browser in inglese il gioco si apre in inglese
if (!['it', 'en'].includes(prefs.lang)) prefs.lang = !store.get('prefs', null) && /^en\b/i.test(navigator.language || '') ? 'en' : 'it';
const tr = (it, en) => prefs.lang === 'en' ? en : it;
const teamName = i => tr(EMBLEMS[i][0], EMBLEMS[i][3]);
// I nomi dati dal gioco seguono la lingua, quelli scritti dalle squadre no
const GIVEN = [...EMBLEMS.map(e => [e[0], e[3]]), ['Voi', 'You'], ['Altra squadra', 'Other team']];
const rename = g => { if (g) g.teams.forEach(t => { const n = G.solo(g) ? [['Tu', 'You']].find(p => p.includes(t.name)) : GIVEN.find(p => p.includes(t.name)); if (n) t.name = tr(...n); }); };
function applyLang() {
  BANK = G.setLanguage(prefs.lang); G.byId.demo = demoItem();
  document.documentElement.lang = prefs.lang; document.title = tr('Verso Gerusalemme Young – il gioco biblico a squadre per ragazzi', 'The Road to Jerusalem Young – the Bible team game for young people');
  $('#tools').setAttribute('aria-label', tr('Comandi', 'Controls')); $$('#map .city').forEach(el => { el.querySelector('text').textContent = G.cityName(el.dataset.city); });
  rename(game); rename(saved);
}
function setLang(l) {
  if (screen === 'setup') readNames();
  prefs.lang = l; savePrefs(); applyLang(); if (game) save(); render();
  if (ui.show && $('.arrival')) $('.arrival .slot').innerHTML = arrivalCaption(); // l'arrivo è un'animazione: si cambia solo la didascalia
}
if (prefs.music) prefs.vol = prefs.music;
const load = () => { const g = store.get('game', null);
  try { if (!g || g.version !== 4 || g.phase === 'end' || !(g.teams.length >= 1)) return null; if (g.item) G.trial(g); if (g.event) G.content(g); return g; } catch { return null; } };
let game = load(), saved = null, screen = 'home', ui = {}, clock = null, moving = false;
const demo = () => !!(game && game.demo);
// Gioco solitario: i testi danno del tu. one() sceglie tra la frase per chi gioca da solo e quella per le squadre
const solo = () => !!game && screen === 'play' && G.solo(game), one = (alone, teams) => solo() ? alone : teams;
const savePrefs = () => store.set('prefs', prefs);
function save() { if (demo()) return; store.set('game', game); store.set('seen', game.seen); }

// ---------- Icone ----------
const P = {
  magen: '<path fill="none" stroke="currentColor" stroke-width="2.300" stroke-linejoin="miter" d="M12 1.800L20.800 17H3.200zM12 22.200L3.200 7h17.600z"/>',
  menora: '<path fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" d="M12 5v16M2.500 5.500a9.500 9.500 0 0 0 19 0M5.700 5.500a6.300 6.300 0 0 0 12.600 0M8.900 5.500a3.100 3.100 0 0 0 6.200 0M7 21.800h10"/><path d="M2.500.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM5.700.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM8.900.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM12 .3q1.800 2.200 0 4-1.800-1.800 0-4zM15.100.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM18.300.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM21.500.8q1.700 2 0 3.500-1.700-1.500 0-3.500z"/>',
  melograno: '<path fill-rule="evenodd" d="M7.500.8l2.300 1.700L12 .3l2.200 2.200L16.500.8l-1.300 5.400A8.600 8.600 0 1 1 8.800 6.200zM12 9.200a5.200 5.200 0 0 0-5 5.600c.3 2.800 2.400 4.900 5 4.900s4.700-2.100 5-4.900a5.200 5.200 0 0 0-5-5.600z"/><circle cx="12" cy="11.600" r="1.300"/><circle cx="9.500" cy="14" r="1.300"/><circle cx="14.500" cy="14" r="1.300"/><circle cx="12" cy="14.800" r="1.300"/><circle cx="10.600" cy="17.400" r="1.200"/><circle cx="13.600" cy="17.400" r="1.200"/>',
  shofar: '<path d="M.8 17.800C7 18.300 10.800 15.500 12.200 10.500 13.200 7 13.800 3.800 15.800 1l7.500 4.200c-2.300 3-2 5.800-3.600 9.300C17 20.300 9 22.800.8 20.300z"/>',
  arpa: '<path fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" d="M5 2C.5 9 3 19 8.500 21.500h7C21 19 23.500 9 19 2M3.200 6.500h17.600"/><path fill="none" stroke="currentColor" stroke-width="1.300" d="M8 6.500v14M10.700 6.500v14M13.300 6.500v14M16 6.500v14"/>',
  tavole: '<path fill-rule="evenodd" d="M1.500 22V8a5 5 0 0 1 10 0v14zM12.500 22V8a5 5 0 0 1 10 0v14zM4 8.500v1.500h5V8.500zM4 12v1.500h5V12zM4 15.500V17h5v-1.500zM15 8.500v1.500h5V8.500zM15 12v1.500h5V12zM15 15.500V17h5v-1.500z"/>',
  note: '<path d="M9 3l12-2v15.500a3.500 3 0 1 1-2.500-2.900V6l-7 1.200v11.300A3.500 3 0 1 1 9 15.600z"/>',
  help: '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M7 8c0-7 10.500-6.500 10.500-.5 0 4-5.500 4-5.500 8"/><circle cx="12" cy="21" r="2"/>',
  boat: '<path d="M2 15h20l-3.500 6h-13zM11.500 2v11H4zM13.500 5l6 8h-6z"/>',
  tree: '<path d="M12 1a6 6 0 0 1 5.800 7.500A5 5 0 0 1 16 18h-2.500v5h-3v-5H8A5 5 0 0 1 6.200 8.500 6 6 0 0 1 12 1z"/>',
  scroll: '<path fill-rule="evenodd" d="M5 2h14a3 3 0 0 1 0 6v8a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6V8a3 3 0 0 1 0-6zm3 8v1.800h8V10zm0 3.600v1.800h6v-1.800z"/>',
  flame: '<path d="M13 1c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-2 3-5 2-9z"/>',
  people: '<circle cx="8" cy="7" r="4"/><circle cx="17" cy="8.500" r="3"/><path d="M1 21c0-6 3-8.500 7-8.500s7 2.500 7 8.500zM16.500 21c0-3.500-.800-6-2-7.700C19 12 23 14.500 23 21z"/>',
  mount: '<path d="M1 21L9 5l5 9 2.500-4L23 21z"/>',
  city: '<path fill-rule="evenodd" d="M2 22V9l3-3 3 3v3h1V6l3-5 3 5v6h1V9l3-3 3 3v13h-7v-5a3 3 0 0 0-6 0v5z"/>',
  book: '<path d="M11 5C8 3 5 3 2 3.500V20c3-.500 6-.500 9 1.500zM13 5c3-2 6-2 9-1.500V20c-3-.500-6-.500-9 1.500z"/>',
  sound: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mute: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  full: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  gear: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/>',
  horn: '<path d="M2 9c8 1 12-1 18-7l2 14c-5-3-9-4-13-2l1 6H6l-1-6-3-1z"/>',
  mask: '<path fill-rule="evenodd" d="M3 3c6 2 12 2 18 0 1 10-2 17-9 19C5 20 2 13 3 3zm3 6c1.500-1.500 3.500-1.500 5 0-1.500 1-3.500 1-5 0zm7 0c1.500-1.500 3.500-1.500 5 0-1.500 1-3.500 1-5 0zm-5 5c2 3 6 3 8 0-2.500 1-5.500 1-8 0z"/>',
  chain: '<g fill="none" stroke="currentColor" stroke-width="2.600"><rect x="1.500" y="8" width="12" height="8" rx="4"/><rect x="10.500" y="8" width="12" height="8" rx="4"/></g>',
  gift: '<path fill-rule="evenodd" d="M3 4h18v16H3zm2.500 2L12 11.500 18.500 6zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
  storm: '<path d="M7 14a5 5 0 0 1 .5-10A6 6 0 0 1 19 6a4 4 0 0 1 0 8z"/><path d="M8 16l-2 5M13 16l-2 6M18 16l-2 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  robber: '<path d="M2 1l13 11 2-2 2 2-2.500 2.500 5 5-2 2-5-5L12 19l-2-2 2-2L1 3z"/>',
  waters: '<path d="M1 3c5 1 8 4 8 9s-2 8-5 10H1zM23 3c-5 1-8 4-8 9s2 8 5 10h3z"/><path d="M12 6v15" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2.500"/>',
  star: '<path d="M12 0l2 9 7 2-7 2-2 11-2-11-7-2 7-2z"/>',
  walls: '<path d="M1 22v-9h8v9zM10 22v-5h7v5zM18 22v-9h5v9zM3 11l5-3 2 5-3 0zM12 14l1-6 6 2-2 5z"/>',
  bread: '<path d="M2 14c0-6 5-9 10-9s10 3 10 9c0 3-2 5-4 5H6c-2 0-4-2-4-5zm5-4l2 4M11.500 8.500l1 5M16 10l0 4" fill-rule="evenodd"/>',
  eye: '<path fill-rule="evenodd" d="M12 5c6 0 10 7 10 7s-4 7-10 7S2 12 2 12s4-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
  home: '<path d="M12 2L1 12h3v9h6v-6h4v6h6v-9h3z"/>'
};
const icon = (n, attr = 'class="i"') => `<svg ${attr} viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const tk = e => `<span class="tk" style="--t:${EMBLEMS[e][2]}">${icon(EMBLEMS[e][1])}</span>`;
const seal = (area, on = true) => `<span class="seal ${on ? '' : 'no'}" title="${BANK.areas[area].name}">${icon(BANK.areas[area].icon)}</span>`;
const pts = n => n.toLocaleString(tr('it-IT', 'en-GB'));
const listing = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} ${tr('e', 'and')} ${a.at(-1)}` : a[0];
const calm = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Suoni ----------
let ac;
function tone(notes, type = 'triangle', len = .16, gap = .11) {
  if (!prefs.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); });
  } catch { /* audio non disponibile */ }
}
const sfx = { halve: () => tone([440, 220, 165], 'square', .12, .09), tap: () => tone([330], 'sine', .07), go: () => tone([294, 392]), foot: n => tone([n % 2 ? 196 : 220], 'sine', .08), land: () => tone([294, 440, 587], 'triangle', .3, .07), key: n => { tone([110, 82], 'square', .14, .04); tone([523 * 1.122 ** n], 'triangle', .6); }, rumble: () => tone([48, 55, 44, 52, 46, 41], 'sawtooth', .6, .2), tick: () => tone([700], 'sine', .05), time: () => tone([392, 330, 262], 'triangle', .3, .2), others: () => tone([440, 554]), right: () => tone([392, 494, 587, 784], 'triangle', .35), wrong: () => tone([262, 233], 'sine', .35, .2), stamp: () => tone([98, 82], 'square', .12, .05), horn: () => tone([196, 294, 392, 392], 'sawtooth', .28, .17), storm: () => tone([70, 62, 55, 66, 50], 'sawtooth', .5, .16), star: () => tone([784, 988, 1175, 1568, 1175], 'sine', .7, .14), gates: () => tone([147, 196, 220, 294, 294, 392], 'sawtooth', .5, .24), win: () => tone([392, 392, 494, 587, 494, 587, 784], 'triangle', .45, .16) };

// ---------- Musica ----------
// Suoni d'ambiente degli imprevisti: si sentono prima di vedere la scena e finiscono quando si riparte.
// Ogni strato è rumore filtrato: [filtro, frequenza, volume, ondeggiamento al secondo]
const AIR = { tempesta: [['highpass', 1800, .12, .13], ['bandpass', 420, .4, .09]], briganti: [['bandpass', 520, .4, .16]], acque: [['lowpass', 500, .45, .22]], stella: [['bandpass', 900, .12, .1]], mura: [['lowpass', 110, .9, .5]], manna: [['bandpass', 700, .25, .12]] };
let air = null, noise;
function thunder(delay) {
  const t = ac.currentTime + delay, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noise; f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(60, t + 2.4);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.8, t + .09); g.gain.exponentialRampToValueAtTime(.0001, t + 2.8); n.connect(f).connect(g).connect(air.out); n.start(t); n.stop(t + 3);
}
function ambience() {
  const type = screen === 'play' && fresh() && !demo() && prefs.sound ? game.omen.type : '';
  if (air && air.type !== type) { const a = air; air = null; clearInterval(a.timer); a.out.gain.setTargetAtTime(0, ac.currentTime, .5); a.nodes.forEach(n => n.stop(ac.currentTime + 3)); }
  if (!type) return delete document.documentElement.dataset.air;
  try {
    if (!air) {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!document.hidden) ac.resume();
      if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      air = { type, out: ac.createGain(), nodes: [] }; air.out.gain.value = 0; air.out.connect(ac.destination);
      AIR[type].forEach(([kind, freq, vol, rate], i) => {
        const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), depth = ac.createGain();
        n.buffer = noise; n.loop = true; f.type = kind; f.frequency.value = freq; g.gain.value = vol; l.frequency.value = rate; depth.gain.value = vol * .5;
        l.connect(depth).connect(g.gain); n.connect(f).connect(g).connect(air.out); n.start(0, i); l.start(); air.nodes.push(n, l);
      });
      if (type === 'tempesta') { thunder(2.5); air.timer = setInterval(() => { if (air && !document.hidden) thunder(0); }, 9000); }
    }
    air.out.gain.setTargetAtTime(ui.omen ? 1 : .5, ac.currentTime, .8); document.documentElement.dataset.air = type;
  } catch { air = null; }
}
// I due brani (viaggio e arrivo) si calcolano una volta sola, fuori dalla pagina principale; si parte dal primo tocco (lo chiedono i browser)
const RATE = 24000, tunes = {}; let song = null, songGain, songName = '';
const wanted = () => screen === 'play' && game && !demo() && (['final', 'end'].includes(game.phase) || (game.phase === 'trial' && game.final)) ? 'arrivo' : 'viaggio';
function music() {
  const name = wanted();
  if (!prefs.music && !song) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!document.hidden) ac.resume();
    if (song && songName === name) return songGain.gain.setTargetAtTime(prefs.music * (fresh() && !demo() && prefs.sound ? .07 : .22), ac.currentTime, .4);
    if (tunes[name] === 'wait') return;
    if (tunes[name]) {
      if (song) { const old = song; songGain.gain.setTargetAtTime(0, ac.currentTime, .3); old.stop(ac.currentTime + 1.5); }
      song = ac.createBufferSource(); song.buffer = tunes[name]; song.loop = true; songGain = ac.createGain(); songGain.gain.value = 0; songName = name;
      song.connect(songGain).connect(ac.destination); song.start(); document.documentElement.dataset.music = 'on'; document.documentElement.dataset.tune = name; return music();
    }
    tunes[name] = 'wait';
    const play = data => { const buf = ac.createBuffer(1, data.length, RATE); buf.copyToChannel(data, 0); tunes[name] = buf; music(); };
    const here = () => setTimeout(() => play(window.Music.render(RATE, name)), 50);
    try {
      const url = URL.createObjectURL(new Blob([`const M=(${window.Music.source})();const x=M.render(${RATE},'${name}');postMessage(x,[x.buffer])`], { type: 'text/javascript' })), w = new Worker(url);
      w.onmessage = e => { w.terminate(); URL.revokeObjectURL(url); play(e.data); }; w.onerror = e => { e.preventDefault(); w.terminate(); here(); };
    } catch { here(); }
  } catch { /* audio non disponibile */ }
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// Nella ricerca del versetto il tempo c'è sempre, anche se per le altre prove è spento
const searching = () => !!game && game.phase === 'trial' && game.step === 'think' && G.trial(game).type === 'verso' && !game.shown;
const trialTime = () => searching() ? G.SEARCH[game.level] : prefs.timer;
function stopClock() { clearInterval(clock); clock = null; }
function startClock(sec) {
  stopClock(); ui.time = ui.span = sec; if (!sec) return;
  const end = Date.now() + sec * 1000;
  clock = setInterval(() => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), n = $('.clock'); if (s === ui.time) return;
    ui.time = s; if (n) { n.textContent = s || tr('Tempo!', 'Time!'); n.classList.toggle('low', s <= 5); }
    const sand = $('.sand i'); if (sand) sand.style.transform = `scaleX(${s / ui.span})`;
    if (!s) { stopClock(); sfx.time(); if (searching()) solo() ? acts.options() : render(); } else if (s <= 5) sfx.tick();
  }, 100);
}

// ---------- Mappa ----------
const POS = { Damasco: [784, 119], Tiro: [482, 168], Capernaum: [576, 281], Carmelo: [430, 363], Nazaret: [523, 385], Cesarea: [390, 449], Samaria: [482, 508], Ioppe: [353, 577], Gerico: [622, 602], Gerusalemme: [470, 655], Nebo: [712, 716], Ebron: [430, 769], 'Beer-Sceba': [333, 851] };
const roadD = ([a, b], i) => { const p = POS[a], q = POS[b], k = i % 2 ? .12 : -.12; return `M${p}Q${(p[0] + q[0]) / 2 + (q[1] - p[1]) * k} ${(p[1] + q[1]) / 2 - (q[0] - p[0]) * k} ${q}`; };
$('#map').innerHTML = `<svg viewBox="0 0 1000 900" preserveAspectRatio="xMinYMid meet"><g id="cam"><image href="img/mappa.webp" x="-300" y="-200" width="2050" height="1300"/><rect id="tint" x="-300" y="-200" width="2050" height="1300"/><g id="stars">${Array.from({ length: 26 }, (_, i) => `<circle class="star" cx="${(i * 97) % 330 - 60}" cy="${(i * 53) % 330 - 60}" r="${1 + i % 3 * .6}" fill="#fff6d8" style="--n:${i % 7}"/>`).join('')}</g><defs><radialGradient id="halo"><stop offset="0" stop-color="#fff3b8"/><stop offset=".4" stop-color="#ffd35e" stop-opacity=".55"/><stop offset="1" stop-color="#ffc23c" stop-opacity="0"/></radialGradient></defs>
  <g transform="translate(150 430)"><g class="ship"><g stroke="#4a2c17" stroke-width="2.4" stroke-linejoin="round"><path d="M-46 0H50L34 24H-32z" fill="#a8743f"/><path d="M2 0V-72" fill="none"/><path d="M-32-62Q4-52 36-62 30-34 38-10 2-20-34-10-24-36-32-62z" fill="#f4e4ba"/><path d="M-30 9H44M2-72l16 5-16 5" fill="#a32a1c"/><path d="M-66 30q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g><g transform="translate(196 575)"><g class="fish"><g stroke="#4a2c17" stroke-width="2.4" fill="#6f8d86" stroke-linejoin="round"><path d="M-50 8C-46-24 10-34 36-4 46-6 50-20 62-24 58-8 60 2 66 14 52 14 44 10 38 8z"/><circle cx="-26" cy="-8" r="2.6" fill="#4a2c17"/><path d="M-48 4q14 6 26 0" fill="none"/><path d="M-14-24q-4-14-14-14m14 14q2-16 12-16" fill="none"/><path d="M-66 12q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g>
  <g class="birds" fill="none" stroke="#4a2c17" stroke-width="2.4" stroke-linecap="round"><path d="M0 0q8-9 14 0q6-9 14 0"/><path d="M34 16q7-8 12 0q5-8 12 0"/><path d="M-18 24q6-7 11 0q5-7 11 0"/></g>
  ${G.ROADS.map((r, i) => `<path class="road" d="${roadD(r, i)}"/>`).join('')}
  <circle class="halo" cx="470" cy="640" r="120" fill="url(#halo)"/><g id="omen"></g>
  ${Object.entries(POS).map(([n, [x, y]]) => `<g class="city ${n === G.HUB ? 'hub' : ''}" data-city="${n}" transform="translate(${x} ${y})"><circle r="60" fill="transparent"/><ellipse class="ring" rx="42" ry="17" cy="9"/><ellipse class="base" rx="${n === G.HUB ? 60 : 37}" ry="${n === G.HUB ? 19 : 13}" cy="9"/>${SC.city(n)}<g class="flags"></g><text y="${n === G.HUB ? 42 : 39}">${G.cityName(n)}</text></g>`).join('')}<g id="trail"></g><g id="pawns"></g><g class="clouds" fill="#fffaf0">${[0, 1, 2].map(i => `<g style="--n:${i}"><ellipse cx="0" cy="${120 + i * 270}" rx="120" ry="26"/><ellipse cx="52" cy="${100 + i * 270}" rx="66" ry="30"/><ellipse cx="-46" cy="${106 + i * 270}" rx="52" ry="22"/></g>`).join('')}</g></g></svg>`;
const roads = $$('.road');
const pawnSVG = e => `<ellipse cx="9" cy="2" rx="21" ry="7" fill="#0005"/><path d="M-15 0C-15-14-6-16-6-32H6C6-16 15-14 15 0A15 6 0 0 1-15 0z" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/><circle cy="-40" r="14" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/>${icon(EMBLEMS[e][1], 'x="-9" y="-49" width="18" height="18" fill="#fff" color="#fff"')}`;
function pawnXY(i) {
  const c = game.teams[i].city, here = game.teams.map((t, k) => k).filter(k => game.teams[k].city === c), n = here.indexOf(i), [x, y] = POS[c];
  return here.length === 1 ? [x + 30, y + 4] : [x + [30, -32, 60, -62, 45, -47][n], y + (n > 3 ? -24 : 4)];
}
const place = (el, [x, y]) => el.setAttribute('transform', `translate(${x} ${y})`);
const fresh = () => !!(game && game.omen && game.omen.fresh);
// Il giorno passa con il viaggio: alba alla partenza, tramonto e luci accese verso la fine
function daytime() {
  if (!game || screen !== 'play') return 3;
  if (game.phase === 'end') return 4;
  return Math.round(4 * Math.max((game.round - 1) / game.rounds, Math.max(...game.teams.map(t => t.seals.length)) / game.goal * .75));
}
// Segni degli imprevisti sulla mappa
function drawOmen() {
  const o = game && screen === 'play' && !fresh() && game.omen, el = $('#omen'), key = o ? o.type + (o.city || '') : '';
  $('#map').dataset.omen = o ? o.type : ''; if (el.dataset.k === key) return; el.dataset.k = key;
  if (!o) return void (el.innerHTML = '');
  if (o.type === 'stella') { const [x, y] = POS[o.city]; el.innerHTML = `<g class="lodestar"><circle cx="${x}" cy="${y - 30}" r="95" fill="url(#halo)"/><path transform="translate(${x} ${y - 64})" d="M0-34l6 25 22 8-22 8-6 50-6-50-22-8 22-8z" fill="#fff8d8" stroke="#c98a1c" stroke-width="1.500"/></g>`; }
  if (o.type === 'tempesta') el.innerHTML = `<g class="squall" fill="#33444d">${[[150, 90], [260, 200], [90, 330], [230, 480], [110, 640], [220, 760]].map(([x, y], i) => `<g style="--n:${i}"><ellipse cx="${x}" cy="${y}" rx="92" ry="28"/><ellipse cx="${x + 30}" cy="${y - 20}" rx="50" ry="28"/><path d="M${x - 50} ${y + 34}l-9 26M${x - 12} ${y + 34}l-9 26M${x + 26} ${y + 34}l-9 26M${x + 60} ${y + 34}l-9 26" stroke="#e4f1f4" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</g>`;
  if (o.type === 'briganti') { const k = roadIndex(...G.AMBUSH), p = roads[k].getPointAtLength(roads[k].getTotalLength() / 2); el.innerHTML = `<g transform="translate(${p.x} ${p.y})"><circle r="21" fill="#3a2212"/>${icon('robber', 'x="-13" y="-14" width="26" height="26" fill="#f4c653"')}</g>`; }
}
function drawMap() {
  $('#map').dataset.time = daytime(); drawOmen();
  const on = game && screen === 'play', D = on && game.phase === 'map' && !moving && !game.event && !fresh() && !G.ready(game) ? G.destinations(game) : [];
  const step = {}; // strade da evidenziare
  if (D.length) { const r = G.ways(game, G.team(game).city); D.slice().sort((a, b) => b.steps - a.steps).forEach(d => r[d.city].path.slice(1).forEach((c, i) => { const k = roadIndex(r[d.city].path[i], c); step[k] = Math.min(step[k] || 9, d.steps); })); }
  roads.forEach((el, i) => el.setAttribute('class', 'road ' + (on && G.omen(game, 'briganti') && G.AMBUSH.every(c => G.ROADS[i].includes(c)) ? 'cut' : step[i] === 1 ? 'on' : step[i] === 2 ? 'far' : '')));
  $$('.city').forEach(el => { const c = el.dataset.city, d = D.find(x => x.city === c);
    el.setAttribute('class', `city ${c === G.HUB ? 'hub' : ''} ${on && G.shut(game, c) ? 'shut' : ''} ${d && allowed(c) ? 'go' : ''} ${d && d.steps === 2 ? 'far' : ''} ${d && !d.has && allowed(c) ? 'need' : ''}`);
    const w = on && game.cities[c] ? game.cities[c].won : 0;
    const crowd = on && game.teams.filter(t => t.city === c).length > 1; // la bandierina sta a sinistra, libera dalla pedina; con più squadre si alza sopra le teste
    el.querySelector('.flags').innerHTML = w ? `<path class="flag" d="${crowd ? 'M-24 6v-82l20 8-20 8' : 'M-24 6v-44l-20 8 20 8'}" fill="${w > 1 ? '#a32a1c' : '#e3b04b'}" ${ui.planted === c ? 'data-new' : ''}/>` : ''; });
  $('#pawns').innerHTML = !on ? WALKERS : game.teams.map((t, i) => i).sort((a, b) => pawnXY(a)[1] - pawnXY(b)[1]).map(i => `<g data-i="${i}" transform="translate(${pawnXY(i)})"><g class="pawn ${i === game.turn && game.phase !== 'end' ? 'now' : ''}">${pawnSVG(game.teams[i].emblem)}</g></g>`).join('');
}
// Pellegrini che attraversano la mappa nella schermata iniziale
const tour = list => `M${POS[list[0]]}` + list.slice(1).map((c, i) => { const a = POS[list[i]], b = POS[c]; return `Q${(a[0] + b[0]) / 2 + 14} ${(a[1] + b[1]) / 2 - 10} ${b}`; }).join('');
const WALKERS = [['Beer-Sceba', 'Ebron', G.HUB], ['Damasco', 'Capernaum', 'Nazaret', 'Samaria', G.HUB], ['Tiro', 'Carmelo', 'Cesarea', 'Ioppe', G.HUB]].map((l, i) => `<g class="walker" style="offset-path:path('${tour(l)}');--n:${i}"><g class="pawn now">${pawnSVG(i)}</g></g>`).join('');
// L'inquadratura si avvicina alla città raggiunta, senza mai uscire dallo sfondo; durante il viaggio segue la pedina
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const frameOn = (x, y, k) => k === 1 ? '' : `translate(${clamp(500 - x * k, 1650 - 1750 * k, 300 * k)}px,${clamp(450 - y * k, 1050 - 1100 * k, 200 * k - 150)}px) scale(${k})`;
function camera() {
  if (moving) return;
  const near = game && screen === 'play' && ['level', 'final', 'trial'].includes(game.phase), [x, y] = near ? POS[G.team(game).city] : [500, 450], cam = $('#cam');
  document.body.classList.remove('moving'); cam.style.transition = ''; cam.style.transform = frameOn(x, y, near ? 1.35 : 1);
}
const roadIndex = (a, b) => G.ROADS.findIndex(r => r.includes(a) && r.includes(b));
// Un'orma: suola e tallone, girata nel verso del cammino, un passo a destra e uno a sinistra della strada
const PACE = 13;
function footprint(p, q, n) {
  const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, side = n % 2 ? 6.5 : -6.5;
  return `<g transform="translate(${p.x - dy / d * side} ${p.y + dx / d * side}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI + 90})"><path class="foot" d="M0-6.5c2.4 0 3.200 2.200 2.800 4.300C2.500-.7 1.900.2 1.700 1h-3.400c-.2-.8-.8-1.700-1.100-3.200C-3.200-4.300-2.400-6.500 0-6.500zM-1.700 2.100h3.400c.6 4.200-4 4.200-3.400 0z"/></g>`;
}
// Il viaggio: la pedina parte da dov'era, la ripresa le si avvicina con calma, la segue e si ferma sulla città d'arrivo
const ZOOM = 2.5, READY = 1100, REST = 900;
function journey(from, done) {
  const to = G.team(game).city, path = G.ways(game, from)[to].path, el = () => $(`#pawns [data-i="${game.turn}"]`);
  if (calm() || path.length < 2) return done();
  const end = pawnXY(game.turn); G.team(game).city = from; const start = pawnXY(game.turn); moving = true; $('#trail').innerHTML = ''; $('#trail').classList.remove('gone');
  drawMap(); G.team(game).city = to; const pawns = $('#pawns').innerHTML; render(); $('#pawns').innerHTML = pawns; document.body.classList.add('moving'); $('#cam').style.transition = 'none';
  const legs = path.slice(1).map((c, i) => { const k = roadIndex(path[i], c); return { road: roads[k], len: roads[k].getTotalLength(), back: G.ROADS[k][0] !== path[i] }; });
  const total = legs.reduce((s, l) => s + l.len, 0), hops = Math.max(3, Math.round(total / 38)), ms = 1300 + total * 3.2, me = game;
  const at = d => { let l = legs[0]; for (l of legs) { if (d <= l.len) break; if (l !== legs.at(-1)) d -= l.len; } return l.road.getPointAtLength(l.back ? l.len - d : d); };
  const cam = { x: start[0], y: start[1] }, smooth = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k; let t0 = 0, last = 0, hop = 0, steps = 0, landed = false;
  requestAnimationFrame(function step(t) {
    if (screen !== 'play' || game !== me) { moving = false; camera(); return; }
    t0 = t0 || t; const dt = Math.min(60, t - (last || t)) / 1000, now = t - t0 - READY; last = t;
    const k = clamp(now / ms, 0, 1), way = k * k * (3 - 2 * k), p = at(total * way), next = at(total * Math.min(1, way + 30 / total)), e = el();
    // la pedina salta, si piega in avanti e si schiaccia quando tocca terra
    const beat = way * hops, up = k > 0 && k < 1 ? Math.abs(Math.sin(beat * Math.PI)) : 0, squash = k > 0 && k < 1 ? 1 - .2 * (1 - Math.min(1, up * 2.5)) : 1 - .22 * Math.max(0, Math.sin(clamp((now < 0 ? now + 300 : now - ms) / 300, 0, 1) * Math.PI));
    const lean = up * clamp((next.x - p.x) * .4, -13, 13), walked = total * way, off = smooth(clamp(1 - walked / 40, 0, 1)), on = smooth(clamp(1 - (total - walked) / 40, 0, 1)), first = at(0), goal = at(total);
    const x = p.x + (start[0] - first.x) * off + (end[0] - goal.x) * on, y = p.y + (start[1] - first.y) * off + (end[1] - goal.y) * on;
    if (e) e.setAttribute('transform', `translate(${x} ${y - up * 17}) rotate(${lean}) scale(${(2 - squash) * 1.12} ${squash * 1.12})`);
    if (Math.floor(beat) > hop && k < 1) { hop = Math.floor(beat); sfx.foot(hop); $('#trail').insertAdjacentHTML('beforeend', [-1, 0, 1].map(n => `<circle class="puff" cx="${x + n * 7}" cy="${y}" r="${6 - Math.abs(n)}" style="--x:${n * 13}px"/>`).join('')); }
    while ((steps + 1) * PACE < walked) { steps++; const d = steps * PACE; $('#trail').insertAdjacentHTML('beforeend', footprint(at(d), at(Math.min(total, d + 2)), steps)); }
    // la ripresa si avvicina con calma alla pedina ancora ferma, poi la accompagna per tutto il cammino
    const a = 1 - Math.exp(-dt * 5), near = smooth(clamp((t - t0) / 1700, 0, 1));
    cam.x = mix(cam.x, mix(x, next.x, .35), a); cam.y = mix(cam.y, mix(y, next.y, .35) - 14, a); $('#cam').style.transform = frameOn(mix(500, cam.x, near), mix(450, cam.y, near), mix(1, ZOOM, near));
    if (k === 1 && !landed) { landed = true; arrival(to); }
    if (now < ms + REST) return requestAnimationFrame(step);
    moving = false; done(); $('#trail').classList.add('gone'); setTimeout(() => { if (!moving) $('#trail').innerHTML = ''; }, 2400);
  });
}
// La città accoglie chi arriva: rimbalzo, onda di luce e scintille
function arrival(to) {
  const city = $(`.city[data-city="${to}"]`), pop = (q, f) => city.querySelector(q).animate(f.map(s => ({ transform: `scale(${s})` })), { duration: 750, easing: 'ease-out' }), [x, y] = POS[to];
  pop('.art', [1, 1.3, .92, 1.1, 1]); pop('text', [1, 1.2, 1]); sfx.land(); sparkle(city.querySelector('.base'), 40);
  $('#trail').insertAdjacentHTML('beforeend', [0, 1].map(n => `<ellipse class="wave" style="--n:${n}" cx="${x}" cy="${y + 9}" rx="42" ry="17"/>`).join(''));
}

// ---------- Partita guidata ----------
const demoItem = () => ({ id: 'demo', type: 'intruso', area: 0, level: 'semplice', ...tr({ options: ['Mosè', 'Matteo', 'Marco', 'Luca'], ref: 'I quattro Vangeli', note: 'Gli altri hanno scritto un Vangelo. Questa era solo per provare!' },
  { options: ['Moses', 'Matthew', 'Mark', 'Luke'], ref: 'The four Gospels', note: 'The others wrote a Gospel. This one was just for practice!' }) });
function startDemo(then) {
  saved = game; const g = G.create({ teams: [{ name: tr('Voi', 'You'), emblem: 0 }, { name: tr('Altra squadra', 'Other team'), emblem: 1 }], mode: 'media' });
  g.demo = true; g.cities.Gerico.type = 'intruso'; game = g; ui = { then }; screen = 'play'; render();
}
const allowed = c => !demo() || c === 'Gerico';
const COACH = () => ({
  map: tr('<b>1. Scegliete la strada.</b> Ogni città offre una prova e il sigillo di un\'area della Bibbia. Andate a <b>Gerico</b>!', '<b>1. Choose your road.</b> Every city offers a challenge and the seal of one area of the Bible. Go to <b>Jericho</b>!'),
  level: tr('<b>2. Scegliete il livello.</b> Maggiore è la difficoltà, più punti guadagnate. Se altri hanno già conquistato la città, per il sigillo serve un livello più alto.', '<b>2. Choose the level.</b> The harder it is, the more points you earn. If others have already won in the city, the seal needs a higher level.'),
  think: tr('<b>3. Ragionate insieme.</b> Tre elementi sono legati, uno no. Toccate l\'intruso, poi date la vostra risposta.', '<b>3. Think together.</b> Three items are linked, one is not. Tap the odd one out, then give your answer.'),
  others: tr('<b>4. Tocca anche agli altri!</b> Le altre squadre alzano il cartello: se voi sbagliate, chi ha ragione guadagna punti.', '<b>4. The others play too!</b> The other teams hold up a card: if you get it wrong, whoever is right earns points.'),
  verdict: tr('<b>5. Il sigillo è vostro!</b> Con la risposta giusta conquistate punti e sigillo.', '<b>5. The seal is yours!</b> The right answer wins you points and the seal.')
});
const coach = k => demo() ? `<div class="coach">${COACH()[k]}</div>` : '';

// ---------- Viste ----------
// Che cosa si sente: musica di sottofondo (prefs.music è il volume, 0 = spenta) e suoni di gioco (prefs.sound)
const AUDIO = () => [[tr('Musica e suoni', 'Music and sounds'), 1, 1], [tr('Solo suoni', 'Sounds only'), 0, 1], [tr('Solo musica', 'Music only'), 1, 0], [tr('Silenzio', 'Silent'), 0, 0]];
const heard = () => !!prefs.music || prefs.sound;
const audioIs = ([, m, s]) => !!prefs.music === !!m && prefs.sound === !!s;
function setAudio(m, s) { if (heard()) prefs.last = [prefs.music ? 1 : 0, prefs.sound ? 1 : 0]; prefs.music = m ? prefs.vol : 0; prefs.sound = !!s; savePrefs(); }
const audioHTML = () => `<fieldset><legend>${tr(prefs.count === 1 ? `Che cosa vuoi sentire?` : `Che cosa volete sentire?`, `What would you like to hear?`)}</legend><div class="seg">${AUDIO().map((a, i) => `<button type="button" data-act="audio" data-v="${i}" aria-pressed="${audioIs(a)}">${a[0]}</button>`).join('')}</div><small>${tr(`I suoni sono tuoni, pioggia, passi, trombe e risposte.`, `Sounds are thunder, rain, footsteps, trumpets and answers.`)}</small></fieldset>`;
const seg = (key, list) => `<div class="seg">${list.map(([v, l]) => `<button type="button" data-act="pref" data-k="${key}" data-v='${JSON.stringify(v)}' aria-pressed="${prefs[key] === v}">${l}</button>`).join('')}</div>`;
const TIMERS = () => [[0, tr('Senza tempo', 'No limit')], [30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s']];
const MODE_NAMES = () => tr({ breve: 'Breve', media: 'Media', completa: 'Completa' }, { breve: 'Short', media: 'Medium', completa: 'Full' });
const teamsHTML = () => `<div class="teams">${game.teams.map((t, i) => `<div class="team ${i === game.turn ? 'now' : ''}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="p">${pts(t.score)}</span><span class="s">${BANK.areas.map((_, a) => seal(a, t.seals.includes(a))).join('')}<small>${t.finished ? tr('arrivati', 'arrived') : `${t.seals.length}/${game.goal}`}</small></span></div>`).join('')}</div>`;
// Chi non scrive il nome si chiama «Tu»: le frasi che lo chiamano per nome cominciano senza
const bare = h => solo() ? h.replace(/^(Tu|You)(?:[,:]|(?= in | on )) (.)/, (_, n, c) => c.toUpperCase()) : h;
const task = m => one(tr(m.task.replace(/uperate/g, 'upera').replace('Arrivate', 'Arriva').replace('Fate', 'Fai').replace('Salite', 'Sali').replace('Usate', 'Usa').replace('al turno', 'al giro'), m.task), m.task);
const missing = t => { if (solo() && game.need && !G.ready(game)) return tr(`sigilli ${t.seals.length}/${game.goal} · prove ${G.passed(game)}/${game.need}`, `seals ${t.seals.length}/${game.goal} · passed ${G.passed(game)}/${game.need}`); const n = game.goal - t.seals.length; return n > 1 ? tr(one(`ti mancano ${n} sigilli`, `vi mancano ${n} sigilli`), `${n} seals to go`) : n === 1 ? tr(one('ti manca 1 sigillo', 'vi manca 1 sigillo'), '1 seal to go') : tr('manca solo la prova finale', 'only the final challenge left'); };
const head = (title, small) => { const t = G.team(game); return `<div class="head">${tk(t.emblem)}<div><small>${small ? bare(small) : (demo() ? tr('Partita di prova', 'Practice game') : `${tr('Giro', 'Round')} ${game.round} ${tr('di', 'of')} ${game.rounds} · ${missing(t)}`)}</small><h1>${bare(title(esc(t.name)))}</h1></div></div>`; };
const NEED = () => ['', tr('sigillo da Intermedio', 'seal from Medium up'), tr('sigillo solo a Esperto', 'seal at Expert only')];

const side = {
  map: () => {
    if (moving) return head(n => tr(`${n} in viaggio…`, `${n} on the road…`)) + teamsHTML();
    if (game.event) return `<div class="head"><div><small>${tr(`Prima che tocchi a ${esc(G.team(game).name)}`, `Before ${esc(G.team(game).name)} take their turn`)}</small><h1>${tr(`C'è una sorpresa!`, `There's a surprise!`)}</h1></div></div><button class="parcel" data-act="ev-open" data-primary><span class="wax">${icon('gift')}</span><b>${tr(`Aprite la sorpresa`, `Open the surprise`)}</b><span>${tr(`Coinvolge tutte le squadre e vale ${G.PRIZE} punti`, `It involves every team and is worth ${G.PRIZE} points`)}</span></button>` + teamsHTML();
    if (fresh()) return `<div class="head"><div><small>${tr(`Comincia il giro ${game.round} di ${game.rounds}`, `Round ${game.round} of ${game.rounds} begins`)}</small><h1>${tr(`Qualcosa accade lungo la strada…`, `Something is happening along the road…`)}</h1></div></div><button class="parcel omen" data-act="omen-open" data-primary><span class="wax">${icon('eye')}</span><b>${prefs.sound ? tr(one('Tendi l\'orecchio…', 'Tendete l\'orecchio…'), 'Listen closely…') : tr(one('Alza lo sguardo', 'Alzate lo sguardo'), 'Look up')}</b><span>${one(tr(`Un imprevisto cambia il viaggio`, `A twist changes your journey`), tr(`Un imprevisto cambia il viaggio per tutte le squadre`, `A twist changes the journey for every team`))}</span></button>` + teamsHTML();
    if (G.ready(game)) return head(n => tr(`${n}, la strada è aperta!`, `${n}, the road is open!`)) + `<p class="what">${one(tr(`Hai i sigilli e le prove che servono. Ti aspetta la prova finale a Gerusalemme: tre domande, e servono tre risposte giuste.`, `You have the seals and challenges you need. The final challenge awaits you in Jerusalem: three questions, and you need three right answers.`), tr(`Avete i sigilli necessari. Vi aspetta la prova finale a Gerusalemme: chi la supera vince, a giro completato.`, `You have the seals you need. The final challenge awaits you in Jerusalem: whoever passes it wins, once the round is complete.`))}</p><button class="btn" data-act="gofinal" data-primary>${tr(one(`Vai a Gerusalemme`, `Andate a Gerusalemme`), `Go to Jerusalem`)}</button>` + teamsHTML();
    const D = G.destinations(game), li = d => `<li><button data-act="travel" data-city="${d.city}" ${allowed(d.city) ? '' : 'disabled style="opacity:.4"'}>${seal(d.area, !d.has)}<div><b>${G.cityName(d.city)}</b> <span>${G.TYPES[d.type]}</span></div><em>${d.has ? tr('solo punti', 'points only') : NEED()[d.sealLevel] || (d.steps === 1 ? tr('sigillo libero', 'seal available') : '')}</em></button></li>`;
    const far = D.filter(d => d.steps === 2);
    return coach('map') + head(n => tr(one(`${n}, dove vai?`, `${n}, dove andate?`), `${n}, where to?`)) + (game.omen ? `<p class="omen-bar">${icon(OMEN[game.omen.type].icon)}<span>${OMEN[game.omen.type].bar()}</span></p>` : '') + `<p class="sub">${tr(`Una tappa`, `One stop`)}</p><ul class="dest">${D.filter(d => d.steps === 1).map(li).join('')}</ul>${far.length && !demo() ? `<p class="sub">${G.omen(game, 'acque') ? tr('Più lontano: a qualsiasi livello', 'Further away: any level') : tr('Marcia lunga: livello minimo Intermedio', 'Long march: Medium level or higher')}</p><ul class="dest two">${far.map(li).join('')}</ul>` : ''}` + teamsHTML();
  },
  level: () => {
    const c = G.team(game).city, st = game.cities[c], type = st.type, b = { chi: tr('fino a 500', 'up to 500'), ordine: 200, intruso: 300, verso: 400, diretta: 400 }[type];
    return coach('level') + head(() => G.cityName(c), tr(one(`${esc(G.team(game).name)}, sei a`, `${esc(G.team(game).name)}, siete a`), `${esc(G.team(game).name)}, you have reached`)) + `<div class="head">${seal(G.CITIES[c])}<div><b>${G.TYPES[type]}</b><br>${BANK.areas[G.CITIES[c]].topic}</div></div><p class="what">${G.starred(game) ? `<b>${tr(one(`La stella porta qui: +${G.STAR} punti se superi la prova.`, `La stella vi ha guidati qui: +${G.STAR} punti se superate la prova.`), `The star has led you here: +${G.STAR} points if you pass the challenge.`)}</b> ` : ''}${solo() ? SOLO_HELP()[type] : HELP()[type]}</p>
      <div class="lev">${G.LEVEL_IDS.map(id => { const l = G.LEVELS[id], ok = G.canLevel(game, id); return `<button data-act="level" data-v="${id}" ${ok ? '' : 'disabled'}><span class="x">×${l.mult}</span><b>${l.name}</b><span class="v">${type === 'chi' ? `max ${pts(500 * l.mult)}` : pts(b * l.mult)}</span><span>${!ok ? tr('Non disponibile dopo una marcia lunga', 'Not available after a long march') : G.givesSeal(game, game.turn, id) ? tr('Punti e sigillo', 'Points and seal') : tr('Solo punti', 'Points only')}</span></button>`; }).join('')}</div>` + teamsHTML();
  },
  final: () => solo() ? head(n => tr(`${n}, ecco la prova finale`, `${n}, here is the final challenge`)) + `<p class="what">${tr(`Tre domande sullo stesso argomento, estratto a sorte. Con tre risposte giuste si aprono le porte di Gerusalemme. Se sbagli, riprovi al giro dopo.`, `Three questions on the same topic, drawn by lot. Three right answers open the gates of Jerusalem. If you miss one, you try again next round.`)}</p><button class="btn" data-act="area" data-v="${Math.floor(Math.random() * 6)}" data-primary>${tr(`Estrai l'argomento`, `Draw the topic`)}</button>` + teamsHTML() : head(n => tr(`Prova finale per ${n}`, `Final challenge for ${n}`)) + `<p class="what">${tr(`Le altre squadre si consultano e scelgono l'argomento della domanda. Non ci sono opzioni: serve la risposta esatta.`, `The other teams talk it over and choose the topic of the question. There are no options: you need the exact answer.`)}</p><div class="areas">${BANK.areas.map((a, i) => `<button data-act="area" data-v="${i}">${seal(i)}${a.name}</button>`).join('')}</div>` + teamsHTML()
};
const SOLO_HELP = () => ({
  chi: tr('Cinque indizi, dal più oscuro al più chiaro. Ogni indizio in più toglie 100 punti di base. Quando pensi di sapere la risposta, guarda le quattro possibilità: da lì non puoi più chiedere indizi.', 'Five clues, from the hardest to the easiest. Each extra clue takes 100 off the base points. When you think you know the answer, look at the four possibilities: after that, no more clues.'),
  ordine: HELP().ordine,
  intruso: tr('Tre elementi sono legati, uno no: trova quale.', 'Three items are linked, one is not: find which.'),
  verso: tr(`Il gioco racconta un versetto con parole sue: cercalo nella tua Bibbia, poi scegli tra quattro riferimenti. Hai ${G.SEARCH.semplice} secondi a Semplice, ${G.SEARCH.intermedio} a Intermedio, ${G.SEARCH.esperto} a Esperto.`, `The game retells a verse in its own words: find it in your Bible, then choose from four references. You have ${G.SEARCH.semplice} seconds on Easy, ${G.SEARCH.intermedio} on Medium, ${G.SEARCH.esperto} on Expert.`),
  diretta: tr('Tre domande con quattro risposte: al primo errore ti fermi. Servono tre risposte giuste per il punteggio pieno e il sigillo; con una o due guadagni meno punti.', 'Three questions with four answers each: you stop at the first mistake. You need three right answers for the full score and the seal; one or two earn fewer points.')
});
const HELP = () => ({
  chi: tr('Cinque indizi, dal più oscuro al più chiaro. Ogni indizio in più toglie 100 punti di base. Scrivete la risposta su un foglio: le opzioni compaiono dopo, solo per le altre squadre.', 'Five clues, from the hardest to the easiest. Each extra clue takes 100 off the base points. Write your answer on a sheet of paper: the options appear later, only for the other teams.'),
  ordine: tr('Quattro elementi da rimettere nella giusta sequenza.', 'Four items to put back in the right order.'),
  intruso: tr('Tre elementi sono legati, uno no. Se spiegate anche il perché, 100 punti in più.', 'Three items are linked, one is not. Explain why as well and earn 100 extra points.'),
  verso: tr(`Il gioco racconta un versetto con parole sue: cercatelo nella Bibbia e scrivete libro, capitolo e versetto. A Semplice e Intermedio conoscete il capitolo e avete ${G.SEARCH.semplice} secondi; a Esperto conoscete solo il libro e ne avete ${G.SEARCH.esperto}.`, `The game retells a verse in its own words: find it in the Bible and write down the book, chapter and verse. At Easy and Medium you are told the chapter and have ${G.SEARCH.semplice} seconds; at Expert you are only told the book and have ${G.SEARCH.esperto}.`),
  diretta: tr('Scegliete voi: una domanda senza opzioni, scrivendo la risposta su un foglio, oppure tre domande con le opzioni. Con le opzioni servono tre risposte giuste per il punteggio pieno e il sigillo; con una o due guadagnate meno punti.', 'You choose: one question without options, writing your answer on a sheet of paper, or three questions with options. With options you need three right answers for the full score and the seal; one or two earn fewer points.')
});

// Punti in palio: a ogni cambio il valore di prima si spezza in due e resta la metà
function worthHTML(s) {
  const n = s.halved || 0, full = G.worth(s), old = Array.from({ length: n }, (_, i) => pts(G.halve(s, full, i)));
  return `<span class="worth ${ui.split ? 'split' : ''}">${old.map((o, i) => `<s ${i === n - 1 ? 'class="last"' : ''}>${o}${i === n - 1 && ui.split ? `<i aria-hidden="true">${o}</i><i aria-hidden="true">${o}</i>` : ''}</s>`).join('')}<b>${pts(G.value(s))}</b> ${tr('punti', 'points')}${n ? `<em>${n === 1 ? tr('dimezzati', 'halved') : tr(`dimezzati ${n} volte`, `halved ${n} times`)}</em>` : ''}</span>`;
}
function swapHTML(s) {
  const left = G.swapsLeft(s), dots = `<span class="pips" aria-hidden="true">${Array.from({ length: G.SWAPS }, (_, i) => `<i class="${i < left ? 'on' : i === left && ui.split ? 'gone' : ''}"></i>`).join('')}</span>`;
  return left ? `<button class="btn alt swap" data-act="redraw"><span>${tr('Cambia prova', 'Swap challenge')}<small>${tr('da', 'from')} ${pts(G.value(s))} ${tr('a', 'to')} ${pts(G.halve(s, G.worth(s), (s.halved || 0) + 1))} ${tr('punti', 'points')}</small></span><span class="sr">, ${tr('cambi rimasti', 'swaps left')}: ${left}</span>${dots}</button>` : `<span class="swap none">${tr(`Cambi finiti`, `No swaps left`)}${dots}</span>`;
}
function trialHTML() {
  const s = game, q = G.trial(s), step = s.step, t = G.team(s), done = step === 'verdict', o = G.outcome(s), verse = q.type === 'verso', quiz = G.quizzing(s), me = solo(), ask = G.canShow(s), cut = s.cut || [], free = !me && ((q.type === 'diretta' && !quiz) || q.type === 'chi' || verse);
  const title = q.type === 'chi' && q.area === 5 ? tr('Che cosa sono?', 'What am I?') : G.TYPES[q.type];
  const pick = q.type === 'intruso' || q.type === 'ordine' || quiz || (me && !ask), showOpts = pick || step === 'others';
  const map = done && q.type === 'ordine' ? JOURNEYS.draw(q.id, prefs.lang) : ''; // prima della risposta la mappa svelerebbe l'ordine
  let h = `<section class="page ${step} ${map ? 'mapped' : ''} ${ui.still ? '' : 'enter'} ${ui.hit ? 'thud' : ''} ${ui.shown ? 'shown' : ''}">${coach(step)}<div class="top"><span class="k">${s.final ? tr('Prova finale', 'Final challenge') : title}</span>${tk(t.emblem)}<b>${esc(t.name)}</b>${s.ally !== null ? `<span>${tr(`con`, `with`)}</span>${tk(s.teams[s.ally].emblem)}<b>${esc(s.teams[s.ally].name)}</b>` : ''}<span>${s.final ? '' : `${G.LEVELS[s.level].name} ×${G.LEVELS[s.level].mult}, `}${worthHTML(s)}</span>${quiz ? `<b>${tr(`Domanda ${s.quiz + 1} di 3`, `Question ${s.quiz + 1} of 3`)}</b>` : ''}${ui.bible && step === 'think' ? `<b>${tr('Bibbia aperta', 'Bible open')}</b>` : ''}${step === 'think' && ui.time !== undefined && (prefs.timer || ui.bible || verse) ? `<span class="clock ${ui.time <= 5 ? 'low' : ''}" role="timer">${ui.time || tr('Tempo!', 'Time!')}</span>` : ''}</div>`;
  if (q.type === 'chi') h += `<ol class="clues">${q.clues.map((c, i) => i < s.clues || done ? `<li class="${i === s.clues - 1 && ui.fresh ? 'new' : ''}">${esc(c)}</li>` : step === 'think' && !s.shown ? '<li class="hid">…</li>' : '').join('')}</ol>`;
  else if (verse) h += `<div class="riddle">${icon('book')}<div><small>${done ? tr('Il versetto raccontato', 'The verse retold') : tr('Quale versetto racconta questo?', 'Which verse is this about?')}</small><h2>${esc(q.question)}</h2>${step === 'think' ? `<p class="where">${tr(one(`Cerca qui:`, `Cercate qui:`), `Look here:`)} <b>${esc(q.where)}</b></p>` : ''}</div></div>${step === 'think' && !s.shown ? `<div class="sand"><i style="transform:scaleX(${ui.span ? (ui.time ?? 0) / ui.span : 1})"></i></div>` : ''}`;
  else h += `<h2>${q.type === 'intruso' ? one(tr('Qual è l\'intruso?', 'Which is the odd one out?'), tr('Qual è l\'intruso, e perché?', 'Which is the odd one out, and why?')) : esc(q.question)}</h2>`;
  if (q.type === 'ordine' && step === 'think') h += `<p class="lead">${one(tr('Tocca gli elementi nell\'ordine giusto.', 'Tap the items in the right order.'), tr('Toccate gli elementi nell\'ordine giusto. Le altre squadre scrivono la loro sequenza su un foglio.', 'Tap the items in the right order. The other teams write their sequence on a sheet of paper.'))}</p>`;
  if (showOpts) h += `<ul class="opts ${ui.deal ? 'deal' : ''}">${q.options.map((x, i) => { const l = G.LETTERS[i], pos = done && q.type === 'ordine' ? q.sequence.indexOf(l) : s.seq.indexOf(l), tag = pick && step === 'think' ? 'button' : 'div';
    const cls = done && q.type !== 'ordine' ? (l === q.right ? 'yes' : 'no' + (l === s.pick ? ' miss' : '')) : s.pick === l || (!done && pos >= 0) ? 'sel' : cut.includes(l) ? 'cut' : '';
    return `<li><${tag} class="opt ${cls}" ${tag === 'button' ? `data-act="choose" data-v="${l}" aria-pressed="${cls === 'sel'}" ${cls === 'cut' ? 'disabled' : ''}` : ''}><span class="L ${l}">${l}</span>${esc(x)}${q.type === 'ordine' && pos >= 0 ? `<span class="pos">${tr(`${pos + 1}°`, ['1st', '2nd', '3rd', '4th'][pos])}</span>` : ''}</${tag}></li>`; }).join('')}</ul>`;
  if (step === 'think') {
    if (me) h += ask ? `<p class="tip">${verse ? tr(`<b>Cerca nella tua Bibbia.</b> Quando l'hai trovato, oppure a tempo scaduto, scegli tra quattro riferimenti.`, `<b>Search in your Bible.</b> When you have found it, or when time runs out, choose from four references.`) : tr(`<b>Pensa alla risposta.</b> Quando vedrai le quattro possibilità non potrai più chiedere indizi.`, `<b>Think of the answer.</b> Once you see the four possibilities you can no longer ask for clues.`)}</p>`
      : s.final ? `<p class="tip"><b>${tr('Tre risposte giuste aprono le porte di Gerusalemme.', 'Three right answers open the gates of Jerusalem.')}</b></p>`
      : quiz ? `<p class="tip"><b>${tr('Tre domande: al primo errore ti fermi.', 'Three questions: you stop at the first mistake.')}</b> ${tr(`Una giusta ${pts(G.quizValue(s, 1))} punti, due ${pts(G.quizValue(s, 2))}, tutte e tre ${pts(G.value(s))}${G.givesSeal(s, s.turn, s.level) ? ' e il sigillo' : ''}.`, `One right: ${pts(G.quizValue(s, 1))} points, two: ${pts(G.quizValue(s, 2))}, all three: ${pts(G.value(s))}${G.givesSeal(s, s.turn, s.level) ? ' and the seal' : ''}.`)}</p>` : '';
    else if (verse && !ui.pal) h += ui.time === 0 ? `<p class="tip over"><b>${tr(`Tempo scaduto: chiudete le Bibbie.`, `Time's up: close your Bibles.`)}</b> ${tr(`${esc(t.name)}, scrivete il riferimento che vi sembra giusto.`, `${esc(t.name)}, write down the reference you think is right.`)}</p>` : `<p class="tip"><b>${tr(`Bibbie aperte, telefoni in tasca!`, `Bibles open, phones away!`)}</b> ${tr(`Cercano tutti. ${esc(t.name)}, scrivete sul foglio libro, capitolo e versetto. Vale anche il versetto subito prima o subito dopo.`, `Everyone searches. ${esc(t.name)}, write the book, chapter and verse on your sheet. The verse just before or just after also counts.`)}</p>`;
    else if (!demo() && G.canQuiz(s) && !ui.pal) { const all = pts(G.value(s)), sl = G.givesSeal(s, s.turn, s.level);
      h += `<div class="tip"><b>${tr(`${esc(t.name)}, scegliete come rispondere.`, `${esc(t.name)}, choose how to answer.`)}</b><ul class="ways"><li><b>${tr('Senza opzioni:', 'Without options:')}</b> ${tr(`scrivete la risposta sul foglio, coperta. Se è giusta, ${all} punti${sl ? ' e il sigillo' : ''}.`, `write your answer on the sheet and keep it covered. If it is right, ${all} points${sl ? ' and the seal' : ''}.`)}</li><li><b>${tr('Con le opzioni:', 'With options:')}</b> ${tr(`le domande sono tre e al primo errore vi fermate. Una giusta ${pts(G.quizValue(s, 1))} punti, due ${pts(G.quizValue(s, 2))}, tre ${all}${sl ? ' e il sigillo' : ''}.`, `there are three questions and you stop at the first mistake. One right: ${pts(G.quizValue(s, 1))} points, two: ${pts(G.quizValue(s, 2))}, three: ${all}${sl ? ' and the seal' : ''}.`)}</li></ul></div>`; }
    else if (free && !ui.pal) h += `<p class="tip"><b>${tr(`${esc(t.name)}, scrivete la risposta sul foglio, coperta.`, `${esc(t.name)}, write your answer on the sheet and keep it covered.`)}</b> ${tr(`Le opzioni compaiono dopo, solo per gli altri.`, `The options appear later, only for the others.`)}</p>`;
    if (quiz && !me && !ui.pal) h += `<p class="tip"><b>${tr('Tre domande: al primo errore vi fermate.', 'Three questions: you stop at the first mistake.')}</b> ${tr(`Una giusta ${pts(G.quizValue(s, 1))} punti, due ${pts(G.quizValue(s, 2))}, tutte e tre ${pts(G.value(s))}${G.givesSeal(s, s.turn, s.level) ? ' e il sigillo' : ''}.`, `One right: ${pts(G.quizValue(s, 1))} points, two: ${pts(G.quizValue(s, 2))}, all three: ${pts(G.value(s))}${G.givesSeal(s, s.turn, s.level) ? ' and the seal' : ''}.`)}</p>`;
    if (s.ally !== null) h += `<p class="tip"><b>${tr(`${esc(t.name)} e ${esc(s.teams[s.ally].name)} giocano insieme:`, `${esc(t.name)} and ${esc(s.teams[s.ally].name)} play together:`)}</b> ${tr(`una sola risposta, decisa in due.`, `one answer, decided by both.`)}</p>`;
    if (ui.pal) h += `<div class="box"><h3>${tr(`Barnaba: con quale squadra vi alleate?`, `Barnabas: which team will you join forces with?`)}</h3><p class="lead">${tr(`Ragionate insieme e date una sola risposta. Se è giusta, entrambe prendete i punti pieni e il sigillo, se vi manca. L'alleata non alza il cartello in questa prova. Si usa una volta a partita.`, `Think together and give one answer. If it is right, both teams get full points, and the seal if you do not have it yet. Your ally does not hold up a card in this challenge. You can use this once per game.`)}</p><div class="pal">${s.teams.map((m, i) => i === s.turn ? '' : `<button data-act="ally" data-v="${i}">${tk(m.emblem)}${esc(m.name)}</button>`).join('')}</div><div class="row"><button class="btn link" data-act="pal">${tr(`Annulla`, `Cancel`)}</button></div></div>`;
    else h += `<div class="row">${!demo() && G.canQuiz(s) ? `<button class="btn alt swap" data-act="quiz"><span>${tr('Mostra le opzioni', 'Show the options')}<small>${tr('e rispondete a tre domande', 'and answer three questions')}</small></span></button>` : ''}${q.type === 'chi' && s.clues < 5 && !s.shown ? `<button class="btn alt" data-act="clue">${tr('Altro indizio', 'Another clue')}</button>` : ''}${!demo() && G.canBible(s) ? `<button class="btn alt" data-act="bible">${icon('book')}${tr(`Apri la Bibbia`, `Open the Bible`)}</button>` : ''}${!demo() && G.canBarnaba(s) ? `<button class="btn alt" data-act="pal">${icon('people')}${tr(`Barnaba: chiedi aiuto`, `Barnabas: ask for help`)}</button>` : ''}${G.canHint(s) ? `<button class="btn alt" data-act="hint">${icon('people')}${tr(`Barnaba: togli due risposte`, `Barnabas: remove two answers`)}</button>` : ''}
      ${ask ? `<button class="btn" data-act="options" data-primary>${verse ? tr('Ho trovato il verso', 'I have found the verse') : tr('Ho la risposta', 'I have the answer')}</button>` : `<button class="btn" data-act="lock" ${G.complete(s) ? '' : 'disabled'} ${pick ? '' : 'data-primary'}>${verse && !me ? tr('Riferimento scritto', 'Reference written') : free ? tr('Risposta scritta', 'Answer written') : tr(me ? 'Confermo' : 'Confermiamo', 'Confirm')}</button>`}${demo() || (me ? s.shown || s.quiz > 0 : quiz) ? '' : swapHTML(s)}</div>`;
  }
  if (step === 'others') {
    const R = G.rivals(s);
    h += `<div class="box">${free ? `<p class="lead"><b>${tr(`${esc(t.name)} ha già scritto la risposta e non può più cambiarla.`, `${esc(t.name)} have written their answer and can no longer change it.`)}</b> ${tr(`Le opzioni sono solo per le altre squadre.`, `The options are only for the other teams.`)}</p>` : ''}${!R.length ? '' : q.type === 'ordine' ? `<h3>${tr('Le altre squadre alzano il foglio con la loro sequenza.', 'The other teams hold up the sheet with their sequence.')}</h3>` : `<h3>${tr(`Su i cartelli! Che cosa dicono le altre squadre?`, `Cards up! What do the other teams say?`)}</h3><div class="votes">${R.map(i => voteRow(i, G.LETTERS.map(l => `<button class="${l}" data-act="vote" data-i="${i}" data-v="${l}" aria-pressed="${s.others[i] === l}">${l}</button>`).join(''))).join('')}</div>`}
      <div class="row"><button class="btn link" data-act="back">${tr(`Torna alla prova`, `Back to the challenge`)}</button><button class="btn" data-act="reveal" data-primary>${tr(`Mostra la risposta`, `Show the answer`)}</button></div></div>`;
  }
  if (done) {
    h += `<div class="answer">${free || (me && q.type !== 'ordine') ? `<div class="big"><span class="L ${q.right}">${q.right}</span>${esc(q.options[G.LETTERS.indexOf(q.right)])}</div>` : q.type === 'ordine' ? `<div class="big">${q.sequence.join(' – ')}</div>` : ''}${q.note ? esc(q.note) + ' ' : ''}<b>${verse && !me ? tr('Vale anche il versetto subito prima o subito dopo.', 'The verse just before or just after also counts.') : esc(q.ref)}</b></div>${map}`;
    if (free) h += `<div class="row"><b>${tr(`${esc(t.name)}, mostrate il foglio: la risposta è giusta?`, `${esc(t.name)}, show your sheet: is the answer right?`)}</b><div class="seg"><button class="good" data-act="ok" data-v="1" aria-pressed="${s.ok === true}">${tr(`Giusto`, `Right`)}</button><button class="bad" data-act="ok" data-v="0" aria-pressed="${s.ok === false}">${tr(`Sbagliato`, `Wrong`)}</button></div></div>`;
    if (q.type === 'intruso' && s.ok && !demo() && !me) h += `<div class="row"><div class="seg"><button class="good" data-act="why" aria-pressed="${s.why}">${tr(`Hanno spiegato il perché:`, `They explained why:`)} +${G.why(s)}</button></div></div>`;
    if (q.type === 'ordine' && s.ok === false && !me) h += `<div class="box"><h3>${tr(`Quali altre squadre avevano la sequenza giusta?`, `Which other teams had the right sequence?`)}</h3><div class="votes">${G.rivals(s).map(i => voteRow(i, `<button class="tick" data-act="vote" data-i="${i}" data-v="ok" aria-pressed="${s.others[i] === 'ok'}">${tr(`Giusta`, `Right`)}</button>`)).join('')}</div></div>`;
    if (s.ok !== null) h += `<div class="gain ${ui.hit || ui.shown ? 'pop' : ''}" role="status">${G.more(s) ? `<span><b>${tr('Giusto!', 'Right!')}</b> ${tr(`Risposte giuste: ${s.quiz + 1} su 3.`, `Right answers: ${s.quiz + 1} of 3.`)}</span>` : ''}${s.ok ? '' : `<span>${free ? '' : tr('Risposta sbagliata. ', 'Wrong answer. ')}${quiz ? tr(`Risposte giuste: ${s.quiz} su 3.`, `Right answers: ${s.quiz} of 3.`) : ''}${s.final ? one(tr(s.round < s.rounds ? ' Puoi riprovare al prossimo giro.' : '', s.round < s.rounds ? ' You can try again next round.' : ''), tr('Potrete riprovare al prossimo turno.', 'You can try again on your next turn.')) : ''}</span>`}${o.gains.map((g, i) => g ? `<span>${o.seals.includes(i) ? seal(q.area) : ''}${tk(s.teams[i].emblem)}<b>${esc(s.teams[i].name)} +${pts(g)}</b>${o.seals.includes(i) ? tr('e il sigillo!', 'and the seal!') : ''}${s.final && s.ok && !G.more(s) ? tr('Prova superata!', 'Challenge passed!') : ''}</span>` : '').join('')}</div>`;
    h += `<div class="row">${demo() || me ? '' : `<button class="btn link" data-act="back">${tr('Correggi', 'Correct')}</button>`}<button class="btn" data-act="next" ${s.ok === null ? 'disabled' : 'data-primary'}>${s.final && s.ok ? s.ok && G.more(s) ? tr('Prossima domanda', 'Next question') : tr(one('Apri le porte!', 'Aprite le porte!'), 'Open the gates!') : G.more(s) ? tr('Prossima domanda', 'Next question') : tr('Avanti', 'Next')}</button></div>`;
  }
  if (!demo() && !done && !me) h += `<div class="mini">${s.teams.map(m => `<div>${tk(m.emblem)}${esc(m.name)}: ${pts(m.score)}</div>`).join('')}</div>`;
  return h + '</section>';
}
// ---------- Imprevisti ----------
const OMEN = {
  tempesta: { icon: 'storm', ref: () => tr('Atti 27:14', 'Acts 27:14'), how: () => `${tr(`Il vento agita il mare, come nel viaggio di Paolo verso Roma.`, `The wind whips up the sea, as on Paul's journey to Rome.`)} <b>${tr('Per questo giro nessuno può andare a', 'For this round nobody can go to')} ${listing(G.SEA.map(G.cityName))}.</b> ${one(tr(`Se sei già lì puoi ripartire.`, `If you are already there you can leave.`), tr(`Chi è già lì può ripartire.`, `Teams already there can leave.`))}`, bar: () => tr('Tempesta: le città sul mare sono chiuse', 'Storm: the cities by the sea are closed') },
  briganti: { icon: 'robber', ref: () => tr('Luca 10:30', 'Luke 10:30'), how: () => tr('<b>Per questo giro la strada tra Gerusalemme e Gerico è chiusa</b>, come se fossero in agguato i briganti della parabola. Per arrivarci bisogna fare il giro lungo.', '<b>For this round the road between Jerusalem and Jericho is closed</b>, as if the robbers of the parable were lying in wait. You have to take the long way round.'), bar: () => tr('Briganti: chiusa la strada Gerusalemme–Gerico', 'Robbers: the Jerusalem–Jericho road is closed') },
  acque: { icon: 'waters', ref: () => tr('Esodo 14:21-22', 'Exodus 14:21-22'), how: () => tr(one('La strada si apre, come il mare davanti a Israele. <b>Per questo giro puoi raggiungere qualsiasi città</b> e scegliere qualsiasi livello.', 'La strada si apre, come il mare davanti a Israele. <b>Per questo giro potete raggiungere qualsiasi città</b> e scegliere qualsiasi livello.'), 'The way opens, like the sea before Israel. <b>For this round you can reach any city</b> and choose any level.'), bar: () => tr('Le acque aperte: tutte le città sono raggiungibili', 'The waters are parted: every city is within reach') },
  stella: { icon: 'star', ref: () => tr('Matteo 2:9-10', 'Matthew 2:9-10'), how: () => tr(`Una stella si ferma su <b>${G.cityName(game.omen.city)}</b>. Per questo giro, chi va lì e supera la prova guadagna <b>${G.STAR} punti in più</b>.`, `A star stops over <b>${G.cityName(game.omen.city)}</b>. For this round, whoever goes there and passes the challenge earns <b>${G.STAR} extra points</b>.`), bar: () => tr(`La stella è su ${G.cityName(game.omen.city)}: +${G.STAR} punti`, `The star is over ${G.cityName(game.omen.city)}: +${G.STAR} points`) },
  mura: { icon: 'walls', ref: () => tr('Giosuè 6:20', 'Joshua 6:20'), how: () => solo() ? tr('Le mura crollano, come a Gerico. <b>Per questo giro il sigillo si conquista a qualsiasi livello.</b>', 'The walls come down, as at Jericho. <b>For this round the seal can be won at any level.</b>') : tr('Le mura crollano, come a Gerico. <b>Per questo giro i sigilli si conquistano a qualsiasi livello</b>, anche dove altre squadre hanno già vinto.', 'The walls come down, as at Jericho. <b>For this round seals can be won at any level</b>, even where other teams have already won.'), bar: () => tr('Mura cadute: sigilli a qualsiasi livello', 'Walls down: seals at any level') },
  manna: { icon: 'bread', ref: () => tr('Esodo 16:14-15', 'Exodus 16:14-15'), how: () => { if (solo()) return tr(`Un dono lungo la strada: <b>puoi usare di nuovo gli aiuti già spesi</b>. Se li hai ancora tutti, ricevi ${G.MANNA} punti.`, `A gift along the road: <b>you can use your spent lifelines again</b>. If you still have them all, you receive ${G.MANNA} points.`); const N = G.needy(game), one = N.length === 1; const who = `<b>${listing(N.map(i => esc(game.teams[i].name)))}</b>`; return tr(`Un dono per chi è rimasto indietro: ${who} ${one ? 'può' : 'possono'} usare di nuovo gli aiuti già spesi. Chi li ha ancora tutti riceve ${G.MANNA} punti.`, `A gift for those who have fallen behind: ${who} can use their spent lifelines again. Teams that still have them all receive ${G.MANNA} points.`); }, bar: () => '' }
};
const omenHTML = () => { const o = game.omen, E = OMEN[o.type]; return `<section class="tableau enter ${o.type}">${SC.omen(o.type)}<div class="caption"><p class="lead">${icon(E.icon)} ${tr(`Imprevisto di viaggio`, `Twist on the road`)}</p><h2>${G.OMENS[o.type]}</h2><p class="how">${E.how()} <span class="ref">${E.ref()}</span></p><button class="btn" data-act="omen-ok" data-primary>${tr(one(`Riprendi il viaggio`, `Riprendiamo il viaggio`), `Back on the road`)}</button></div></section>`; };

// ---------- Missioni segrete ----------
const missionsHTML = () => { const m = ui.peek !== undefined && G.MISSIONS[game.teams[ui.peek].mission];
  if (m) return `<section class="page missions mid"><p class="lead">${tr(`Occhi chiusi! Guarda solo ${esc(game.teams[ui.peek].name)}.`, `Eyes closed! Only ${esc(game.teams[ui.peek].name)} may look.`)}</p><div class="secret"><small>${tr('Carta', 'Card')} ${game.teams[ui.peek].mission + 1}</small><b>${m.name}</b><p>${m.task}</p><small>${m.ref}</small></div></section>`;
  if (solo()) { const c = G.MISSIONS[game.teams[0].mission]; return `<section class="page missions mid ${ui.still ? '' : 'enter'}"><h2>${tr(`La tua missione`, `Your mission`)}</h2><p class="lead">${tr(`Se la compi durante il viaggio ricevi <b>${G.MISSION} punti</b> all'arrivo. Puoi rileggerla nelle impostazioni.`, `Complete it during the journey and receive <b>${G.MISSION} points</b> on arrival. You can read it again in the settings.`)}</p><div class="secret"><b>${c.name}</b><p>${task(c)}</p><small>${c.ref}</small></div><div class="row mid"><button class="btn" data-act="embark" data-primary>${tr(`Si parte!`, `Off we go!`)}</button></div></section>`; }
  return `<section class="page missions mid ${ui.still ? '' : 'enter'}"><h2>${tr(`Una missione segreta per ogni squadra`, `A secret mission for every team`)}</h2><p class="lead">${tr(`Leggetela in silenzio e non ditela a nessuno. Chi la compie riceve <b>${G.MISSION} punti</b>: si scopre solo all'arrivo.`, `Read it silently and tell nobody. Teams that complete theirs receive <b>${G.MISSION} points</b>: it is revealed only on arrival.`)}</p>
    <div class="cards">${game.teams.map((t, i) => `<div class="card" style="--n:${i};--t:${EMBLEMS[t.emblem][2]}">${tk(t.emblem)}<b>${esc(t.name)}</b><span class="num">${tr('Carta', 'Card')} ${t.mission + 1}</span><button class="btn alt" data-act="peek" data-v="${i}">${icon('eye')}${tr(`Mostra qui`, `Show here`)}</button></div>`).join('')}</div>
    <p class="tip">${tr(`Con le carte stampate, date a ogni squadra quella con il suo numero. Senza carte, toccate «Mostra qui» mentre tutti gli altri chiudono gli occhi: la missione resta visibile 7 secondi.`, `With the printed cards, give each team the one with its number. Without cards, tap “Show here” while everyone else closes their eyes: the mission stays visible for 7 seconds.`)}</p>
    <div class="row mid"><button class="btn" data-act="embark" data-primary>${tr(`Tutti sanno la propria missione`, `Everyone knows their mission`)}</button><a class="btn link" href="missioni.html" target="_blank" rel="noopener">${tr(`Stampa le carte`, `Print the cards`)}</a></div></section>`; };

// ---------- Sorprese lungo la strada ----------
const EVENT = () => ({
  tutti: { icon: 'horn', how: tr('Una sola domanda per tutte le squadre. Al segnale alzate insieme il cartello: chi ha ragione vince.', 'One question for every team. At the signal, hold up your cards together: whoever is right wins.') },
  corsa: { icon: 'book', how: tr('Bibbie chiuse e sollevate in alto, telefoni in tasca. Compare un passo: vince la prima squadra che lo trova e lo legge ad alta voce.', 'Bibles closed and held up high, phones away. A passage appears: the first team to find it and read it aloud wins.') },
  mimo: { icon: 'mask', how: n => tr(`Una persona di ${n}, ultima in classifica, mima una scena biblica senza parlare. Tutti possono indovinare. Vincono chi indovina e la squadra di chi mima.`, `Someone from ${n}, last in the standings, acts out a Bible scene without speaking. Everyone can guess. The team that guesses and the actor's team both win.`) },
  catena: { icon: 'chain', how: tr('A turno ogni squadra dice una parola della categoria, senza ripetizioni e in 10 secondi. Chi sbaglia o si blocca esce. Vince l\'ultima rimasta.', 'Teams take turns to say a word from the category, with no repeats and within 10 seconds. Anyone who gets it wrong or gets stuck is out. The last team left wins.') },
  coro: { icon: 'people', how: tr('Per una volta giocate tutti insieme. Completate l\'elenco in 60 secondi: se la sala raggiunge l\'obiettivo, vincono tutte le squadre.', 'For once you all play together. Complete the list in 60 seconds: if the room reaches the goal, every team wins.') }
});
const eventTime = t => ({ tutti: prefs.timer, coro: 60, catena: 10 }[t] || 0);
const teamPick = (act, on) => game.teams.map((t, i) => `<button data-act="${act}" data-v="${i}" aria-pressed="${on === i}">${tk(t.emblem)}${esc(t.name)}</button>`).join('');
function eventHTML() {
  const s = game, ev = s.event, E = EVENT()[ev.type], c = G.content(s), done = ev.step === 'done', actor = s.teams[ev.turn];
  let h = `<section class="page event ${ev.type} ${ev.step} ${ui.still ? '' : 'enter'} ${ui.shown ? 'shown' : ''}">`;
  if (ev.step === 'intro') return h + `<div class="mid"><span class="wax">${icon(E.icon)}</span><p class="lead">${tr(`Sorpresa lungo la strada`, `Surprise along the road`)}</p><h2>${G.EVENTS[ev.type]}</h2><p class="how">${typeof E.how === 'function' ? E.how(`<b>${esc(actor.name)}</b>`) : E.how}</p><p class="prize">${tr(`Premio: ${G.PRIZE} punti. Chi vince e ha già usato «Apri la Bibbia» può usarla di nuovo.`, `Prize: ${G.PRIZE} points. Winners who have already used “Open the Bible” can use it again.`)}</p><div class="row mid"><button class="btn" data-act="ev-start" data-primary>${tr(`Cominciamo`, `Let's begin`)}</button><button class="btn link" data-act="ev-skip">${tr(`Salta`, `Skip`)}</button></div></div></section>`;
  h += `<div class="top"><span class="k">${G.EVENTS[ev.type]}</span><span>${G.PRIZE} ${tr('punti', 'points')}</span>${!done && ui.time !== undefined ? `<span class="clock ${ui.time <= 5 ? 'low' : ''}" role="timer">${ui.time || tr('Tempo!', 'Time!')}</span>` : ''}</div>`;
  const end = (label, off) => `<button class="btn" data-act="ev-done" ${off ? 'disabled' : ''}>${label}</button>`;
  if (ev.type === 'tutti') {
    h += `<h2>${esc(c.question)}</h2><ul class="opts ${ui.deal ? 'deal' : ''}">${c.options.map((x, i) => { const l = G.LETTERS[i]; return `<li><div class="opt ${done ? l === c.right ? 'yes' : 'no' : ''}"><span class="L ${l}">${l}</span>${esc(x)}</div></li>`; }).join('')}</ul>`;
    if (done) h += `<div class="answer">${esc(c.note)} <b>${esc(c.ref)}</b></div>`;
    else h += `<div class="box"><h3>${tr(`Tre, due, uno: su i cartelli!`, `Three, two, one: cards up!`)}</h3><div class="votes">${s.teams.map((t, i) => voteRow(i, G.LETTERS.map(l => `<button class="${l}" data-act="ev-vote" data-i="${i}" data-v="${l}" aria-pressed="${ev.votes[i] === l}">${l}</button>`).join(''))).join('')}</div></div><div class="row">${end(tr('Mostra la risposta', 'Show the answer'))}</div>`;
  }
  if (ev.type === 'corsa') {
    if (ev.open) h += `<p class="verse">${esc(c)}</p>`;
    else h += ui.count ? `<p class="verse count">${ui.count}</p>` : `<p class="verse small">${tr(`Bibbie in alto!`, `Bibles up!`)}</p><div class="row mid"><button class="btn" data-act="ev-go" data-primary>${tr(`Mostra il passo`, `Show the passage`)}</button></div>`;
    if (ev.open && !done) h += `<div class="box"><h3>${tr(`Chi lo ha letto per primo?`, `Who read it first?`)}</h3><div class="pal">${teamPick('ev-win', ev.win)}</div></div><div class="row">${end(tr('Assegna il premio', 'Award the prize'), ev.win === null)}<button class="btn link" data-act="ev-none">${tr(`Nessuno lo ha trovato`, `Nobody found it`)}</button></div>`;
  }
  if (ev.type === 'mimo') {
    if (done) h += `<p class="verse small">${esc(c)}</p>`;
    else if (ui.secret) h += `<p class="lead mid">${tr(`Occhi chiusi! Guarda solo chi mima.`, `Eyes closed! Only the actor may look.`)}</p><p class="verse">${esc(c)}</p>`;
    else if (!ev.open) h += `<p class="verse small">${tr(`Chiudete tutti gli occhi!`, `Everyone close your eyes!`)}</p><p class="lead mid">${tr(`Deve guardare solo chi mima per ${esc(actor.name)}. La scena resta visibile 6 secondi, poi sparisce.`, `Only the person acting for ${esc(actor.name)} may look. The scene stays visible for 6 seconds, then disappears.`)}</p><div class="row mid"><button class="btn" data-act="ev-secret" data-primary>${tr(`Occhi chiusi, mostra la scena`, `Eyes closed, show the scene`)}</button></div>`;
    else h += `<p class="verse small">${tr(`Aprite gli occhi: che scena è?`, `Open your eyes: which scene is it?`)}</p><div class="box"><h3>${tr(`Chi ha indovinato per primo?`, `Who guessed it first?`)}</h3><div class="pal">${teamPick('ev-win', ev.win)}</div></div><div class="row">${end(tr('Mostra la scena e assegna il premio', 'Show the scene and award the prize'), ev.win === null)}<button class="btn link" data-act="ev-none">${tr(`Nessuno ha indovinato`, `Nobody guessed it`)}</button><button class="btn link" data-act="ev-secret">${tr(`Rivedi la scena, a occhi chiusi`, `See the scene again, eyes closed`)}</button></div>`;
  }
  if (ev.type === 'catena') {
    h += `<p class="verse small">${esc(c)}</p><div class="ring-teams">${s.teams.map((t, i) => `<div class="link ${ev.out.includes(i) ? 'out' : i === ev.turn ? 'cur' : ''}">${tk(t.emblem)}<b>${esc(t.name)}</b><span>${ev.out.includes(i) ? tr('fuori', 'out') : done ? tr('vince!', 'wins!') : i === ev.turn ? tr('tocca a voi', 'your turn') : tr('in gioco', 'still in')}</span></div>`).join('')}</div>`;
    if (!done) h += `<div class="row mid"><button class="btn" data-act="ev-pass" data-primary>${tr(`Valida, avanti`, `Valid, next`)}</button><button class="btn alt" data-act="ev-out">${tr(`Fuori: errore, ripetizione o tempo`, `Out: mistake, repeat or time`)}</button></div>`;
  }
  if (ev.type === 'coro') {
    const goal = G.coroGoal(s), n = ev.found.length;
    h += `<h2>${esc(c.title)}</h2><p class="lead">${done ? `<b>${esc(c.ref)}</b>` : tr(`Obiettivo: ${goal} su ${c.items.length}. L'animatore tocca le risposte che sente; la sala vede solo l'iniziale.`, `Goal: ${goal} out of ${c.items.length}. The host taps the answers they hear; the room sees only the first letter.`)}</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(n, goal)}"><i style="transform:scaleX(${Math.min(1, n / goal)})"></i></div>
      <div class="tiles">${c.items.map((x, i) => { const f = ev.found.includes(i); return `<button data-act="ev-tile" data-v="${i}" class="${f ? 'found' : done ? 'missed' : ''} ${ui.tile === i ? 'flip' : ''}" ${done ? 'disabled' : ''} aria-pressed="${f}">${f || done ? esc(x) : `${esc(x[0])}…`}</button>`; }).join('')}</div>`;
    if (!done) h += `<div class="row"><b>${n >= goal ? tr('Obiettivo raggiunto!', 'Goal reached!') : tr(`Trovate ${n} di ${goal}`, `Found ${n} of ${goal}`)}</b>${end(n >= goal ? tr('Premio a tutti!', 'A prize for all!') : tr('Concludi', 'Finish'))}</div>`;
  }
  if (done) {
    const w = G.eventWinners(s);
    h += `<div class="gain ${ui.shown ? 'pop' : ''}" role="status">${w.length ? w.map(i => `<span>${tk(s.teams[i].emblem)}<b>${esc(s.teams[i].name)} +${G.PRIZE}</b>${s.teams[i].bible ? '' : `${tr('e di nuovo', 'and again')} ${icon('book')} ${tr('Apri la Bibbia', 'Open the Bible')}`}</span>`).join('') : `<span>${tr('Questa volta il premio resta sulla strada. Si riparte!', 'This time the prize stays on the road. Off we go again!')}</span>`}</div><div class="row"><button class="btn link" data-act="ev-back">${tr(`Correggi`, `Correct`)}</button><button class="btn" data-act="ev-close" data-primary>${tr(one(`Riprendi il viaggio`, `Riprendiamo il viaggio`), `Back on the road`)}</button></div>`;
  }
  return h + '</section>';
}
const voteRow = (i, buttons) => `<div class="vote" role="group" aria-label="${esc(game.teams[i].name)}">${tk(game.teams[i].emblem)}<span class="n">${esc(game.teams[i].name)}</span>${buttons}</div>`;

// ---------- Guida illustrata ----------
const needPassed = () => solo() ? game.need || 0 : G.SOLO[prefs.mode].need;
const need = () => game && !demo() && screen === 'play' ? game.goal : G.MODES[prefs.mode].goal;
const opt = (l, x, c = '') => `<div class="opt ${c}"><span class="L ${l}">${l}</span>${x}</div>`;
const GUIDE = [
  () => [tr('Lo scopo del gioco', 'The aim of the game'), `<div class="g-flow"><div><span class="g-pic">${BANK.areas.map((_, a) => a).slice(0, need()).map(a => seal(a)).join('')}</span><b>${tr(`1. Raccogliere ${need()} sigilli`, `1. Collect ${need()} seals`)}</b></div><i>➜</i><div><span class="g-pic big">${icon('city')}</span><b>${tr(`2. Tornare a Gerusalemme`, `2. Return to Jerusalem`)}</b></div><i>➜</i><div><span class="g-pic big">${icon('scroll')}</span><b>${tr(`3. Superare la prova finale`, `3. Pass the final challenge`)}</b></div></div>`,
    tr('Siete pellegrini in viaggio nelle terre della Bibbia. <b>Vince la squadra che raccoglie i sigilli, torna a Gerusalemme e risponde bene alla domanda finale.</b>', 'You are pilgrims travelling through the lands of the Bible. <b>The winner is the team that collects the seals, returns to Jerusalem and answers the final question correctly.</b>')],
  () => [tr('Il vostro turno, in tre mosse', 'Your turn, in three steps'), `<div class="g-flow"><div><span class="g-pic big">${icon('mount')}</span><b>${tr(`1. Scegliete una città`, `1. Choose a city`)}</b><small>${tr(`A una tappa di distanza: qualsiasi livello. A due tappe (marcia lunga): solo Intermedio o Esperto.`, `One stop away: any level. Two stops away (long march): Medium or Expert only.`)}</small></div><i>➜</i><div><span class="g-pic x3"><b>×1</b><b>×2</b><b>×3</b></span><b>${tr('2. Scegliete il livello', '2. Choose the level')}</b><small>${tr(`Maggiore è la difficoltà, più punti guadagnate.`, `The harder it is, the more points you earn.`)}</small></div><i>➜</i><div><span class="g-pic big">${icon('book')}</span><b>${tr(`3. Rispondete`, `3. Answer`)}</b><small>${tr(`Consultatevi e date una sola risposta.`, `Talk it over and give one answer.`)}</small></div></div>`,
    tr('La risposta giusta vi fa guadagnare <b>i punti e il sigillo</b>. La risposta sbagliata comporta il cambio turno (tocca agli avversari) senza perdita dei punti.', 'The right answer earns you <b>the points and the seal</b>. A wrong answer ends your turn (your opponents play next), but you lose no points.')],
  () => [tr('I sigilli', 'The seals'), `<div class="g-seals">${BANK.areas.map((a, i) => `<div>${seal(i)}<span><b>${a.name}</b><small>${Object.keys(G.CITIES).filter(c => G.CITIES[c] === i).map(G.cityName).join(tr(' o ', ' or '))}</small></span></div>`).join('')}</div>`,
    `${tr(`I sigilli sono sei, uno per area della Bibbia, e ogni area ha due città. <b>Ve ne servono ${need()} diversi.</b> Dove un'altra squadra ha già vinto, per il sigillo serve un livello più alto: chi arriva prima è avvantaggiato.`, `There are six seals, one for each area of the Bible, and each area has two cities. <b>You need ${need()} different ones.</b> Where another team has already won, the seal needs a higher level: whoever gets there first has the advantage.`)}`],
  () => [tr('Le cinque prove', 'The five challenges'), `<div class="g-types"><div><b>${tr(`Chi sono?`, `Who am I?`)}</b><small>${tr(`Cinque indizi: meno ne usate, maggiore sarà il punteggio.`, `Five clues: the fewer you use, the higher your score.`)}</small></div><div><b>${tr(`Risposta diretta`, `Direct answer`)}</b><small>${tr(`Rispondete a una domanda senza opzioni, oppure a tre domande con le opzioni.`, `Answer one question without options, or three questions with options.`)}</small></div><div><b>${tr(`Metti in ordine`, `Put in order`)}</b><small>${tr(`Riordinare quattro elementi nella giusta sequenza.`, `Put four items back in the right order.`)}</small></div><div><b>${tr(`L'intruso`, `Odd one out`)}</b><small>${tr(`Trovate quello che non c'entra e motivate la vostra risposta.`, `Find the one that does not belong and give your reasons.`)}</small></div><div class="wide"><b>${tr(`Indovina il verso`, `Find the verse`)}</b><small>${tr(`Il gioco racconta un versetto con parole sue: cercatelo nella Bibbia prima che finisca il tempo.`, `The game retells a verse in its own words: find it in the Bible before time runs out.`)}</small></div></div>`,
    `${tr(`In «Chi sono?», «Indovina il verso» e «Risposta diretta» senza opzioni, la squadra di turno <b>scrive la risposta su un foglio prima di vedere le opzioni</b>, che servono solo alle altre squadre. <b>Potete cambiare prova ${G.SWAPS} volte in tutta la partita</b>, ma ogni cambio dimezza i punti.`, `In “Who am I?”, “Find the verse” and “Direct answer” without options, the team whose turn it is <b>writes its answer on a sheet before seeing the options</b>, which are only for the other teams. <b>You can swap challenges ${G.SWAPS} times in the whole game</b>, but every swap halves the points.`)}`],
  () => [tr('Giocano sempre tutti', 'Everyone always plays'), `<div class="g-flow"><div><span class="g-pic cards">${G.LETTERS.map(l => `<span class="L ${l}">${l}</span>`).join('')}</span><b>${tr(`I cartelli`, `The cards`)}</b><small>${tr(`Se la squadra di turno sbaglia, guadagna punti chi ha alzato quello giusto.`, `If the team whose turn it is gets it wrong, those who held up the right card earn points.`)}</small></div><div><span class="g-pic big">${icon('gift')}</span><b>${tr(`Le sorprese`, `The surprises`)}</b><small>${tr(`Ogni tanto, una sfida per tutte le squadre insieme.`, `Every so often, a contest for all the teams together.`)}</small></div><div><span class="g-pic big">${icon('people')}</span><b>${tr(`Gli aiuti`, `Lifelines`)}</b><small>${tr(`Una volta a partita: Apri la Bibbia per 60 secondi. Da tre squadre in su, Barnaba: rispondete con un'altra squadra.`, `Once per game: Open the Bible for 60 seconds. With three or more teams, Barnabas: answer together with another team.`)}</small></div></div>`,
    tr('Anche quando non è il vostro turno, <b>pensate alla risposta e alzate il cartello</b>.', 'Even when it is not your turn, <b>think of the answer and hold up your card</b>.')],
  () => [tr('Il viaggio riserva imprevisti', 'The journey holds twists'), `<div class="g-flow"><div><span class="g-pic big">${icon('storm')}</span><b>${tr(`Gli imprevisti`, `The twists`)}</b><small>${tr(`A volte, a inizio giro, la mappa cambia per tutti: una tempesta chiude il mare, una stella illumina una città…`, `Sometimes, at the start of a round, the map changes for everyone: a storm closes the sea, a star lights up a city…`)}</small></div><div><span class="g-pic big">${icon('eye')}</span><b>${tr(`La missione segreta`, `The secret mission`)}</b><small>${tr(`Ogni squadra ne riceve una e non la rivela. Si scopre all'arrivo e vale ${G.MISSION} punti.`, `Each team receives one and keeps it secret. It is revealed on arrival and is worth ${G.MISSION} points.`)}</small></div></div>`,
    tr('Gli imprevisti durano un giro e valgono allo stesso modo per tutte le squadre. <b>Tenete d\'occhio la mappa e la vostra missione</b>, ma i sigilli contano di più.', 'Twists last one round and apply equally to every team. <b>Keep an eye on the map and on your mission</b>, but seals count for more.')],
  () => [tr('Come si vince', 'How to win'), `<ol class="g-win"><li>${tr(`<b>Prova finale superata.</b> Con ${need()} sigilli andate a Gerusalemme: le altre squadre scelgono l'argomento e voi rispondete senza opzioni. Se sbagliate, riprovate al turno dopo.`, `<b>Final challenge passed.</b> With ${need()} seals you go to Jerusalem: the other teams choose the topic and you answer without options. If you get it wrong, try again next turn.`)}</li><li>${tr(`<b>Più sigilli.</b> Se i giri finiscono e nessuno ha superato la prova finale, vince chi ha più sigilli.`, `<b>Most seals.</b> If the rounds run out and nobody has passed the final challenge, the team with the most seals wins.`)}</li><li>${tr(`<b>Più punti.</b> I punti decidono solo in caso di parità.`, `<b>Most points.</b> Points only decide a tie.`)}</li></ol>`,
    tr('Quando una squadra supera la prova finale si completa il giro, così tutte hanno giocato lo stesso numero di turni.', 'When a team passes the final challenge the round is completed, so that everyone has played the same number of turns.')]
];
const SOLO_GUIDE = [
  () => [tr('Lo scopo del gioco', 'The aim of the game'), GUIDE[0]()[1].replace('Raccogliere', 'Raccogli').replace('Tornare', 'Torna').replace('Superare', 'Supera'), tr(`Viaggi nelle terre della Bibbia. <b>Arrivi alla meta se raccogli i sigilli${needPassed() ? `, superi almeno ${needPassed()} prove` : ''}, torni a Gerusalemme e vinci la prova finale</b> prima che finiscano i giri. Poi prova a battere il tuo record di punti.`, `You are travelling through the lands of the Bible. <b>You reach your goal if you collect the seals${needPassed() ? `, pass at least ${needPassed()} challenges` : ''}, return to Jerusalem and pass the final challenge</b> before the rounds run out. Then try to beat your best score.`)],
  () => [tr('Ogni giro, in tre mosse', 'Each round, in three steps'), GUIDE[1]()[1].replace('Scegliete una', 'Scegli una').replace('Scegliete il', 'Scegli il').replace('guadagnate', 'guadagni').replace('Rispondete', 'Rispondi').replace('Consultatevi e date una sola risposta.', 'Tocca la risposta: il gioco corregge da solo.').replace('Talk it over and give one answer.', 'Tap your answer: the game checks it for you.'), tr('La risposta giusta dà <b>i punti e il sigillo</b>. Più avanzi, più è difficile: <b>i primi due sigilli a qualsiasi livello, i due successivi almeno a Intermedio, gli ultimi a Esperto</b>.', 'The right answer earns <b>the points and the seal</b>. The further you go, the harder it gets: <b>the first two seals at any level, the next two at Medium or higher, the last ones at Expert</b>.')],
  () => [tr('Le cinque prove', 'The five challenges'), `<div class="g-types">${['chi', 'diretta', 'ordine', 'intruso', 'verso'].map(k => `<div ${k === 'verso' ? 'class="wide"' : ''}><b>${G.TYPES[k]}</b><small>${({ chi: tr('Cinque indizi: meno ne usi, più punti ottieni. Poi scegli tra quattro risposte.', 'Five clues: the fewer you use, the more points you earn. Then choose from four answers.'), diretta: tr('Tre domande: al primo errore ti fermi.', 'Three questions: you stop at the first mistake.'), ordine: tr('Rimetti quattro elementi nella giusta sequenza.', 'Put four items back in the right order.'), intruso: tr('Trova quello che non c\'entra.', 'Find the one that does not belong.'), verso: tr('Cerca nella tua Bibbia il versetto raccontato dal gioco, prima che finisca il tempo.', 'Find in your Bible the verse the game describes, before time runs out.') })[k]}</small></div>`).join('')}</div>`, tr(`<b>Puoi cambiare prova ${G.SWAPS} volte in tutta la partita</b>, ma ogni cambio dimezza i punti.`, `<b>You can swap challenges ${G.SWAPS} times in the whole game</b>, but every swap halves the points.`)],
  () => [tr('Aiuti e imprevisti', 'Lifelines and twists'), `<div class="g-flow"><div><span class="g-pic big">${icon('book')}</span><b>${tr('Apri la Bibbia', 'Open the Bible')}</b><small>${tr('Una volta a partita, per 60 secondi.', 'Once per game, for 60 seconds.')}</small></div><div><span class="g-pic big">${icon('people')}</span><b>${tr('Barnaba', 'Barnabas')}</b><small>${tr('Una volta a partita toglie due risposte sbagliate.', 'Once per game he removes two wrong answers.')}</small></div><div><span class="g-pic big">${icon('storm')}</span><b>${tr('Gli imprevisti', 'The twists')}</b><small>${tr('Ogni tanto, per un giro, la mappa cambia: strade chiuse, città illuminate, vie aperte.', 'Now and then the map changes for one round: closed roads, lit-up cities, open ways.')}</small></div></div>`, tr('Alla fine trovi i passi da rileggere: sono quelli delle prove non superate.', 'At the end you will find the passages to read again: they are from the challenges you missed.')]
];
// La guida del solitario si apre durante una partita in solitario o mentre la si prepara
const pages = () => (screen === 'setup' ? prefs.count === 1 : solo()) ? SOLO_GUIDE : GUIDE;
function guide() {
  const n = ui.page || 0, [title, pic, text] = pages()[n](), last = n === pages().length - 1, playing = (screen === 'play' && !ui.then) || pages() === SOLO_GUIDE;
  $('#guide').innerHTML = `<div class="g-top"><small>${tr('Come si gioca', 'How to play')}, ${n + 1} ${tr('di', 'of')} ${pages().length}</small><button class="btn link" data-act="guide-end">${ui.then ? tr('Salta la spiegazione', 'Skip the explanation') : tr('Chiudi', 'Close')}</button></div><h2 id="guide-title">${title}</h2><div class="g-body">${pic}<p>${text}</p></div>
    <div class="row"><button class="btn alt" data-act="guide-go" data-v="-1" ${n ? '' : 'disabled'}>${tr(`Indietro`, `Back`)}</button>${last ? `${playing ? '' : `<button class="btn alt" data-act="guide-try">${tr('Proviamo un turno insieme', 'Let\'s try a turn together')}</button>`}<button class="btn" data-act="guide-end">${ui.then ? tr('Al sorteggio!', 'Draw lots!') : tr('Ho capito', 'Got it')}</button>` : `<button class="btn" data-act="guide-go" data-v="1">${tr('Avanti', 'Next')}</button>`}<span class="dots">${pages().map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</span></div>`;
  const b = $$('#guide .row .btn').at(-1); if (b) b.focus({ preventScroll: true }); $('#guide').scrollTop = 0; fit();
}

// ---------- Sorteggio ----------
const lotsHTML = () => { const T = game.teams.slice().sort((a, b) => a.emblem - b.emblem), w = game.teams[0], shown = game.drawn && !ui.spin;
  return `<section class="page lots mid ${ui.still ? '' : 'enter'}"><h2>${shown ? tr(`Comincia ${esc(w.name)}!`, `${esc(w.name)} go first!`) : tr('Chi comincia?', 'Who goes first?')}</h2><p class="lead">${shown ? `${tr('Poi, nell\'ordine', 'Then, in order')}: ${listing(game.teams.slice(1).map(t => esc(t.name)))}.` : tr('Si tira a sorte, come facevano gli Israeliti (Proverbi 16:33).', 'By casting lots, as the Israelites did (Proverbs 16:33).')}</p>
    <div class="lot-row">${T.map(t => `<div class="lot ${shown ? t === w ? 'won' : 'dim' : ''}" data-e="${t.emblem}">${tk(t.emblem)}<b>${esc(t.name)}</b></div>`).join('')}</div>
    <div class="row mid">${shown ? `<button class="btn" data-act="begin" data-primary>${tr('Si parte!', 'Off we go!')}</button>` : `<button class="btn" data-act="lots" ${ui.spin ? 'disabled' : 'data-primary'}>${tr(`Tirate a sorte`, `Cast lots`)}</button>`}</div></section>`; };
const RULES = () => tr([['mount', 'Viaggiate', 'A ogni turno scegliete una città. Con la marcia lunga arrivate più lontano, ma la prova è più difficile.'], ['scroll', 'Superate la prova', 'Chi è di turno risponde senza opzioni a «Chi sono?», «Risposta diretta» e «Indovina il verso». Poi gli altri alzano i cartelli. Nella «Risposta diretta» potete anche scegliere tre domande con le opzioni. Cambiare prova dimezza i punti: ogni squadra può farlo 5 volte in tutta la partita.'], ['tree', 'Raccogliete i sigilli', 'Uno per area della Bibbia. Il numero necessario dipende dalla durata scelta.'], ['gift', 'Aprite le sorprese', 'Arrivano a caso tra un turno e l\'altro: domande per tutti, corsa alla Bibbia, mimo e altre sfide con tutta la sala.'], ['storm', 'Attenti agli imprevisti', 'Durano un giro e cambiano la mappa per tutti: strade chiuse, città illuminate, vie aperte.'], ['eye', 'Compite la missione', `È segreta e si scopre solo all\'arrivo: vale ${G.MISSION} punti.`], ['city', 'Tornate a Gerusalemme', 'Chi supera la prova finale vince. Se nessuno arriva in tempo, contano sigilli e punti.'], ['book', 'Usate gli aiuti', 'Una volta a partita: 60 secondi con la Bibbia aperta oppure, con almeno tre squadre, Barnaba: vi alleate con un\'altra squadra e guadagnate entrambe.']],
  [['mount', 'Travel', 'On each turn choose a city. A long march takes you further, but the challenge is harder.'], ['scroll', 'Pass the challenge', 'The team whose turn it is answers “Who am I?”, “Direct answer” and “Find the verse” without options. Then the others hold up their cards. In “Direct answer” you can also choose three questions with options. Swapping a challenge halves the points: each team can do it 5 times in the whole game.'], ['tree', 'Collect the seals', 'One for each area of the Bible. How many you need depends on the length you chose.'], ['gift', 'Open the surprises', 'They come at random between turns: questions for everyone, a Bible race, mime and other contests with the whole room.'], ['storm', 'Watch out for twists', 'They last one round and change the map for everyone: closed roads, lit-up cities, open ways.'], ['eye', 'Complete your mission', `It is secret and revealed only on arrival: it is worth ${G.MISSION} points.`], ['city', 'Return to Jerusalem', 'Whoever passes the final challenge wins. If nobody gets there in time, seals and points count.'], ['book', 'Use your lifelines', 'Once per game: 60 seconds with the Bible open or, with at least three teams, Barnabas: join forces with another team and both of you earn.']]);
// «Nuova partita» è una sola: si sceglie lì se giocare in solitario o a squadre
const whoHTML = () => `<fieldset><legend>${tr(`Chi gioca?`, `Who is playing?`)}</legend>${seg('count', [[1, tr('Solitario', 'Solo')], ...[2, 3, 4, 5, 6].map(n => [n, tr(`${n} squadre`, `${n} teams`)])])}</fieldset>`;
const sheets = {
  home: () => `<section class="home enter"><h1>${tr(`Verso Gerusalemme`, `The Road to Jerusalem`)} <span class="young">Young</span></h1><p>${tr(`Un viaggio sulle strade della Bibbia, a squadre o in solitario.`, `A journey along the roads of the Bible, in teams or solo.`)}</p><div class="row">${game ? `<button class="btn" data-act="resume" data-primary>${tr('Riprendi la partita', 'Resume game')}</button><button class="btn alt" data-act="setup">${tr('Nuova partita', 'New game')}</button>` : `<button class="btn" data-act="setup" data-primary>${tr('Nuova partita', 'New game')}</button>`}<button class="btn alt" data-act="guide">${tr(`Come si gioca`, `How to play`)}</button>${canInstall() ? `<button class="btn alt" data-act="install">${tr('Installa l\'app', 'Install the app')}</button>` : ''}<a class="btn link" href="cartelli.html" target="_blank" rel="noopener">${tr(`Stampa i cartelli A B C D`, `Print the A B C D cards`)}</a><a class="btn link" href="missioni.html" target="_blank" rel="noopener">${tr('Stampa le missioni segrete', 'Print the secret missions')}</a><button class="btn link" data-act="lang" data-v="${tr('en', 'it')}" lang="${tr('en', 'it')}">${tr('English', 'Italiano')}</button></div></section>`,
  setup: () => prefs.count === 1 ? `<form class="page setup enter" data-form="setup"><h2>${tr(`Prepariamo il viaggio`, `Let's prepare for the journey`)}</h2>
    ${whoHTML()}
    <p class="lead">${tr(`Il gioco corregge le risposte: non servono fogli né cartelli. Tieni vicino la tua Bibbia.`, `The game checks your answers: no paper or cards needed. Keep your Bible close by.`)}</p>
    <div class="pair"><fieldset><legend>${tr(`Il tuo nome`, `Your name`)}</legend><div class="names"><label>${tk(prefs.soloEmblem)}<input aria-label="${tr(`Il tuo nome`, `Your name`)}" maxlength="20" placeholder="${tr('Tu', 'You')}" value="${esc(prefs.soloName)}" autocomplete="off"></label></div></fieldset>
    <fieldset><legend>${tr(`Il tuo simbolo`, `Your symbol`)}</legend>${seg('soloEmblem', EMBLEMS.map((e, i) => [i, `${icon(e[1])}<span class="sr">${teamName(i)}</span>`]))}</fieldset></div>
    <fieldset><legend>${tr(`Durata`, `Length`)}</legend>${seg('mode', Object.entries(G.SOLO).map(([k, m]) => [k, `${MODE_NAMES()[k]}: ${m.goal} ${tr('sigilli e', 'seals and')} ${m.need} ${tr('prove in', 'challenges in')} ${m.rounds} ${tr('giri', 'rounds')}${best()[k] ? ` · ${tr('record', 'best')} ${pts(best()[k])}` : ''}`]))}</fieldset>
    <div class="pair"><fieldset><legend>${tr(`Imprevisti`, `Twists`)}</legend>${seg('surprises', [[1, tr('A caso', 'At random')], [2, tr('A caso, più rari', 'At random, rarer')], [0, tr('Senza', 'None')]])}</fieldset>
    <fieldset><legend>${tr(`Missione`, `Mission`)}</legend>${seg('missions', [[true, tr('Sì', 'Yes')], [false, 'No']])}</fieldset></div>
    <div class="pair"><fieldset><legend>${tr(`Tempo per ragionare`, `Time to think`)}</legend>${seg('timer', TIMERS())}</fieldset>
    ${audioHTML()}</div>
    ${game ? `<p style="margin-top:.8rem">${tr('Iniziando, la partita in sospeso verrà sostituita.', 'Starting will replace the game in progress.')}</p>` : ''}
    <div class="row"><button class="btn alt" type="button" data-act="home">${tr(`Indietro`, `Back`)}</button><button class="btn" type="submit" data-v="play" data-primary>${tr(`Partenza`, `Let's go`)}</button><button class="btn alt" type="button" data-act="guide">${tr(`Come si gioca`, `How to play`)}</button></div></form>` : `<form class="page setup enter" data-form="setup"><h2>${tr(`Prepariamo il viaggio`, `Let's prepare for the journey`)}</h2>
    ${whoHTML()}
    <fieldset><legend>${tr(`Nomi delle squadre`, `Team names`)}</legend><div class="names">${EMBLEMS.slice(0, prefs.count).map((_, i) => `<label>${tk(i)}<span class="sr">${tr('Squadra', 'Team')} ${i + 1}</span><input maxlength="20" placeholder="${teamName(i)}" value="${esc(prefs.names[i] || '')}" autocomplete="off"></label>`).join('')}</div></fieldset>
    <fieldset><legend>${tr(`Durata`, `Length`)}</legend>${seg('mode', Object.entries(G.MODES).map(([k, m]) => [k, `${MODE_NAMES()[k]}: ${m.goal} ${tr('sigilli, massimo', 'seals, up to')} ${m.rounds} ${tr('giri', 'rounds')}`]))}</fieldset>
    <div class="pair"><fieldset><legend>${tr(`Sorprese e imprevisti`, `Surprises and twists`)}</legend>${seg('surprises', [[1, tr('A caso', 'At random')], [2, tr('A caso, più rari', 'At random, rarer')], [0, tr('Senza', 'None')]])}</fieldset>
    <fieldset><legend>${tr(`Missione segreta per ogni squadra`, `Secret mission for each team`)}</legend>${seg('missions', [[true, tr('Sì', 'Yes')], [false, 'No']])}</fieldset></div>
    <div class="pair"><fieldset><legend>${tr(`Tempo per ragionare`, `Time to think`)}</legend>${seg('timer', TIMERS())}</fieldset>
    ${audioHTML()}</div>
    ${game ? `<p style="margin-top:.8rem">${tr('Iniziando, la partita in sospeso verrà sostituita.', 'Starting will replace the game in progress.')}</p>` : ''}
    <div class="row"><button class="btn alt" type="button" data-act="home">${tr(`Indietro`, `Back`)}</button><button class="btn" type="submit" data-v="play" data-primary>${tr(`Partiamo`, `Let's go`)}</button><button class="btn alt" type="submit" data-v="demo">${tr(`Prima la spiegazione`, `Explain it first`)}</button></div></form>`,
  rules: () => `<section class="page enter"><h2>${tr(`Ora sapete come si gioca. In breve:`, `Now you know how to play. In short:`)}</h2><ul class="rules">${RULES().map(([i, t, d]) => `<li><span class="ic">${icon(i)}</span><div><b>${t}</b>${d}</div></li>`).join('')}</ul><div class="row"><button class="btn" data-act="rules-end" data-primary>${ui.then === 'play' ? tr('Al sorteggio!', 'Draw lots!') : tr('Ho capito', 'Got it')}</button></div></section>`,
  end: () => FINALE[finSteps()[ui.fin || 0]]()
};

// Arrivo in quattro quadri: le porte, le missioni svelate, chi vince, i ricordi del viaggio
const best = () => store.get('best', {}); // record del gioco solitario, uno per durata
const finSteps = () => ['gate', ...(game.awards.some(a => a !== null) ? ['missions'] : []), 'winner', 'memories'];
// L'arrivo: si va alle porte, i sigilli le aprono, si entra nella luce e la città fa festa.
// «triumph» è la squadra che ha appena superato la prova finale; alla fine della partita entrano tutte.
const alone = () => !!ui.triumph, doneOnce = () => !alone() && game.teams.some(t => t.finished);
function arrivalHTML() {
  const T = alone() ? [G.team(game)] : game.teams, pawns = T.map(t => pawnSVG(t.emblem)), locks = alone() ? T[0].seals.map(a => icon(BANK.areas[a].icon, 'x="-23" y="-23" width="46" height="46" fill="#ffe9b8" color="#ffe9b8"')) : [];
  return `<section class="tableau arrival ${doneOnce() ? 'direct' : ''} ${ui.show ? 'now' : ''}" style="--open:${opening()}s"><div class="stage">${SC.inside(pawns)}${doneOnce() ? '' : SC.gate(pawns, locks)}<i class="flash"></i></div><div class="slot">${ui.show ? arrivalCaption() : `<button class="btn alt skip" data-act="skip">${tr('Salta', 'Skip')}</button>`}</div></section>`;
}
const opening = () => alone() ? 2.4 + G.team(game).seals.length * .5 : 2.2;
function arrivalCaption() {
  const more = alone() && game.turn < game.teams.length - 1, name = alone() ? esc(G.team(game).name) : '';
  const [h, p, act, label] = alone() ? [tr(one(`${name}: sei a Gerusalemme!`, `${name}: siete a Gerusalemme!`), `${name}: you are in Jerusalem!`), more ? tr('La prova finale è superata. Ora si completa il giro: poi si scopre chi ha vinto.', 'You have passed the final challenge. Now the round is completed: then we find out who has won.') : one(tr('La prova finale è superata: le porte sono aperte.', 'You have passed the final challenge: the gates are open.'), tr('La prova finale è superata e il giro è completo.', 'You have passed the final challenge and the round is complete.')), 'next', more ? tr('Completiamo il giro', 'Complete the round') : tr('Avanti', 'Next')]
    : [doneOnce() ? tr('Tutta la città è in festa!', 'The whole city is celebrating!') : tr('Il viaggio è finito: benvenuti a Gerusalemme!', 'The journey is over: welcome to Jerusalem!'), tr('Tutti i pellegrini sono arrivati.', 'All the pilgrims have arrived.'), 'fin', finSteps()[1] === 'missions' ? tr('Sveliamo le missioni', 'Reveal the missions') : tr('Chi ha vinto?', 'Who has won?')];
  return `<div class="caption"><h2>${bare(h)}</h2><p class="how">${p} <span class="ref">${tr('Salmo', 'Psalm')} 122:1-2</span></p><button class="btn" data-act="${act}" data-primary>${label}</button></div>`;
}
const fitStage = () => document.documentElement.style.setProperty('--fit', Math.max(innerWidth / 1600, innerHeight / 900)); fitStage(); addEventListener('resize', fitStage);
function playArrival() {
  const mine = ui, o = doneOnce() ? -3.7 : opening(), live = () => ui === mine && !mine.show && screen === 'play', at = (sec, f) => setTimeout(() => { if (live()) f(); }, Math.max(0, sec * 1000));
  const festa = () => { sfx.win(); confetti(); [[.2, .3], [.8, .25], [.5, .18], [.33, .2], [.68, .34]].forEach(([x, y], i) => setTimeout(() => { if (ui === mine && !calm()) SC.fx.burst(innerWidth * x, innerHeight * y, 70); }, i * 420)); };
  mine.finish = () => { if (!live()) return; mine.show = true; const el = $('.arrival'); if (!mine.feast) el.classList.add('now'); else el.classList.add('over'); el.querySelector('.slot').innerHTML = arrivalCaption(); el.querySelector('[data-primary]').focus({ preventScroll: true }); if (!mine.feast) { SC.fx.stop(); festa(); } };
  if (calm()) return mine.finish();
  if (o > 0) {
    if (alone()) G.team(game).seals.forEach((a, i) => at(1.9 + i * .5, () => { sfx.key(i); sparkle($$('.lock')[i], 34); }));
    at(o - .25, sfx.rumble); at(o + .3, () => { sfx.gates(); SC.fx.dust(innerWidth / 2, innerHeight * .8); });
  }
  at(o + 3.9, () => { mine.feast = true; festa(); });
  at(o + 6.6, mine.finish);
}
const FINALE = {
  gate: () => arrivalHTML(),
  missions: () => `<section class="page missions end ${ui.still ? '' : 'enter'}"><h2>${one(tr(`La tua missione`, `Your mission`), tr(`Le missioni segrete`, `The secret missions`))}</h2><p class="lead mid">${one(tr(`Una missione compiuta vale ${G.MISSION} punti.`, `A completed mission is worth ${G.MISSION} points.`), tr(`Chi l'ha compiuta riceve ${G.MISSION} punti.`, `Teams that completed theirs receive ${G.MISSION} points.`))}</p><ul class="reveal">${game.teams.map((t, i) => { const m = G.MISSIONS[t.mission], ok = game.awards[i]; return `<li class="${ok ? 'ok' : ''}" style="--n:${i}">${tk(t.emblem)}<div><b>${esc(t.name)}: ${m.name}</b><span>${task(m)}</span></div><em>${ok ? `${tr('Compiuta!', 'Completed!')} +${G.MISSION}` : tr('Non compiuta', 'Not completed')}</em></li>`; }).join('')}</ul><div class="row mid"><button class="btn" data-act="fin" data-primary>${one(tr(`Com'è andata?`, `How did it go?`), tr(`Chi ha vinto?`, `Who has won?`))}</button></div></section>`,
  winner: () => { const w = G.winners(game), R = G.ranking(game), names = w.map(i => esc(game.teams[i].name));
    if (solo()) { const t = game.teams[0], R = game.record || { best: 0 };
      return `<section class="page end enter"><div class="hero">${t.finished ? `<svg viewBox="-200 -200 400 400" aria-hidden="true">${SC.rays(0, 0)}</svg>` : ''}${tk(t.emblem)}</div><h2>${t.finished ? tr('Meta raggiunta!', 'Journey complete!') : tr('Il viaggio finisce qui', 'The journey ends here')}</h2><p class="lead mid">${t.finished ? bare(tr(`${esc(t.name)}, hai superato la prova finale in ${game.round} ${game.round === 1 ? 'giro' : 'giri'} su ${game.rounds}.`, `${esc(t.name)}, you passed the final challenge in ${game.round} of ${game.rounds} rounds.`)) : tr('I giri sono finiti prima della prova finale. La strada resta aperta: riprova!', 'The rounds ran out before the final challenge. The road is still open: try again!')}</p>
      <ol class="rank"><li class="top" style="--n:0">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="s">${t.seals.map(a => seal(a)).join('')}</span><span class="p">${pts(t.score)}</span></li></ol><p class="lead mid"><b>${R.fresh ? tr('Nuovo record!', 'New best score!') : R.best ? `${tr('Il tuo record', 'Your best score')}: ${pts(R.best)}` : ''}</b></p>
      <div class="row mid"><button class="btn" data-act="fin" data-primary>${tr(`I ricordi del viaggio`, `Memories of the journey`)}</button></div></section>`; }
    return `<section class="page end enter"><div class="hero"><svg viewBox="-200 -200 400 400" aria-hidden="true">${SC.rays(0, 0)}</svg>${w.map(i => tk(game.teams[i].emblem)).join('')}</div><h2>${names.length > 1 ? tr(`Vincono insieme ${listing(names)}!`, `${listing(names)} win together!`) : tr(`Vince ${names[0]}!`, `The winner: ${names[0]}!`)}</h2><p class="lead mid">${game.teams.some(t => t.finished) ? tr('La prova finale a Gerusalemme è superata.', 'The final challenge in Jerusalem has been passed.') : tr('Il tempo del viaggio è finito: contano i sigilli, poi i punti.', 'The journey\'s time is up: seals count first, then points.')}</p>
      <ol class="rank">${R.map((i, n) => { const t = game.teams[i]; return `<li class="${w.includes(i) ? 'top' : ''}" style="--n:${R.length - 1 - n}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="s">${t.seals.map(a => seal(a)).join('')}</span><span class="p">${pts(t.score)}</span></li>`; }).join('')}</ol>
      <div class="row mid"><button class="btn" data-act="fin" data-primary>${tr(`I ricordi del viaggio`, `Memories of the journey`)}</button></div></section>`; },
  memories: () => { const m = G.memories(game), who = i => `<span class="who">${tk(game.teams[i].emblem)}<b>${esc(game.teams[i].name)}</b></span>`, H = m.hardest, q = H && G.byId[H.id];
    const card = (ic, title, body, n) => `<div class="memo" style="--n:${n}"><span class="ic">${icon(ic)}</span><div><h3>${title}</h3>${body}</div></div>`;
    const cards = [H && card('mount', tr('La prova più difficile', 'The hardest challenge'), `<p>${who(H.team)}</p><p>${G.TYPES[H.type]}, ${tr(`livello ${G.LEVELS[H.level].name}`, `${G.LEVELS[H.level].name} level`)}: ${esc(H.type === 'diretta' || H.type === 'chi' ? q.options[0] : q.ref)}</p>`, 0),
      m.friends.length ? card('people', tr('Cuore di Barnaba', 'Heart of Barnabas'), `<p>${m.friends.slice(0, 2).map(([a, b]) => `${who(a)} ${tr('con', 'with')} ${who(b)}`).join('<br>')}</p><p>${tr(`Prova superata insieme`, `Challenge passed together`)}</p>`, 1) : '',
      m.traveller && card('scroll', one(tr('Il tuo cammino', 'Your path'), tr('Chi ha viaggiato di più', 'The greatest travellers')), `<p>${m.traveller.teams.map(who).join(' ')}</p><p>${m.traveller.n} ${m.traveller.n === 1 ? tr('città visitata', 'city visited') : tr('città visitate', 'cities visited')}</p>`, 2),
      m.streak && m.streak.n > 1 ? card('flame', tr('La serie più lunga', 'The longest streak'), `<p>${m.streak.teams.map(who).join(' ')}</p><p>${m.streak.n} ${tr(`prove superate di fila`, `challenges passed in a row`)}</p>`, 3) : ''].filter(Boolean).join('');
    return `<section class="page end memories enter"><h2>${tr(`I ricordi del viaggio`, `Memories of the journey`)}</h2><div class="memos">${cards}</div>${m.reread.length ? `<div class="reread"><h3>${tr(`Da rileggere a casa`, `To read again at home`)}</h3><p>${m.reread.map(r => `<span>${esc(r)}</span>`).join('')}</p><small>${tr(`Sono i passi delle prove non superate.`, `These are the passages from the challenges you missed.`)}</small></div>` : ''}<div class="row mid"><button class="btn link" data-act="fin-back">${one(tr(`Torna al risultato`, `Back to the result`), tr(`Torna alla classifica`, `Back to the standings`))}</button><button class="btn alt" data-act="home">${tr(`Schermata iniziale`, `Home screen`)}</button><button class="btn" data-act="setup" data-primary>${tr(`Nuova partita`, `New game`)}</button></div></section>`; }
};

const label = t => `aria-label="${t}" title="${t}"`;
let shownAt = '';
function render() {
  const play = screen === 'play', ph = play ? game.phase : null;
  // Cambiata schermata si riparte dall'alto, anche nei riquadri che scorrono da soli
  const now = [screen, ph, play && game.turn, ph === 'trial' && game.step, ph === 'event' && game.event.step].join(); if (now !== shownAt) { shownAt = now; $('#side').scrollTop = $('#sheet').scrollTop = 0; }
  document.documentElement.classList.toggle('calm', calm());
  document.body.classList.toggle('home-on', !play); document.body.classList.toggle('first', screen === 'home');
  $('#side').innerHTML = play && ['map', 'level', 'final'].includes(ph) ? (moving ? side.map() : side[ph]()) : '';
  const sheet = $('#sheet'); sheet.className = screen === 'home' ? 'clear' : ui.triumph || (ph === 'end' && !ui.fin) || (ph === 'map' && fresh() && ui.omen) ? 'full' : ph === 'end' ? 'dusk' : '';
  if (!(ui.finish && $('.arrival'))) sheet.innerHTML = !play ? sheets[screen]() : ui.triumph ? arrivalHTML() : ph === 'trial' ? trialHTML() : ph === 'event' ? eventHTML() : ph === 'lots' ? lotsHTML() : ph === 'missions' ? missionsHTML() : ph === 'map' && fresh() && ui.omen ? omenHTML() : ph === 'end' ? sheets.end() : '';
  $('#tools').innerHTML = (screen !== 'home' ? `<button class="tool" data-act="home" ${label(tr('Schermata iniziale', 'Home screen'))}>${icon('home')}</button>` : '') +
    (screen !== 'home' && !demo() && ph !== 'end' ? `<button class="tool" data-act="guide" ${label(tr('Come si gioca', 'How to play'))}>${icon('help')}</button>` : '') +
    `<button class="tool ${prefs.music ? '' : 'off'}" data-act="tune" ${label(prefs.music ? tr('Togli la musica di sottofondo', 'Turn off the background music') : tr('Metti la musica di sottofondo', 'Turn on the background music'))}>${icon('note')}</button>` +
    `<button class="tool" data-act="mute" ${label(heard() ? tr('Spegni tutto l\'audio', 'Turn off all audio') : tr('Riaccendi tutto l\'audio', 'Turn audio back on'))}>${icon(heard() ? 'sound' : 'mute')}</button>` +
    (document.documentElement.requestFullscreen ? `<button class="tool" data-act="full" ${label(tr('Schermo intero', 'Full screen'))}>${icon('full')}</button>` : '') +
    `<button class="tool" data-act="settings" ${label(tr('Impostazioni', 'Settings'))}>${icon('gear')}</button>`;
  fit(); drawMap();
  camera(); music(); ambience();
  ui.still = ['trial', 'event', 'lots', 'missions'].includes(ph); delete ui.tile; ui.fresh = ui.deal = ui.hit = ui.shown = false; ui.planted = null;
  const p = $('[data-primary]'); if (p) p.focus({ preventScroll: true });
}

// Caratteri grandi: ogni schermata usa la misura più grande che ci sta senza scorrere, così si legge bene anche su un telo lontano.
// Telefoni e schermi in verticale hanno già una disposizione loro, che scorre, e restano come sono.
const BIGGEST = 1.9;
function fit() {
  const root = document.documentElement, size = z => root.style.setProperty('--z', z), box = $('dialog[open]');
  size(1); const big = prefs.big && matchMedia('(orientation: landscape) and (min-height: 501px)').matches; root.classList.toggle('big', big); if (!big) return;
  if (!box && $('#sheet').className === 'full') return size(1.35); // scene a tutto schermo: la scritta è breve e il disegno si muove
  const boxes = box ? [box] : [$('#side'), $('#sheet')], fits = z => { size(z); return boxes.every(e => e.scrollHeight - e.clientHeight < 2 && e.scrollWidth - e.clientWidth < 2); };
  let lo = 1, hi = BIGGEST; root.classList.add('fitting'); // si misura la posizione finale, anche se gli elementi stanno ancora entrando in scena
  if (fits(hi)) lo = hi; else while (hi - lo > .03) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  size(Math.floor(lo * 100) / 100); root.classList.remove('fitting');
}
addEventListener('resize', fit); $$('dialog').forEach(d => d.addEventListener('close', fit)); document.fonts.addEventListener('loadingdone', fit);

const confetti = () => { if (!calm()) SC.fx.confetti(EMBLEMS.map(e => e[2]).concat('#e3b04b', '#f8ebca')); };
const sparkle = (el, n) => { if (calm() || !el) return; const b = el.getBoundingClientRect(); SC.fx.burst(b.left + b.width / 2, b.top + b.height / 2, n); };
function settings() {
  $('#settings').innerHTML = `<h2 id="set-title">${tr('Impostazioni', 'Settings')}</h2>
    <fieldset><legend>${tr('Lingua · Language', 'Language · Lingua')}</legend>${seg('lang', [['it', 'Italiano'], ['en', 'English']])}</fieldset>
    ${audioHTML()}
    ${prefs.music ? `<fieldset><legend>${tr(`Volume della musica`, `Music volume`)}</legend>${seg('music', [[.5, tr('Bassa', 'Low')], [1, tr('Normale', 'Normal')]])}</fieldset>` : ''}
    <fieldset><legend>${tr(`Caratteri`, `Text size`)}</legend>${seg('big', [[true, tr('Grandi', 'Large')], [false, tr('Normali', 'Normal')]])}<small>${tr(`Grandi: per chi proietta, con lo schermo in orizzontale.`, `Large: for projecting, with the screen in landscape.`)}</small></fieldset>
    <fieldset><legend>${tr(`Animazioni`, `Animations`)}</legend>${seg('motion', [[true, tr('Attive', 'On')], [false, tr('Ridotte', 'Reduced')]])}</fieldset>
    <fieldset><legend>${tr(`Tempo per ragionare`, `Time to think`)}</legend>${seg('timer', TIMERS())}<small>${tr(`Vale dalla prossima prova.`, `Applies from the next challenge.`)}</small></fieldset>
    <fieldset><legend>${tr('Prove già uscite', 'Challenges already seen')}: ${store.get('seen', []).length} ${tr('su', 'of')} ${Object.keys(G.byId).length - 1}</legend><button class="btn alt" data-act="reset-seen">${tr(`Rimetti in gioco tutte le prove`, `Put all challenges back in play`)}</button><small>${tr(`Le prove nuove escono sempre per prime. Tutto resta salvato solo in questo browser.`, `New challenges always come up first. Everything is saved only in this browser.`)}</small></fieldset>
    ${game && !demo() && screen === 'play' && game.phase !== 'end' && game.teams[0].mission !== undefined ? `<fieldset><legend>${one(tr(`Rileggere la missione`, `Read your mission again`), tr(`Rivedere una missione segreta`, `See a secret mission again`))}</legend>${ui.recall !== undefined ? `<p class="tip"><b>${G.MISSIONS[game.teams[ui.recall].mission].name}.</b> ${task(G.MISSIONS[game.teams[ui.recall].mission])}</p>` : `<div class="pal">${game.teams.map((t, i) => `<button data-act="recall" data-v="${i}">${tk(t.emblem)}${esc(t.name)}</button>`).join('')}</div>`}<small>${solo() ? '' : tr(`Le altre squadre chiudono gli occhi: resta visibile 7 secondi.`, `The other teams close their eyes: it stays visible for 7 seconds.`)}</small></fieldset>` : ''}
    <div class="row"><button class="btn" data-act="close">${tr(`Fatto`, `Done`)}</button></div>`;
}

// Tornati alla mappa, i sigilli volano al loro posto e i punti salgono
function reward({ gains, seals }, area, before) {
  if (calm()) return;
  const cards = $$('#side .team'), t0 = performance.now(), to = game.teams.map(t => t.score);
  if (gains.some(Boolean)) requestAnimationFrame(function step(t) {
    if (!cards[0] || !cards[0].isConnected) return; const k = Math.min(1, Math.max(0, t - t0 - 500) / 800);
    cards.forEach((c, i) => { if (gains[i]) c.querySelector('.p').textContent = pts(Math.round(before[i] + (to[i] - before[i]) * k)); });
    if (k < 1) requestAnimationFrame(step);
  });
  seals.forEach((i, n) => {
    const goal = cards[i] && cards[i].querySelectorAll('.s .seal')[area]; if (!goal) return;
    const b = goal.getBoundingClientRect(), fly = goal.cloneNode(true), dx = innerWidth * .4 - b.left, dy = innerHeight * .45 - b.top;
    if (b.top > innerHeight) return; // fuori dallo schermo del telefono
    fly.className = 'seal fly'; Object.assign(fly.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px' });
    document.body.append(fly); goal.style.opacity = 0;
    const done = () => { fly.remove(); goal.style.opacity = ''; goal.classList.add('got'); if (goal.isConnected) sparkle(goal, 26); };
    const a = fly.animate([{ transform: `translate(${dx}px,${dy}px) scale(5) rotate(-20deg)`, opacity: 0 }, { transform: `translate(${dx}px,${dy}px) scale(5)`, opacity: 1, offset: .25 }, { transform: `translate(${dx * .45}px,${dy * .8 - 60}px) scale(3)`, opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: n * 180, easing: 'ease-in-out', fill: 'both' });
    a.onfinish = done; a.oncancel = done;
  });
}
const prefsMode = () => Object.keys(G.MODES).find(k => G.MODES[k].goal === game.goal); // la durata della partita, non quella scelta dopo nelle preferenze
const readNames = () => { if (prefs.count === 1) { const el = $('.names input'); if (el) prefs.soloName = el.value.trim(); return; } $$('.names input').forEach((el, i) => { prefs.names[i] = el.value.trim(); }); };
function openTrial() { ui = { then: ui.then, deal: true }; startClock(demo() ? 0 : trialTime()); if (demo()) delete ui.time; save(); sfx.go(); render(); scrollTo(0, 0); }
function endDemo() { game = saved; saved = null; stopClock(); moving = false; }
// ---------- App installabile ----------
// Chrome, Edge e Android offrono l'installazione da soli; su iPhone e iPad si passa dal menu Condividi, quindi si spiega come fare
let installer = null;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const canInstall = () => !installed() && (!!installer || apple);
const homeAgain = () => { if (screen === 'home') render(); };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; homeAgain(); });
addEventListener('appinstalled', () => { installer = null; homeAgain(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

// Sul telefono in verticale la mappa sta sopra le scelte: si torna su per vedere il viaggio
const toMap = () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
const acts = {
  home() { stopClock(); moving = false; SC.fx.stop(); if (screen === 'setup') { readNames(); savePrefs(); } if (demo()) endDemo(); if (game && game.phase === 'end') game = null; screen = 'home'; ui = {}; render(); },
  setup() { if (game && game.phase === 'end') game = null; screen = 'setup'; ui = {}; render(); },
  options() { if (!G.showOptions(game)) return; stopClock(); delete ui.time; ui.deal = true; if (prefs.timer) startClock(prefs.timer); save(); sfx.others(); render(); $('#sheet').scrollTo(0, 0); },
  hint() { if (G.useHint(game)) { save(); sfx.right(); render(); } },
  resume() { screen = 'play'; ui = {}; if (game.phase === 'trial' && game.step === 'think') startClock(trialTime()); if (game.phase === 'event' && game.event.step === 'play') eventClock(); render(); },
  guide() { ui.page = 0; $('#guide').showModal(); guide(); },
  'guide-go'(el) { ui.page = Math.min(pages().length - 1, Math.max(0, (ui.page || 0) + +el.dataset.v)); sfx.tap(); guide(); },
  'guide-end'() { $('#guide').close(); },
  'guide-try'() { const then = ui.then || 'home'; $('#guide').close(); startDemo(then); },
  lots() {
    if (!G.castLots(game)) return; save(); if (calm()) { sfx.win(); return render(); }
    ui.spin = true; render(); const mine = game, T = $$('.lot'), goal = T.findIndex(e => +e.dataset.e === game.teams[0].emblem), steps = T.length * Math.ceil(16 / T.length) + goal; let i = 0;
    (function step() {
      if (game !== mine || !ui.spin) return;
      if (!T[0].isConnected) { ui.spin = false; return render(); } // la schermata è stata ridisegnata: si mostra subito l'esito
      T.forEach((e, k) => e.classList.toggle('hot', k === i % T.length)); sfx.tick();
      if (i++ < steps) setTimeout(step, 70 + 330 * (i / steps) ** 3); else setTimeout(() => { if (game !== mine || !ui.spin) return; ui.spin = false; sfx.win(); render(); }, 700);
    })();
  },
  begin() { if (G.begin(game)) { ui = {}; save(); sfx.go(); render(); scrollTo(0, 0); } },
  embark() { if (G.embark(game)) { ui = {}; save(); sfx.horn(); render(); scrollTo(0, 0); } },
  peek(el) { const mine = ui = { still: true, peek: +el.dataset.v }; sfx.others(); render(); setTimeout(() => { if (ui !== mine || screen !== 'play') return; ui = { still: true }; sfx.horn(); render(); }, 7000); },
  recall(el) { const mine = ui; ui.recall = +el.dataset.v; settings(); setTimeout(() => { delete mine.recall; if ($('#settings').open) settings(); }, 7000); },
  'omen-open'() { if (!fresh()) return; ui = { omen: true }; const t = game.omen.type; ({ tempesta: () => air && thunder(.9), briganti: sfx.wrong, stella: sfx.star, manna: sfx.star, acque: sfx.gates, mura: sfx.horn })[t](); render(); scrollTo(0, 0);
    if (calm()) return; if (t === 'tempesta') setTimeout(() => { if (ui.omen) SC.fx.rain(10); }, 900); if (t === 'manna') SC.fx.manna(); if (t === 'stella') SC.fx.fireflies(); if (t === 'mura') setTimeout(() => { if (ui.omen) { SC.fx.dust(innerWidth / 2, innerHeight * .55); sfx.storm(); } }, 900); },
  'omen-ok'() { const before = game.teams.map(t => t.score), gains = G.acceptOmen(game); if (!gains) return; SC.fx.stop(); ui = {}; save(); sfx.go(); render(); reward({ gains, seals: [] }, 0, before); scrollTo(0, 0); },
  fin() { ui = { fin: (ui.fin || 0) + 1 }; SC.fx.stop(); render(); $('#sheet').scrollTo(0, 0); const st = finSteps()[ui.fin];
    if (st === 'missions') { sfx.others(); if (!calm()) $$('.reveal .ok').forEach(el => setTimeout(() => { if (el.isConnected) { sparkle(el.querySelector('em'), 34); sfx.right(); } }, 700 + 650 * +el.style.getPropertyValue('--n'))); }
    if (st === 'winner') { if (solo() && !game.teams[0].finished) return sfx.star(); sfx.win(); confetti(); setTimeout(() => sparkle($('.hero .tk'), 80), 500); }
    if (st === 'memories') sfx.star(); },
  'fin-back'() { ui.fin--; render(); },
  tune() { setAudio(!prefs.music, prefs.sound); render(); },
  'rules-end'() { screen = ui.then === 'play' ? 'play' : 'home'; ui = {}; sfx.go(); render(); },
  travel(el) { if (moving || !allowed(el.dataset.city)) return; if (G.travel(game, el.dataset.city)) { save(); toMap(); journey(game.from, () => { sfx.tap(); render(); scrollTo(0, 0); }); if (!moving) render(); } },
  gofinal() { if (G.goFinal(game)) { save(); toMap(); journey(game.from, () => { sfx.others(); render(); }); } },
  area(el) { G.startFinal(game, +el.dataset.v); openTrial(); },
  level(el) {
    if (!G.chooseLevel(game, el.dataset.v)) return;
    if (demo()) { game.item = { id: 'demo', order: [2, 0, 1, 3] }; }
    openTrial();
  },
  redraw() { if (!G.redraw(game)) return; openTrial(); ui.split = true; sfx.halve(); render(); $('#sheet').scrollTo(0, 0); delete ui.split; },
  quiz() { if (G.useQuiz(game)) openTrial(); },
  clue() { G.nextClue(game); ui.fresh = true; startClock(prefs.timer); save(); sfx.tap(); render(); },
  choose(el) { const v = el.dataset.v; G.choose(game, v); save(); sfx.tap(); render(); const b = $(`.opt[data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
  bible() { if (G.useBible(game)) { ui.bible = true; startClock(60); save(); sfx.go(); render(); } },
  pal() { ui.pal = !ui.pal; render(); },
  ally(el) { if (G.useBarnaba(game, +el.dataset.v)) { ui.pal = false; save(); sfx.right(); render(); } },
  lock() { stopClock(); if (solo()) return acts.reveal(); game.step = 'others'; ui.deal = true; save(); sfx.others(); render(); },
  back() { G.back(game); delete ui.time; save(); render(); },
  vote(el) { const i = +el.dataset.i; G.answer(game, i, el.dataset.v); save(); sfx.tap();
    if (game.step === 'verdict') return render();
    el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', game.others[i] === b.dataset.v)); },
  reveal() { G.reveal(game); ui.shown = true; save(); if (game.ok !== null) verdict(); else sfx.others(); render(); $('#sheet').scrollTo(0, 0); $('#live').textContent = $('.answer').textContent; },
  ok(el) { game.ok = el.dataset.v === '1'; save(); verdict(); render(); },
  why() { game.why = !game.why; save(); sfx.tap(); render(); },
  skip() { if (ui.finish) ui.finish(); },
  next() {
    if (G.more(game)) { SC.fx.stop(); G.nextQuestion(game); return openTrial(); }
    if (game.final && game.ok && !demo() && !ui.triumph) { stopClock(); ui = { triumph: true }; render(); playArrival(); return scrollTo(0, 0); }
    SC.fx.stop();
    const won = G.outcome(game), city = G.team(game).city, before = game.teams.map(t => t.score);
    if (!G.next(game)) return; stopClock(); ui = { then: ui.then, planted: won.seals.length ? city : null };
    if (demo()) { const then = ui.then; endDemo(); screen = 'rules'; ui = { then }; return render(); }
    if (game.phase === 'end' && solo()) {
      const t = game.teams[0], all = best(), old = all[prefsMode()] || 0; game.record = { best: old, fresh: t.score > old };
      if (game.record.fresh) store.set('best', { ...all, [prefsMode()]: t.score });
      store.set('seen', game.seen); store.del('game'); ui = { fin: 0 }; acts.fin();
    } else if (game.phase === 'end') { store.set('seen', game.seen); store.del('game'); render(); playArrival(); } else { save(); render(); reward(won, G.CITIES[city], before); }
    scrollTo(0, 0);
  },
  'ev-open'() { if (!G.openEvent(game)) return; save(); ui = {}; sfx.horn(); render(); scrollTo(0, 0); },
  'ev-start'() { game.event.step = 'play'; ui = { deal: true }; eventClock(); save(); sfx.go(); render(); },
  'ev-skip'() { G.closeEvent(game); stopClock(); ui = {}; save(); render(); },
  'ev-vote'(el) { const i = +el.dataset.i, v = game.event.votes; v[i] = v[i] === el.dataset.v ? null : el.dataset.v; save(); sfx.tap(); el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', v[i] === b.dataset.v)); },
  'ev-go'() { const mine = ui = { still: true }; let n = 3;
    (function step() { if (ui !== mine || screen !== 'play') return; if (n) { ui.count = n--; sfx.tick(); render(); setTimeout(step, 900); } else { delete ui.count; game.event.open = true; save(); sfx.horn(); render(); } })(); },
  'ev-secret'() { stopClock(); const mine = ui = { still: true, secret: true }; render();
    setTimeout(() => { if (ui !== mine || screen !== 'play') return; game.event.open = true; ui.secret = false; startClock(60); save(); sfx.horn(); render(); }, 6000); },
  'ev-win'(el) { const i = +el.dataset.v; game.event.win = game.event.win === i ? null : i; save(); sfx.tap(); render(); },
  'ev-none'() { game.event.win = null; endEvent(); },
  'ev-done'() { endEvent(); },
  'ev-pass'() { G.pass(game); startClock(10); save(); sfx.tap(); render(); },
  'ev-out'() { G.knockOut(game); if (game.event.step === 'done') endEvent(); else { startClock(10); save(); sfx.wrong(); render(); } },
  'ev-tile'(el) { const i = +el.dataset.v, f = game.event.found, at = f.indexOf(i); if (at < 0) { f.push(i); ui.tile = i; f.length === G.coroGoal(game) ? sfx.right() : sfx.tap(); } else f.splice(at, 1); save(); render(); const b = $(`.tiles [data-v="${i}"]`); if (b) b.focus({ preventScroll: true }); },
  'ev-back'() { G.reopenEvent(game); delete ui.time; save(); render(); },
  'ev-close'() { const w = G.eventWinners(game), gains = game.teams.map((t, i) => w.includes(i) ? G.PRIZE : 0), before = game.teams.map(t => t.score); if (!G.closeEvent(game)) return; ui = {}; save(); sfx.go(); render(); reward({ gains, seals: [] }, 0, before); scrollTo(0, 0); },
  mute() { setAudio(...(heard() ? [0, 0] : prefs.last || [1, 1])); render(); },
  audio(el) { inBox(el, () => { setAudio(...AUDIO()[el.dataset.v].slice(1)); render(); sfx.go(); }); },
  full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); },
  settings() { settings(); $('#settings').showModal(); fit(); },
  install() {
    if (installer) { const ask = installer; installer = null; ask.prompt(); ask.userChoice.finally(homeAgain); return; }
    $('#settings').innerHTML = `<h2 id="set-title">${tr(`Installa l'app`, `Install the app`)}</h2><ol class="steps"><li>${tr(`Aprite questa pagina con <b>Safari</b>.`, `Open this page in <b>Safari</b>.`)}</li><li>${tr(`Toccate <b>Condividi</b>, il quadrato con la freccia verso l'alto.`, `Tap <b>Share</b>, the square with the arrow pointing up.`)}</li><li>${tr(`Scegliete <b>Aggiungi alla schermata Home</b> e poi <b>Aggiungi</b>.`, `Choose <b>Add to Home Screen</b>, then <b>Add</b>.`)}</li></ol><p>${tr(`Il gioco avrà la sua icona e, dopo la prima apertura, funzionerà anche senza internet.`, `The game will have its own icon and, after the first launch, will also work without internet.`)}</p><div class="row"><button class="btn" data-act="close">${tr(`Ho capito`, `Got it`)}</button></div>`;
    $('#settings').showModal(); fit();
  },
  close() { delete ui.recall; $('#settings').close(); },
  'reset-seen'() { store.del('seen'); if (game && !demo()) { game.seen = game.used.slice(); save(); } settings(); },
  lang(el) { setLang(el.dataset.v); $('[data-act="lang"]').focus({ preventScroll: true }); },
  pref(el) { inBox(el, () => { if (el.dataset.k === 'lang') return setLang(JSON.parse(el.dataset.v)); prefs[el.dataset.k] = JSON.parse(el.dataset.v); if (el.dataset.k === 'music') { prefs.vol = prefs.music; render(); } savePrefs(); }); }
};
// Una scelta può stare nelle impostazioni o nella preparazione: si ridisegna quella giusta e il cursore resta dov'era
function inBox(el, change) {
  const box = el.closest('dialog') ? '#settings' : '#sheet'; if (box === '#sheet') readNames();
  change();
  if (box === '#settings') { settings(); fit(); document.documentElement.classList.toggle('calm', calm()); } else { render(); $('.page').classList.remove('enter'); }
  const again = $(`${box} [data-act="${el.dataset.act}"]${el.dataset.k ? `[data-k="${el.dataset.k}"]` : ''}[data-v='${el.dataset.v}']`); if (again) again.focus();
}
function eventClock() { const t = eventTime(game.event.type); if (t) startClock(t); else { stopClock(); delete ui.time; } }
function endEvent() { stopClock(); delete ui.time; game.event.step = 'done'; ui.shown = true; save(); const w = G.eventWinners(game).length; w ? sfx.right() : sfx.wrong(); render(); $('#sheet').scrollTo(0, 0); if (w === game.teams.length) confetti(); }
function verdict() { ui.shown = true; ui.mood = game.ok ? 'good' : 'bad'; if (!game.ok) return sfx.wrong(); sfx.right(); ui.hit = G.outcome(game).seals.length > 0; if (G.outcome(game).seals.length) setTimeout(() => { sfx.stamp(); sparkle($('.gain .seal'), 60); }, 480); else setTimeout(() => sparkle($('.gain .tk'), 26), 200); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'), city = e.target.closest('.city.go');
  music();
  if (el && !el.disabled) acts[el.dataset.act](el); else if (city) acts.travel(city);
});
const hover = e => { const el = e.target.closest('.dest button'); $$('.city.hot').forEach(c => c.classList.remove('hot')); if (el) $(`.city[data-city="${el.dataset.city}"]`).classList.add('hot'); };
document.addEventListener('keydown', e => { if ($('#guide').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) acts['guide-go']({ dataset: { v: e.key === 'ArrowRight' ? 1 : -1 } }); });
document.addEventListener('mouseover', hover); document.addEventListener('focusin', hover);
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-form=setup]')) return;
  e.preventDefault(); readNames(); savePrefs();
  if (prefs.count === 1) {
    game = G.create({ mode: prefs.mode, surprises: prefs.surprises, missions: prefs.missions, seen: store.get('seen', []), teams: [{ name: prefs.soloName || tr('Tu', 'You'), emblem: prefs.soloEmblem }] });
    if (prefs.missions) game.phase = 'missions';
    save(); ui = {}; screen = 'play'; sfx.go(); return render();
  }
  game = G.create({ mode: prefs.mode, surprises: prefs.surprises, missions: prefs.missions, lots: true, seen: store.get('seen', []), teams: EMBLEMS.slice(0, prefs.count).map((_, i) => ({ name: prefs.names[i] || teamName(i), emblem: i })) });
  save(); ui = {};
  screen = 'play'; sfx.go(); render();
  if (e.submitter && e.submitter.dataset.v === 'demo') { ui.then = 'play'; acts.guide(); }
});
applyLang(); render();
})();
