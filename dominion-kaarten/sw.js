// The app has moved to /dominion/. This removes the offline copy that the old address left behind.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) =>
  event.waitUntil(caches.delete('dominion-kaarten').then(() => self.registration.unregister())),
);
