async function pack() {
  const cache = await caches.open(CACHE)
  for (const file of FILES) {
    if (!(await cache.match(file))) {
      const result = await fetch(
        self.devOffline && file === '/index.html' ? '/offline-app.html' : file,
        { credentials: 'omit', cache: 'reload' },
      )
      if (
        !result.ok ||
        result.redirected ||
        (file !== '/index.html' && result.headers.get('Content-Type')?.includes('text/html'))
      )
        throw Error()
      await cache.put(file, result)
    }
  }
}
self.addEventListener('install', (e) => e.waitUntil(pack().then(() => self.skipWaiting())))
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith('ca-') && name !== CACHE) await caches.delete(name)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const r = e.request,
    u = new URL(r.url)
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('authorization')) return
  const path = r.mode === 'navigate' && !FILES.includes(u.pathname) ? '/index.html' : u.pathname
  if (self.devOffline && r.mode === 'navigate' && path === '/index.html') {
    e.respondWith(fetch(r).catch(async () => (await caches.open(CACHE)).match('/index.html')))
    return
  }
  if (FILES.includes(path))
    e.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(path)) || fetch(r)))
})
