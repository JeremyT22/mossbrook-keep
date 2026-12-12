// Mossbrook Keep offline support.
// The version below changes with every release so every device throws away its old copy.
const CACHE = 'mossbrook-v9';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192-v2.png',
  './icons/icon-512-v2.png',
  './icons/icon-maskable-512-v2.png',
  './icons/apple-touch-icon-v2.png',
  './icons/favicon-32-v2.png',
  './assets/creeps/bat_body.webp',
  './assets/creeps/bat_body_blink.webp',
  './assets/creeps/bat_body_hurt.webp',
  './assets/creeps/bat_wing.webp',
  './assets/creeps/beetle_body.webp',
  './assets/creeps/beetle_body_blink.webp',
  './assets/creeps/beetle_body_hurt.webp',
  './assets/creeps/beetle_leg.webp',
  './assets/creeps/bigslime.webp',
  './assets/creeps/bigslime_blink.webp',
  './assets/creeps/bigslime_hurt.webp',
  './assets/creeps/bird_body.webp',
  './assets/creeps/bird_body_blink.webp',
  './assets/creeps/bird_body_hurt.webp',
  './assets/creeps/bird_wing.webp',
  './assets/creeps/boar_body.webp',
  './assets/creeps/boar_body_blink.webp',
  './assets/creeps/boar_body_hurt.webp',
  './assets/creeps/boar_leg.webp',
  './assets/creeps/boss_arm.webp',
  './assets/creeps/boss_leg.webp',
  './assets/creeps/boss_torso.webp',
  './assets/creeps/boss_torso_blink.webp',
  './assets/creeps/boss_torso_hurt.webp',
  './assets/creeps/brute_arm.webp',
  './assets/creeps/brute_leg.webp',
  './assets/creeps/brute_torso.webp',
  './assets/creeps/brute_torso_blink.webp',
  './assets/creeps/brute_torso_hurt.webp',
  './assets/creeps/crab_body.webp',
  './assets/creeps/crab_body_blink.webp',
  './assets/creeps/crab_body_hurt.webp',
  './assets/creeps/crab_leg.webp',
  './assets/creeps/dragon_body.webp',
  './assets/creeps/dragon_body_blink.webp',
  './assets/creeps/dragon_body_hurt.webp',
  './assets/creeps/dragon_wing.webp',
  './assets/creeps/ghost.webp',
  './assets/creeps/ghost_blink.webp',
  './assets/creeps/ghost_hurt.webp',
  './assets/creeps/mender.webp',
  './assets/creeps/mender_blink.webp',
  './assets/creeps/mender_hurt.webp',
  './assets/creeps/mole_arm.webp',
  './assets/creeps/mole_leg.webp',
  './assets/creeps/mole_torso.webp',
  './assets/creeps/mole_torso_blink.webp',
  './assets/creeps/mole_torso_hurt.webp',
  './assets/creeps/mummy_arm.webp',
  './assets/creeps/mummy_leg.webp',
  './assets/creeps/mummy_torso.webp',
  './assets/creeps/mummy_torso_blink.webp',
  './assets/creeps/mummy_torso_hurt.webp',
  './assets/creeps/shell_body.webp',
  './assets/creeps/shell_body_blink.webp',
  './assets/creeps/shell_body_hurt.webp',
  './assets/creeps/shell_leg.webp',
  './assets/creeps/shroom_arm.webp',
  './assets/creeps/shroom_leg.webp',
  './assets/creeps/shroom_torso.webp',
  './assets/creeps/shroom_torso_blink.webp',
  './assets/creeps/shroom_torso_hurt.webp',
  './assets/creeps/slime.webp',
  './assets/creeps/slime_blink.webp',
  './assets/creeps/slime_hurt.webp',
  './assets/creeps/sorcerer.webp',
  './assets/creeps/sorcerer_blink.webp',
  './assets/creeps/sorcerer_hurt.webp',
  './assets/creeps/wisp.webp',
  './assets/creeps/wisp_blink.webp',
  './assets/creeps/wisp_hurt.webp',
  './assets/creeps/wyrm_body.webp',
  './assets/creeps/wyrm_body_blink.webp',
  './assets/creeps/wyrm_body_hurt.webp',
  './assets/creeps/wyrm_wing.webp',
  './assets/map_ch1.webp',
  './assets/map_ch2.webp',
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
