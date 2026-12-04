// Keeps the app working with no signal: the app's own files are saved on the device
// and refreshed in the background whenever there is a connection.
const CACHE = "invoice-maker-v1";
const SHELL = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if(req.method !== "GET") return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if(!own && !fonts) return; // Google sign-in and Drive always go to the network
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, {ignoreSearch: own});
    const fresh = fetch(req).then(res => { if(res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => null);
    if(cached){ e.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || (req.mode === "navigate" ? cache.match("./index.html") : new Response("", {status: 504}));
  }));
});
