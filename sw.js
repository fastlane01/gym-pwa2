
const CACHE = "gym-pwa-v1";
const PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./pwa.js", "./assets/icons/icon-128.svg", "./assets/icons/icon-512.svg", "./assets/media/image1.gif", "./assets/media/image10.gif", "./assets/media/image11.gif", "./assets/media/image12.gif", "./assets/media/image13.gif", "./assets/media/image14.gif", "./assets/media/image15.gif", "./assets/media/image16.gif", "./assets/media/image17.gif", "./assets/media/image18.gif", "./assets/media/image19.gif", "./assets/media/image2.gif", "./assets/media/image20.gif", "./assets/media/image21.gif", "./assets/media/image22.gif", "./assets/media/image23.gif", "./assets/media/image24.gif", "./assets/media/image25.png", "./assets/media/image26.gif", "./assets/media/image27.gif", "./assets/media/image28.png", "./assets/media/image3.gif", "./assets/media/image4.gif", "./assets/media/image5.gif", "./assets/media/image6.gif", "./assets/media/image7.gif", "./assets/media/image8.gif", "./assets/media/image9.gif"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE ? caches.delete(k) : null)))
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then(resp => resp || fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }))
    );
  }
});
