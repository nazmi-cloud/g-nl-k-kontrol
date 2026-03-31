const CACHE_NAME = 'gunluk-kontrol-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap'
];

// Install: cache assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Activate: clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: serve from cache, fallback to network
self.addEventListener('fetch', e => {
  // Don't intercept Anthropic API calls
  if (e.request.url.includes('anthropic.com')) return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});

// Push notifications
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : { title: 'Günlük Kontrol', body: 'Görevlerinizi kontrol edin!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icons/icon-192x192.png',
      badge: './icons/icon-72x72.png',
      vibrate: [200, 100, 200],
      tag: 'gunluk-kontrol',
      renotify: true,
      data: { url: './' }
    })
  );
});

// Notification click → open app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data?.url || './'));
});

// Scheduled alarm simulation via periodic sync (where supported)
self.addEventListener('periodicsync', e => {
  if (e.tag === 'check-tasks') {
    e.waitUntil(checkAndNotify());
  }
});

async function checkAndNotify() {
  const h = new Date().getHours();
  const m = new Date().getMinutes();
  // Check settings from clients
  const allClients = await clients.matchAll();
  allClients.forEach(client => client.postMessage({ type: 'CHECK_TIME', hour: h, minute: m }));
}
