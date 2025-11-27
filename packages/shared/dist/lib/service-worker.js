/**
 * Service Worker for Offline Support and Caching
 * Provides offline functionality and asset caching
 */
const CACHE_NAME = 'etelios-v1';
const STATIC_CACHE_NAME = 'etelios-static-v1';
const API_CACHE_NAME = 'etelios-api-v1';
// Assets to cache on install
const STATIC_ASSETS = [
    '/',
    '/favicon.ico',
    '/manifest.json',
];
// API endpoints to cache
const API_CACHE_PATTERNS = [
    /\/api\/dashboard/,
    /\/api\/auth\/me/,
];
/**
 * Install service worker and cache static assets
 * Only execute in service worker context (not during SSR)
 */
if (typeof self !== 'undefined' && 'addEventListener' in self) {
    self.addEventListener('install', (event) => {
        event.waitUntil(caches.open(STATIC_CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        }));
        self.skipWaiting();
    });
    /**
     * Activate service worker and clean old caches
     */
    self.addEventListener('activate', (event) => {
        event.waitUntil(caches.keys().then((cacheNames) => {
            return Promise.all(cacheNames
                .filter((name) => {
                return name !== CACHE_NAME &&
                    name !== STATIC_CACHE_NAME &&
                    name !== API_CACHE_NAME;
            })
                .map((name) => caches.delete(name)));
        }));
        self.clients.claim();
    });
    /**
     * Fetch handler with cache-first strategy for static assets
     * and network-first for API calls
     */
    self.addEventListener('fetch', (event) => {
        const { request } = event;
        const url = new URL(request.url);
        // Skip non-GET requests
        if (request.method !== 'GET') {
            return;
        }
        // Skip chrome-extension and other protocols
        if (!url.protocol.startsWith('http')) {
            return;
        }
        // Static assets - Cache First
        if (isStaticAsset(url.pathname)) {
            event.respondWith(cacheFirst(request, STATIC_CACHE_NAME));
            return;
        }
        // API calls - Network First with fallback
        if (isAPIRequest(url.pathname)) {
            event.respondWith(networkFirst(request, API_CACHE_NAME));
            return;
        }
        // HTML pages - Network First
        if (request.headers.get('accept')?.includes('text/html')) {
            event.respondWith(networkFirst(request, CACHE_NAME));
            return;
        }
        // Other resources - Stale While Revalidate
        event.respondWith(staleWhileRevalidate(request, CACHE_NAME));
    });
}
/**
 * Cache First Strategy
 */
async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) {
        return cached;
    }
    try {
        const response = await fetch(request);
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    }
    catch (error) {
        // Return offline page if available
        const offlinePage = await cache.match('/offline');
        if (offlinePage) {
            return offlinePage;
        }
        throw error;
    }
}
/**
 * Network First Strategy
 */
async function networkFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    try {
        const response = await fetch(request);
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    }
    catch (error) {
        const cached = await cache.match(request);
        if (cached) {
            return cached;
        }
        throw error;
    }
}
/**
 * Stale While Revalidate Strategy
 */
async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    const fetchPromise = fetch(request).then((response) => {
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    });
    return cached || fetchPromise;
}
/**
 * Check if URL is a static asset
 */
function isStaticAsset(pathname) {
    return (pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/) !== null ||
        pathname.startsWith('/_next/static/'));
}
/**
 * Check if URL is an API request
 */
function isAPIRequest(pathname) {
    return pathname.startsWith('/api/') ||
        API_CACHE_PATTERNS.some(pattern => pattern.test(pathname));
}
/**
 * Register service worker
 */
export function registerServiceWorker() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Check if service worker file exists before registering
            fetch('/sw.js', { method: 'HEAD' })
                .then((response) => {
                if (response.ok) {
                    return navigator.serviceWorker.register('/sw.js');
                }
                else {
                    throw new Error('Service Worker file not found');
                }
            })
                .then((registration) => {
                console.log('Service Worker registered:', registration.scope);
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (newWorker) {
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                // New service worker available
                                console.log('New service worker available');
                            }
                        });
                    }
                });
            })
                .catch((error) => {
                // Only log error in development, silently fail in production
                if (process.env.NODE_ENV === 'development') {
                    console.warn('Service Worker registration failed (non-critical):', error.message);
                }
                // Don't throw error - service worker is optional
            });
        });
    }
}
/**
 * Unregister service worker
 */
export function unregisterServiceWorker() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then((registration) => {
            registration.unregister();
        });
    }
}
