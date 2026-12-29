const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f)), sw = read('sw.js').toString();
const FILES = eval(sw.match(/const FILES = (\[[^\]]+\])/)[1]);

test('senza internet: la copia locale contiene tutti i file usati dalle pagine', () => {
  const used = ['index.html', 'cartelli.html', 'missioni.html'].flatMap(p => [...read(p).toString().matchAll(/(?:src|href)="((?!data:|https?:)[^"?#]+)|url\(((?!data:)[^)]+)\)/g)].map(m => m[1] || m[2]))
    .concat([...read('css/style.css').toString().matchAll(/url\(\.\.\/([^)]+)\)/g)].map(m => m[1]));
  for (const f of used) assert.ok(FILES.includes(f), `${f} manca nell'elenco di sw.js`);
});
test('senza internet: VERSION in sw.js corrisponde ai file pubblicati', () => {
  const h = crypto.createHash('sha256'); FILES.forEach(f => h.update(f).update(read(f)));
  assert.strictEqual(sw.match(/VERSION = '([^']+)'/)[1], h.digest('hex').slice(0, 12), 'file cambiati: aggiornare VERSION in sw.js con il valore atteso');
});
test('manifesto: icone e schermate esistono con le dimensioni dichiarate', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  for (const i of m.icons) { const b = read(i.src); assert.strictEqual(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`, i.sizes); }
  for (const s of m.screenshots) assert.ok(read(s.src).length);
  assert.ok(m.icons.some(i => i.purpose === 'maskable')); assert.strictEqual(m.orientation, 'any');
});
test('separato da «Verso Gerusalemme»: salvataggi e copia locale con nomi propri', () => {
  ['index.html', 'cartelli.html', 'missioni.html', 'js/app.js'].forEach(f => assert.doesNotMatch(read(f).toString(), /versogerusalemme\./, f));
  assert.match(sw, /PREFIX = 'vg-young-'/); assert.match(read('manifest.webmanifest').toString(), /"short_name": "Verso G\. Young"/);
});
