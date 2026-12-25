const CACHE = 'campuseats-v2'
const APP_SHELL = [
    '/',
    '/index.html',
    '/manifest.webmanifest',
    '/icons/pwa-192x192.png',
    '/icons/pwa-512x512.png',
    '/icons/maskable-512x512.png',
    '/icons/apple-touch-icon.png',
]

// helper: extract vite's hashed /assets/.. URLs from index.html
function extractAssetUrls(html) {
    const matches = html.match(/\/assets\/[^"'\s)]+/g) ?? []
    return [...new Set(matches)]
}

// 1. INSTALL: cache static shell files + hashed /assets/.. files from index.html
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then(async (cache) => {
            await cache.addAll(APP_SHELL)
            try {
                const res = await fetch('/index.html', { cache: 'no-store' })
                if (res.ok) {
                    const html = await res.text()
                    const assetUrls = extractAssetUrls(html)
                    if (assetUrls.length > 0) {
                        await cache.addAll(assetUrls)
                    }
                }
            } catch (err) {
                console.warn('[SW] Could not pre-cache hashed assets:', err)
            }
        })
    )
})

// 2. ACTIVATE: delete old cache and take control immediately
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
            )
            .then(() => self.clients.claim())
    )
})

// 3. FETCH: skip non-GET, cross origin (Firebase) and /__/ paths
self.addEventListener('fetch', (event) => {
    const { request } = event
    if (request.method !== 'GET') return

    const url = new URL(request.url)
    if (url.origin !== self.location.origin) return
    if (url.pathname.startsWith('/__/')) return

    const isHtmlRequest = 
        request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text.html')

    //pages (navigation requests): network first, cached index.html fallback
    if (isHtmlRequest) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response && response.ok) {
                        const copy = response.clone()
                        caches.open(CACHE).then((cache) => cache.put('/index.html', copy))
                    }
                    return response
                })
                .catch(async () => {
                    const cached = await caches.match('/index.html', { ignoreVary: true })
                    return cached || Response.error()
                }),
        )
        return
    }

    //other same-origin files: cache first, then network (and cache the response)
    event.respondWith(
        caches.match(request, { ignoreVary: true }).then((cached) => {
            if (cached) return cached

            return fetch(request)
                .then((response) => {
                    if(response && response.ok) {
                        const copy = response.clone()
                        caches.open(CACHE).then((cache) => cache.put(request, copy))
                    }
                    return response
                })
                .catch(() => Response.error())
        }),
    )
})