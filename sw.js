// Service worker do Banco de Questões.
// - Página (index.html): rede primeiro, cache como reserva → atualizações chegam sozinhas e funciona offline.
// - Bibliotecas e fontes de CDN: usa o cache e atualiza em segundo plano.
// - Dados (Firestore) NÃO passam por aqui: o próprio Firebase guarda o banco no aparelho.
// Para forçar todos a atualizarem, mude o número de VERSAO.
const VERSAO = 'v69';
const CACHE = 'bq-' + VERSAO;
const BASICOS = ['./', 'index.html', 'tailwind.css', 'manifest.webmanifest', 'favicon.svg', 'favicon.ico', 'logo-medos.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', ...['montserrat', 'poppins', 'crimson-pro'].flatMap(f => [400, 500, 600, 700].map(p => `fonts/${f}-latin-${p}-normal.woff2`)), ...['averia-serif-libre', 'averia-sans-libre', 'averia-libre'].flatMap(f => [300, 400, 700].map(p => `fonts/${f}-latin-${p}-normal.woff2`)), ...[400, 700, 900].map(p => `fonts/sofia-sans-condensed-latin-${p}-normal.woff2`)];
const CDNS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASICOS.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bq-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(req, c)); } return r; })
        .catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') || caches.match('./') : Response.error())))
    );
  } else if (CDNS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => {
      const rede = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(req, c)); } return r; }).catch(() => hit);
      return hit || rede;
    }));
  }
});
