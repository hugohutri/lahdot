// Minimaalinen service worker, jotta sivun voi asentaa sovellukseksi.
// Ei välimuistia: lähtötiedot haetaan aina verkosta.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
