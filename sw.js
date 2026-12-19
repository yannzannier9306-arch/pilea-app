/* Service worker de Pilea : garde les fichiers sur le téléphone pour que l'application s'ouvre sans réseau.
   Pour publier une nouvelle version, changez le numéro ci-dessous : les anciens fichiers gardés sont alors effacés. */
const VERSION = 'pilea-v1';
const FICHIERS = [
  './', 'index.html', 'manifest.webmanifest', 'appareil.jpg',
  'fonts/fonts.css', 'fonts/jost-latin-500-normal.woff2', 'fonts/jost-latin-600-normal.woff2', 'fonts/jost-latin-700-normal.woff2',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(noms => Promise.all(noms.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    /* La page : d'abord le réseau (pour recevoir les mises à jour), sinon la copie gardée */
    e.respondWith(
      fetch(r).then(rep => { const copie = rep.clone(); caches.open(VERSION).then(c => c.put('index.html', copie)); return rep; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  /* Le reste : la copie gardée, sinon le réseau (dont on garde une copie) */
  e.respondWith(
    caches.match(r).then(copie => copie || fetch(r).then(rep => {
      if (rep.ok) { const c2 = rep.clone(); caches.open(VERSION).then(c => c.put(r, c2)); }
      return rep;
    }))
  );
});
