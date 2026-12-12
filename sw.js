/* Offline support: serve the app shell from cache, refresh it in the background.
   Bump VERSION whenever you deploy changed files. Supabase requests are never cached. */
const VERSION = "airisk-2026-12-12c";
const SHELL = [
  "./", "index.html", "css/app.css", "js/config.js", "js/vendor/supabase.js", "js/core.js", "content/artifacts.js", "content/m01.js", "content/m02.js", "content/m03.js", "content/m04.js", "content/m05.js", "content/m06.js", "content/m07.js", "content/m08.js", "content/m09.js", "content/m10.js", "content/m11a.js", "content/m11b.js", "content/m12.js", "content/m13.js", "content/m14a.js", "content/m14b.js", "content/readiness.js", "js/store.js", "js/engine.js", "js/exports.js", "js/app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "advisor.html", "advisor.webmanifest", "css/advisor.css", "js/ai-provider.js", "js/advisor.js", "simulator.html", "simulator.webmanifest", "css/simulator.css", "content/sim/s01.js", "content/sim/s02.js", "content/sim/s03.js", "content/sim/s04.js", "content/sim/s05.js", "content/sim/s06.js", "content/sim/s07.js", "content/sim/s08.js", "content/sim/s09.js", "content/sim/s10.js", "content/sim/s11.js", "content/sim/s12.js", "content/sim/s13.js", "content/sim/s14.js", "content/sim/s15.js", "content/sim/s16.js", "content/sim/s17.js", "content/sim/s18.js", "content/sim/s19.js", "content/sim/s20.js", "content/sim/s21.js", "content/sim/s22.js", "content/sim/s23.js", "content/sim/s24.js", "content/sim/s25.js", "content/sim/s26.js", "content/sim/s27.js", "content/sim/s28.js", "content/sim/s29.js", "content/sim/s30.js", "content/sim/s31.js", "content/sim/s32.js", "content/sim/s33.js", "content/sim/s34.js", "content/sim/s35.js", "content/sim/s36.js", "content/sim/s37.js", "content/sim/s38.js", "content/sim/s39.js", "content/sim/s40.js", "content/sim/s41.js", "content/sim/s42.js", "content/sim/s43.js", "js/simulator.js"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(cache =>
    cache.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })
  ));
});
