// Copia locale del gioco: dopo la prima apertura funziona anche senza internet.
// VERSION è l'impronta dei file elencati: se ne cambia uno, il test «senza internet» dice quale valore scrivere qui.
// La versione nuova si scarica in sottofondo e si vede alla successiva apertura, mai a metà partita.
const VERSION = '675976e362f5';
const FILES = ['index.html', 'cartelli.html', 'missioni.html', 'manifest.webmanifest', 'css/style.css', 'js/questions.js', 'js/questions.en.js', 'js/game.js', 'js/music.js', 'js/journeys.js', 'js/scene.js', 'js/app.js',
  'fonts/fell.woff2', 'fonts/young.woff2', 'fonts/alegreya-400.woff2', 'fonts/alegreya-700.woff2', 'img/mappa.webp', 'img/icona-180.png', 'img/icona-192.png', 'img/icona-512.png'];
const PREFIX = 'vg-young-', CACHE = PREFIX + VERSION;

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), scope = self.registration.scope;
  if (e.request.method !== 'GET' || !url.href.startsWith(scope)) return;
  const file = url.pathname.slice(new URL(scope).pathname.length) || 'index.html';
  if (!FILES.includes(file)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(file)).then(hit => hit || fetch(e.request)));
});
