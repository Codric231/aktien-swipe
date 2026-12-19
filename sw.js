// Offline-Cache für Aktien-Swipe. App-Dateien (HTML, JS, CSS) kommen immer zuerst frisch aus dem Netz,
// deshalb muss VERSION nur erhöht werden, wenn sich die Liste FILES ändert.
const VERSION = "aktien-swipe-v7";
const FONT = "https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap";
const FILES = ["./", "index.html", "app.css", "app.js", "data.js", "data2.js", "extra.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  // cache: "reload" umgeht den Browser-Zwischenspeicher, damit wirklich die neue Fassung gespeichert wird
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))
      .then(() => c.add(new Request(FONT, { mode: "no-cors" })).catch(() => {})))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Schriften: zuerst Cache, sonst Netz
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Seitenaufruf: zuerst Netz (neueste Fassung), nach 4 Sekunden oder offline aus dem Cache
  if (req.mode === "navigate") {
    e.respondWith(caches.open(VERSION).then(c => {
      const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put("index.html", res.clone()); return res; });
      const slow = new Promise(r => setTimeout(r, 4000)).then(() => c.match("index.html"));
      return Promise.race([net.catch(() => c.match("index.html")), slow.then(hit => hit || net)]).then(res => res || net);
    }));
    return;
  }
  // App-Dateien (JS, CSS, Manifest): ebenfalls zuerst Netz, damit HTML, CSS und JS immer zusammenpassen
  if (/\.(js|css|html|webmanifest)$/.test(url.pathname)) {
    e.respondWith(caches.open(VERSION).then(c => {
      const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
      const slow = new Promise(r => setTimeout(r, 4000)).then(() => c.match(req, { ignoreSearch: true }));
      return Promise.race([net.catch(() => c.match(req, { ignoreSearch: true })), slow.then(hit => hit || net)]).then(res => res || net);
    }));
    return;
  }
  // Bilder: sofort aus dem Cache, im Hintergrund aktualisieren
  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
