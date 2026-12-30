// build.mjs fills in these two lines. A changed file changes the version, which is how phones notice an update.
const VERSION = '__VERSION__';
const ASSETS = [/*__ASSETS__*/];

// Other apps share this origin (ribsies.github.io) and its caches, so this prefix must stay unique to this app.
const PREFIX = 'wingspan-scorecard-offline-';
const CACHE = PREFIX + VERSION;

// Save every file, checked against its hash, so a half-published site can never be saved as a mixed version.
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS.map(([url, integrity]) => new Request(url, { integrity, cache: 'no-cache' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request.mode === 'navigate' ? 'index.html' : request, { ignoreSearch: true });
    return saved || fetch(request);
  })());
});
