const CACHE = 'guide-v4';
const FILES = ['/', '/index.html', '/services.html', '/check.html', '/documents.html', '/report.html', '/board.html', '/style.css', '/app.js', '/sahi-fee.js', '/tailwind.config.js', '/api/services', '/api/summary'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
// Network first, saved copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
