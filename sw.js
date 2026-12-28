// Cambiar la versión cuando se modifique la lista de archivos esenciales.
const prefix = 'ritmolab:' + self.registration.scope + ':';
const version = prefix + '1';
const url = path => new URL(path, self.registration.scope).href;
const home = url('index.html');
const files = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','maskable.png','apple-touch-icon.png'].map(url);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(files.map(path => new Request(path, {cache:'reload'})))
  ));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
async function load(request, key) {
  const cache = await caches.open(version);
  try {
    const response = await fetch(request, {cache:'no-cache'});
    if (response.ok && !response.redirected) {
      await cache.put(key,response.clone()).catch(()=>{});
      return response;
    }
    return (await cache.match(key)) || response;
  } catch (error) {
    const saved = await cache.match(key);
    if (saved) return saved;
    throw error;
  }
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const path = new URL(event.request.url);
  path.search = '';
  const key = path.href === url('./') ? home : path.href;
  if (files.includes(key)) event.respondWith(load(event.request,key));
});
