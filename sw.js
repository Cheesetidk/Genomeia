// Serves the unpacked game files from the browser's cache.
const CACHE = 'genomeia:' + self.registration.scope;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  url.search = '';
  e.respondWith(caches.open(CACHE).then(c => c.match(url.href)).then(hit => hit || fetch(e.request)));
});
