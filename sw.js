const NOM = "um-app-v1";
const FICHIERS = ["./", "./index.html", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(NOM).then(function (c) { return c.addAll(FICHIERS); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (noms) {
    return Promise.all(noms.filter(function (n) { return n !== NOM; }).map(function (n) { return caches.delete(n); }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      const copie = r.clone();
      caches.open(NOM).then(function (c) { c.put(e.request, copie); });
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});

self.addEventListener("push",e=>e.waitUntil(fetch("https://um-assistant.blaisekanda399.workers.dev/",{cache:"no-store"}).then(x=>x.json()).catch(()=>null).then(l=>{const c=l&&l[0];return self.registration.showNotification(c?c.n:"Nouveau communiqué",{body:c?c.t:"Ouvrez l’application UM",tag:"um",renotify:true})})));self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
