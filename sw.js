var C = "anep-v1";
var FILES = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); })); });
self.addEventListener("fetch", function (e) {
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
