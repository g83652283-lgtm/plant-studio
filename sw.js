self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  e.waitUntil(self.registration.showNotification('بلانت ستوديو', {
    body: 'وصلك طلب جديد. افتح لوحة الإدارة للتفاصيل.',
    icon: 'icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: 'ps-order',
    renotify: true,
    data: { url: './index.html#admin' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data && e.notification.data.url || './index.html'));
});
