// Keeps a copy of the app on your phone so it opens without signal.
// With signal, it always gets the newest version. If the network takes longer
// than 3 seconds, or there is none, it opens the saved copy.
const CACHE = 'gym-log';
const PAGE = './';
const FILES = [PAGE, 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function openPage(e) {
  const c = await caches.open(CACHE);
  const saved = await c.match(PAGE);
  const newest = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await c.put(PAGE, r.clone());
    return r.ok || !saved ? r : saved;
  });
  if (!saved) return newest;
  e.waitUntil(newest.catch(() => {}));
  const wait = new Promise(done => setTimeout(() => done(saved.clone()), 3000));
  return Promise.race([newest.catch(() => saved.clone()), wait]);
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') return e.respondWith(openPage(e));
  e.respondWith(caches.match(e.request).then(saved => saved || fetch(e.request)));
});
