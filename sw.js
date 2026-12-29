self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
const API = 'https://plant-studio-orders.g83652283.workers.dev';
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    // الإشعار يصل بلا محتوى؛ نجلب نص آخر تحديث يخص هذا الجهاز
    let n = { title: 'بلانت ستوديو', body: 'لديك تحديث جديد.', url: './index.html' };
    try {
      const sub = await self.registration.pushManager.getSubscription();
      const r = await fetch(API + '/api/push/latest', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify({ endpoint: sub.endpoint }) });
      if (r.ok) n = await r.json();
    } catch (err) {}
    await self.registration.showNotification(n.title, { body: n.body, icon: 'icon-192.png', dir: 'rtl', lang: 'ar', tag: 'ps-update', renotify: true, data: { url: n.url } });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data && e.notification.data.url || './index.html'));
});
