// Réseau d'abord, copie locale si on est hors ligne. Les données Supabase ne sont jamais mises en cache ici.
const CACHE = 'betterself-v1';
const SHELL = ['/', '/app.js', '/store.js', '/config.js', '/supabase.js', '/manifest.webmanifest', '/icon-192.png',
  '/fonts/chakra-400.woff2', '/fonts/chakra-500.woff2', '/fonts/chakra-700.woff2', '/fonts/vt323-400.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const path = e.request.mode === 'navigate' ? '/' : u.pathname;
  if (!SHELL.includes(path)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && !r.redirected) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(path, copy))); }
    return r;
  }).catch(async () => (await caches.match(path)) || Response.error()));
});
