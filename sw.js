// 試作：ホーム画面に置けるページの最小限の service worker
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// ホーム画面に追加できる条件をそろえるための素通しの fetch
self.addEventListener('fetch', () => {});

// 推進部のPCから送る試しのお知らせ（本文なしで届くので、ここで文を決める）
self.addEventListener('push', e => {
  let title = '見本台レジデンス', body = '担当の小西から返事が届いています';
  try { if (e.data) { const d = e.data.json(); title = d.title || title; body = d.body || body; } } catch (_) {}
  e.waitUntil(self.registration.showNotification(title, {
    body, tag: 'push', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: './?src=notice' }
  }));
});

// お知らせを押したらページを開く
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
