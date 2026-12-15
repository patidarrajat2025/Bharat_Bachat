self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) { data = { body: event.data?.text() || '' }; }
  const title = data.title || 'Bharat Bachat';
  const options = {
    body: data.body || 'Aapke Bharat Bachat account mein nayi update hai.',
    icon: '/pwa-192.png',
    badge: '/pwa-192.png',
    data: { url: data.url || '/dashboard' },
    tag: data.tag || undefined,
    renotify: false
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/dashboard', self.location.origin).href;
  event.waitUntil((async () => {
    const clientsList = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin)) { await client.focus(); client.navigate(target); return; }
    }
    await clients.openWindow(target);
  })());
});
