/* LieviCalc - Service Worker
 * Network-first: when online, always prefer the newest GitHub Pages files.
 * Cached copies are used only as an offline fallback.
 */
'use strict';

const CACHE_PREFIX = 'lievicalc-';
const CACHE_VERSION = 'v11';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const APP_SHELL = new URL('./index.html', self.registration.scope).href;
const MANIFEST_URL = new URL('./manifest.json', self.registration.scope).href;

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);

        // Cache the app shell and manifest when available.
        await Promise.allSettled([
            cache.add(new Request(APP_SHELL, { cache: 'reload' })),
            cache.add(new Request(MANIFEST_URL, { cache: 'reload' }))
        ]);

        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();

        await Promise.all(
            names
                .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
                .map((name) => caches.delete(name))
        );

        await self.clients.claim();
    })());
});

self.addEventListener('message', (event) => {
    if (event.data === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', (event) => {
    const request = event.request;

    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    // Do not intercept requests to external domains.
    if (url.origin !== self.location.origin) return;

    // For page navigation, always request the latest version first.
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);

            try {
                const response = await fetch(request, { cache: 'no-store' });

                if (response && response.ok) {
                    await cache.put(APP_SHELL, response.clone());
                }

                return response;
            } catch (error) {
                return (await cache.match(APP_SHELL)) ||
                       (await cache.match(request)) ||
                       Response.error();
            }
        })());

        return;
    }

    // For same-origin resources, use the network first and cache as fallback.
    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);

        try {
            const response = await fetch(request, { cache: 'no-store' });

            if (response && response.ok && response.type !== 'opaque') {
                await cache.put(request, response.clone());
            }

            return response;
        } catch (error) {
            return (await cache.match(request)) || Response.error();
        }
    })());
});
