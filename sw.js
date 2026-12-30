// Có mạng: lấy bản mới nhất. Mất mạng: dùng bản đã lưu.
const KHO = 'gia-toc-v8';
const TEP = ['./', 'js/data.js', 'js/core.js', 'js/combat.js', 'js/defense.js', 'js/special.js', 'js/states.js', 'js/audio.js', 'js/arenas.js', 'js/anim.js', 'js/movement.js', 'js/ai.js', 'js/progress.js', 'js/modes.js', 'js/match.js', 'js/render.js', 'js/fx.js', 'js/dang.js', 'js/hoanthien.js', 'js/input.js', 'js/menu.js', 'js/vendor/qrcode.js', 'js/net/config.js', 'js/net/adapter.js', 'js/net/sync.js', 'js/net/center.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ds => Promise.all(ds.filter(k => k !== KHO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const kho = await caches.open(KHO);
    try {
      const moi = await fetch(req);
      if (moi.ok && !moi.redirected) kho.put(req, moi.clone());
      return moi;
    } catch (loi) {
      const cu = await kho.match(req, { ignoreSearch: true });
      if (cu) return cu;
      if (req.mode === 'navigate') return kho.match('./');
      throw loi;
    }
  })());
});
