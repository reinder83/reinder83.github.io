// Makes the app work without internet. Online it always gets the latest version first.
const CACHE = 'dominion';
// Every file of the app. test/files.test.js checks that none is missing.
const FILES = [
  './',
  'css/header.css',
  'css/style.css',
  'images/castle.webp',
  'images/favicon.svg',
  'images/icon-192.png',
  'images/icon.png',
  'images/wood.svg',
  'index.html',
  'js/cards.js',
  'js/choices.js',
  'js/data/cards/adventures.js',
  'js/data/cards/alchemy.js',
  'js/data/cards/allies.js',
  'js/data/cards/base-game.js',
  'js/data/cards/cornucopia.js',
  'js/data/cards/dark-ages.js',
  'js/data/cards/empires.js',
  'js/data/cards/en/adventures.js',
  'js/data/cards/en/alchemy.js',
  'js/data/cards/en/allies.js',
  'js/data/cards/en/base-game.js',
  'js/data/cards/en/cornucopia.js',
  'js/data/cards/en/dark-ages.js',
  'js/data/cards/en/empires.js',
  'js/data/cards/en/guilds.js',
  'js/data/cards/en/hinterlands.js',
  'js/data/cards/en/intrigue.js',
  'js/data/cards/en/menagerie.js',
  'js/data/cards/en/nocturne.js',
  'js/data/cards/en/plunder.js',
  'js/data/cards/en/promo.js',
  'js/data/cards/en/prosperity.js',
  'js/data/cards/en/renaissance.js',
  'js/data/cards/en/rising-sun.js',
  'js/data/cards/en/seaside.js',
  'js/data/cards/guilds.js',
  'js/data/cards/hinterlands.js',
  'js/data/cards/intrigue.js',
  'js/data/cards/menagerie.js',
  'js/data/cards/nocturne.js',
  'js/data/cards/plunder.js',
  'js/data/cards/promo.js',
  'js/data/cards/prosperity.js',
  'js/data/cards/renaissance.js',
  'js/data/cards/rising-sun.js',
  'js/data/cards/seaside.js',
  'js/data/combos.js',
  'js/data/icons.js',
  'js/data/recommended.js',
  'js/data/set-info.js',
  'js/data/texts.js',
  'js/html.js',
  'js/install.js',
  'js/language.js',
  'js/main.js',
  'js/my-sets.js',
  'js/picker.js',
  'js/setup.js',
  'js/share.js',
  'js/state.js',
  'js/vendor/qrcode.js',
  'js/views/all-cards.js',
  'js/views/choose.js',
  'js/views/game.js',
  'js/views/my-sets.js',
  'manifest.json',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

async function fetchAndKeep(request) {
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok) {
      const cache = await caches.open(CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const saved = await caches.match(request, { ignoreSearch: true });
    if (saved) return saved;
    throw error;
  }
}
self.addEventListener('fetch', (event) => {
  const { method, url } = event.request;
  if (method === 'GET' && url.startsWith(self.registration.scope))
    event.respondWith(fetchAndKeep(event.request));
});
