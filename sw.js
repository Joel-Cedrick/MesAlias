/* Cache hors ligne de la page d'alias.
   - Pages HTML : réseau d'abord (pour toujours montrer les alias à jour),
     cache si le réseau est lent (> 2,5 s) ou absent.
   - Polices, icônes, librairie QR : cache d'abord, ils ne changent pas. */
const CACHE = "mesalias-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function networkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const fromCache = () => caches.match(req).then(r => r || caches.match("./"));
    const timer = setTimeout(() => fromCache().then(r => { if (r && !settled) { settled = true; resolve(r); } }), 2500);
    fetch(req).then(res => {
      clearTimeout(timer);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      if (!settled) { settled = true; resolve(res); }
    }).catch(() => {
      clearTimeout(timer);
      fromCache().then(r => { if (!settled) { settled = true; resolve(r || Response.error()); } });
    });
  });
}

function cacheFirst(req) {
  return caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "api.github.com") return;              // l'admin parle toujours au réseau
  if (url.pathname.endsWith("/admin.html")) return;            // l'admin n'est jamais mise en cache
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) { e.respondWith(networkFirst(req)); return; }
  if (url.origin === location.origin && url.pathname.endsWith("photo.jpg")) { e.respondWith(networkFirst(req)); return; }
  if (url.origin === location.origin ||
      url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com" ||
      url.hostname === "cdnjs.cloudflare.com") { e.respondWith(cacheFirst(req)); }
});
