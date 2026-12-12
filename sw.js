// Network first, so updates show when online; cached copy when offline.
const CACHE = 'band-bible-v7';
const FILES = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.json', 'logo.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || ![location.origin, 'https://cdn.jsdelivr.net'].includes(new URL(e.request.url).origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
