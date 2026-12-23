// Neuro and circulation checks: offline service worker (PCR App Standards section 2)
// Bump the version on EVERY change to index.html, e.g. neuro-checks-v10 -> neuro-checks-v2
const CACHE = "neuro-checks-v10";
const CORE = ["./", "./index.html", "./JotFormCustomWidget.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first: online always loads and saves the latest copy; offline uses the saved copy.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && (res.ok || res.type === "opaque")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(r =>
        r || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});
