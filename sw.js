/* cache das imagens/sons do jogo: depois da 1a abertura, o celular não baixa tudo de novo */
const C = 'uc-assets-2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k.startsWith('uc-assets')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin || !/\/assets\//.test(u.pathname)) return;
  e.respondWith(caches.open(C).then(c => c.match(r).then(h => h || fetch(r).then(n => { if (n && n.ok) c.put(r, n.clone()); return n; })))); });
