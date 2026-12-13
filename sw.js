// LifeGen PM service worker: shows push notifications and opens the right screen when tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    let title = d.title || 'LifeGen PM', body = d.body || '', lines = [];
    if (d.kind === 'mention') {
      // Mentions stack: keep earlier ones from this service and show them all, newest first
      const old = await self.registration.getNotifications({ tag: d.tag });
      old.forEach(n => { lines = lines.concat((n.data && n.data.lines) || []); n.close(); });
      lines = [`${d.from}: ${d.body}`, ...lines].slice(0, 20);
      if (lines.length > 1) { title = `${lines.length} mentions in ${d.ev}`; body = lines.join('\n'); }
    }
    await self.registration.showNotification(title, {
      body, tag: d.tag, renotify: !!d.tag,
      icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './', lines }
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); w.postMessage({ type: 'open', url }); return; }
    }
    await self.clients.openWindow(url);
  })());
});

// The app asks to clear a service's notifications once its chat is opened
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'clear') return;
  e.waitUntil(self.registration.getNotifications().then(ns => ns.forEach(n => { if (n.tag && n.tag.endsWith(e.data.eventId)) n.close(); })));
});
