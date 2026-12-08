// PikoPlay offline (docs/frame.md#offline). On the first visit the service worker keeps every file of the site
// (offline-files.json, written by tools/offline-files.mjs). With internet each file comes fresh from the server
// and the kept copy is renewed; without internet, or when the network is slow, the kept copy is used.
const PREFIX = 'pikoplay-';
const CACHE = `${PREFIX}1`;
const PATIENCE = 3000; // how long the game waits for the network before it uses the kept copy

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const files = await (await fetch('offline-files.json', { cache: 'no-cache' })).json();
    const cache = await caches.open(CACHE);
    await cache.addAll(files.map((f) => new Request(f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

async function respond(request) {
  const cache = await caches.open(CACHE);
  // A page is kept once, whatever its address switches (?fast, ?mute) or hash.
  const url = new URL(request.url);
  const key = request.mode === 'navigate' ? url.origin + url.pathname : request;
  const net = fetch(request.url, { cache: 'no-cache' }).then((r) => {
    if (r.ok) cache.put(key, r.clone());
    return r;
  });
  const kept = await cache.match(key);
  if (!kept) return net;
  net.catch(() => {}); // runs on and renews the copy if it still can
  const late = new Promise((_, no) => setTimeout(no, PATIENCE));
  return Promise.race([net, late]).then((r) => (r.ok ? r : kept), () => kept);
}

self.addEventListener('fetch', (ev) => {
  const { request } = ev;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  ev.respondWith(respond(request));
});
