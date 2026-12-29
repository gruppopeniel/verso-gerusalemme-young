// Musica di sottofondo originale, nello spirito dei canti di festa ebraici come «L'shanah haba'ah birushalayim» (l'anno prossimo a Gerusalemme).
// La melodia è scritta per questo gioco: re minore armonico, passo di danza (hora) e frasi con il ritmo di quelle parole, così si possono cantare.
// Non usa registrazioni: cetra, clarinetto, basso e tamburello sono calcolati nota per nota.
(function (root, factory) { if (typeof module !== 'undefined') module.exports = factory(); else { root.Music = factory(); root.Music.source = factory.toString(); } })(typeof window !== 'undefined' ? window : globalThis, function () {
  const NOTE = { C: 0, 'C#': 1, D: 2, E: 4, F: 5, 'F#': 6, G: 7, A: 9, Bb: 10, B: 11 };
  const hz = n => { const m = n.match(/^([A-G][b#]?)(\d)$/); return 440 * 2 ** ((NOTE[m[1]] + 12 * (m[2] - 4) - 9) / 12); };
  // nota:durata in ottavi; ogni riga dura quattro battute
  const A = `D4:1 F4:1 A4:2 A4:1 Bb4:1 A4:2 G4:1 A4:1 Bb4:1 A4:3 F4:2 E4:1 G4:1 Bb4:2 Bb4:1 A4:1 G4:2 A4:1 G4:1 E4:1 F4:3 D4:2
D5:1 D5:1 D5:2 C5:1 Bb4:1 A4:2 Bb4:1 A4:1 G4:1 Bb4:3 A4:2 A4:1 Bb4:1 G4:2 E4:1 F4:1 G4:2 F4:1 E4:1 C#4:1 D4:3 D4:2`;
  const B = `D5:3 C5:1 D5:4 F5:2 E5:1 D5:1 C5:4 C5:3 Bb4:1 C5:4 D5:2 C5:1 Bb4:1 A4:4
Bb4:3 A4:1 Bb4:2 D5:2 C5:2 Bb4:1 A4:1 G4:4 A4:1 Bb4:1 A4:1 G4:1 F4:1 E4:1 C#4:2 D4:6 -:2`;
  const CHORD = { Dm: ['D3', 'A2', 'F3', 'A3'], Gm: ['G2', 'D3', 'G3', 'Bb3'], A: ['A2', 'E3', 'G3', 'C#4'], F: ['F2', 'C3', 'F3', 'A3'], Bb: ['Bb2', 'F3', 'F3', 'Bb3'], C: ['C3', 'G2', 'E3', 'Bb3'] };
  // un accordo ogni mezza battuta
  const HA = 'Dm Dm Gm Dm Gm Gm A Dm Bb Dm Gm Dm Gm A A Dm'.split(' '), HB = 'Bb Bb Dm F F F Bb F Gm Gm C C A A Dm Dm'.split(' ');
  // Forma: melodia sola, con clarinetto, seconda parte, ripresa; due volte
  const FORM = [[A, HA, 'cetra'], [A, HA, 'insieme'], [B, HB, 'clarinetto'], [A, HA, 'insieme'], [B, HB, 'insieme'], [A, HA, 'clarinetto']];
  // Arrivo a Gerusalemme: re maggiore, squilli di shofar e danza a pieno organico
  const S = `D4:2 A4:2 D5:4 D4:2 A4:2 F#5:4 D5:1 D5:1 E5:2 F#5:4 E5:1 D5:1 E5:2 D5:4
D4:2 A4:2 D5:4 A4:2 D5:2 F#5:4 G5:2 F#5:1 E5:1 F#5:2 D5:2 E5:4 A4:4`;
  const J = `D5:1 D5:1 F#5:2 E5:1 D5:1 E5:2 F#5:1 E5:1 D5:1 E5:3 A4:2 B4:1 B4:1 D5:2 C#5:1 B4:1 A4:2 B4:1 C#5:1 D5:1 E5:3 E5:2
F#5:1 F#5:1 F#5:2 E5:1 D5:1 E5:2 G5:1 F#5:1 E5:1 F#5:3 D5:2 E5:1 D5:1 B4:2 C#5:1 D5:1 E5:2 D5:1 D5:1 A4:1 D5:3 D5:2`;
  Object.assign(CHORD, { DM: ['D3', 'A2', 'F#3', 'A3'], G: ['G2', 'D3', 'G3', 'B3'], AM: ['A2', 'E3', 'A3', 'C#4'], Bm: ['B2', 'F#3', 'F#3', 'B3'] });
  const HS = 'DM DM DM DM DM Bm AM DM DM DM DM Bm G Bm AM AM'.split(' '), HJ = 'DM AM Bm AM G DM G AM DM AM G DM G AM DM DM'.split(' ');
  const PIECES = { viaggio: FORM, arrivo: [[S, HS, 'shofar'], [J, HJ, 'insieme'], [J, HJ, 'insieme']] };
  const BPM = 116, EIGHTH = 30 / BPM, LENGTH = FORM.length * 64 * EIGHTH;

  function render(rate = 24000, piece = 'viaggio') {
    const form = PIECES[piece], N = Math.round(form.length * 64 * EIGHTH * rate), out = new Float32Array(N);
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 1073741823.5 - 1;
    const add = (i, v) => { out[i % N] += v; }; // le code finali rientrano all'inizio: il giro non ha stacchi
    function pluck(t, f, vol, len) { // corda pizzicata
      // la lunghezza tiene conto del ritardo del filtro, altrimenti la corda cala
      const p = rate / f - .3 / .7, n = Math.ceil(p), frac = n - p, line = new Float32Array(n), at = Math.round(t * rate), L = Math.round(len * rate); let last = 0;
      for (let i = 0; i < n; i++) { last = last * .55 + rnd() * .45; line[i] = last; }
      let k = 0, low = 0;
      for (let i = 0; i < L; i++) {
        const a = line[k], b = line[(k + 1) % n], v = a * (1 - frac) + b * frac;
        low = low * .3 + v * .7; line[k] = low * .995; k = (k + 1) % n;
        add(at + i, v * vol * Math.min(1, i / 40) * Math.min(1, (L - i) / 1500));
      }
    }
    function reed(t, f, vol, len) {
      const at = Math.round(t * rate), L = Math.round((len + .08) * rate); let ph = 0, air = 0;
      for (let i = 0; i < L; i++) {
        const s = i / rate, vib = 1 + .006 * Math.min(1, s * 3) * Math.sin(2 * Math.PI * 5.2 * s), env = Math.min(1, s / .06) * Math.min(1, (L - i) / (.09 * rate));
        ph += 2 * Math.PI * f * vib / rate; air = air * .8 + rnd() * .2;
        add(at + i, (Math.sin(ph) + .06 * Math.sin(2 * ph) + .3 * Math.sin(3 * ph) + .1 * Math.sin(5 * ph) + air * .04) * vol * env);
      }
    }
    function drum(t, deep, vol) {
      const at = Math.round(t * rate), L = Math.round((deep ? .3 : .09) * rate); let ph = 0, n = 0;
      for (let i = 0; i < L; i++) { const s = i / rate; ph += 2 * Math.PI * (deep ? 72 + 50 * Math.exp(-s * 40) : 330) / rate; n = n * .4 + rnd() * .6;
        add(at + i, (Math.sin(ph) * (deep ? 1 : .35) + n * (deep ? .05 : .55)) * vol * Math.exp(-s * (deep ? 14 : 45)) * Math.min(1, i / 20)); }
    }
    form.forEach(([melody, harmony, who], part) => {
      const start = part * 64 * EIGHTH, feast = piece === 'arrivo'; let t = start;
      melody.split(/\s+/).forEach(x => { const [n, d] = x.split(':'), len = d * EIGHTH;
        if (n !== '-') {
          if (who !== 'clarinetto') pluck(t, hz(n), .5, Math.max(len, .5) + .5);
          if (who !== 'cetra') reed(t, hz(n), who === 'clarinetto' ? .19 : who === 'shofar' ? .22 : .09, len * .9);
          if (feast) { reed(t, hz(n) / 2, .1, len * .9); pluck(t, hz(n) * 2, .12, .5); }
        }
        t += len; });
      harmony.forEach((c, half) => { const b = start + half * 4 * EIGHTH, [root, fifth, y, z] = CHORD[c].map(hz);
        // basso sul battere, accordi in levare
        pluck(b, root, .5, .9); pluck(b + 2 * EIGHTH, fifth, .32, .8);
        [1, 3].forEach(k => [y, z].forEach((f, i) => pluck(b + k * EIGHTH + i * .012, f, .15, .35)));
        if (part || feast) { drum(b, true, .3); drum(b + 2 * EIGHTH, true, .16); drum(b + EIGHTH, false, .07); drum(b + 3 * EIGHTH, false, .12); if (half % 2) drum(b + 3.5 * EIGHTH, false, .06); } });
    });
    // Riverbero leggero, circolare come il brano
    const wet = new Float32Array(N);
    [[.0297, .62], [.0371, .58], [.0437, .54]].forEach(([d, g]) => { const D = Math.round(d * rate), line = new Float32Array(D); let k = 0, lp = 0;
      for (let i = -Math.round(rate * 1.5); i < N; i++) { const y = line[k]; lp = lp * .4 + y * .6; line[k] = out[(i + N) % N] + lp * g; k = (k + 1) % D; if (i >= 0) wet[i] += y; } });
    let peak = 0; for (let i = 0; i < N; i++) { out[i] = out[i] + wet[i] * .13; peak = Math.max(peak, Math.abs(out[i])); }
    for (let i = 0; i < N; i++) out[i] = Math.tanh(out[i] / peak * 2) * .9;
    return out;
  }
  return { source: null, render, LENGTH, BPM, FORM, PIECES };
});
