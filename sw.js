// Mossbrook Keep offline support.
// The version below changes with every release so every device throws away its old copy.
const CACHE = 'mossbrook-v4';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './assets/towers/archer_A.webp',
  './assets/towers/archer_AA.webp',
  './assets/towers/archer_AB.webp',
  './assets/towers/archer_B.webp',
  './assets/towers/archer_BA.webp',
  './assets/towers/archer_BB.webp',
  './assets/towers/archer_base.webp',
  './assets/towers/ballista_A.webp',
  './assets/towers/ballista_AA.webp',
  './assets/towers/ballista_AB.webp',
  './assets/towers/ballista_B.webp',
  './assets/towers/ballista_BA.webp',
  './assets/towers/ballista_BB.webp',
  './assets/towers/ballista_base.webp',
  './assets/towers/cannon_A.webp',
  './assets/towers/cannon_AA.webp',
  './assets/towers/cannon_AB.webp',
  './assets/towers/cannon_B.webp',
  './assets/towers/cannon_BA.webp',
  './assets/towers/cannon_BB.webp',
  './assets/towers/cannon_base.webp',
  './assets/towers/mage_A.webp',
  './assets/towers/mage_AA.webp',
  './assets/towers/mage_AB.webp',
  './assets/towers/mage_B.webp',
  './assets/towers/mage_BA.webp',
  './assets/towers/mage_BB.webp',
  './assets/towers/mage_base.webp',
  './assets/towers/workshop_A.webp',
  './assets/towers/workshop_AA.webp',
  './assets/towers/workshop_AB.webp',
  './assets/towers/workshop_B.webp',
  './assets/towers/workshop_BA.webp',
  './assets/towers/workshop_BB.webp',
  './assets/towers/workshop_base.webp',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // The game page: try the internet first so updates arrive, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Everything else: use the saved copy, fetch and save it if missing.
  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok && new URL(req.url).origin === self.location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
