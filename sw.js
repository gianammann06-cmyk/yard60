/* Wird beim Build ergänzt. Alles kommt aus dem Cache, darum startet die App auch ohne Netz. */
const CACHE = 'yard60-7a97d2ee4868'
const FILES = ["assets/index-BBQMuWoV.css","assets/index-CWt1VPDT.js","assets/sofia-sans-cyrillic-wght-normal-waSyF_sL.woff2","assets/sofia-sans-extra-condensed-cyrillic-wght-normal-C09MSO0C.woff2","assets/sofia-sans-extra-condensed-greek-wght-normal-B_KiYu2b.woff2","assets/sofia-sans-extra-condensed-latin-ext-wght-normal-Cy_Zibko.woff2","assets/sofia-sans-extra-condensed-latin-wght-normal-CF4o1LBE.woff2","assets/sofia-sans-greek-wght-normal-BVXOQ11m.woff2","assets/sofia-sans-latin-ext-wght-normal-WAXdtJoO.woff2","assets/sofia-sans-latin-wght-normal-B9fg0t1U.woff2","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"]
const url = (f) => new URL(f === 'index.html' ? './' : f, self.registration.scope).href

self.addEventListener('install', (e) => {
  // Alles oder nichts: Fehlt eine Datei, bleibt die alte Version aktiv. Kein skipWaiting, damit kein Update ein Rennen unterbricht.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(url(f), { cache: 'reload' })))))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('yard60-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('message', (e) => { if (e.data === 'activate') self.skipWaiting() })
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  const key = r.mode === 'navigate' ? url('index.html') : r.url.split('?')[0]
  e.respondWith(caches.open(CACHE).then((c) => c.match(key)).then((hit) => hit || fetch(r)))
})
