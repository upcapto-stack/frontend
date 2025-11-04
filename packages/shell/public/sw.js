// Service Worker for POS Offline Functionality
// Only run in browser/service worker context
if (typeof self !== 'undefined') {
const CACHE_NAME = 'etelios-pos-v1'
const OFFLINE_URL = '/pos/offline'

// Assets to cache
const urlsToCache = [
  '/',
  '/pos',
  '/offline',
  '/manifest.json'
]

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache')
        return cache.addAll(urlsToCache)
      })
  )
  self.skipWaiting()
})

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
  self.clients.claim()
})

// Fetch event
self.addEventListener('fetch', (event) => {
  // API requests - network first, cache fallback
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Clone response
          const responseToCache = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache)
          })
          return response
        })
        .catch(() => {
          return caches.match(event.request)
        })
    )
    return
  }

  // Other requests - cache first, network fallback
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        return response || fetch(event.request)
      })
      .catch(() => {
        // If both cache and network fail, show offline page
        if (event.request.mode === 'navigate') {
          return caches.match(OFFLINE_URL)
        }
      })
  )
})

// Background sync for offline orders
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-orders') {
    event.waitUntil(syncOfflineOrders())
  }
})

async function syncOfflineOrders() {
  const db = await openDB()
  const orders = await getAllPendingOrders(db)
  
  for (const order of orders) {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      })
      
      if (response.ok) {
        await deleteOrder(db, order.id)
      }
    } catch (error) {
      console.error('Failed to sync order:', order.id, error)
    }
  }
}

// IndexedDB helpers
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('EteliosPOS', 1)
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains('offline_orders')) {
        db.createObjectStore('offline_orders', { keyPath: 'id', autoIncrement: true })
      }
    }
  })
}

function getAllPendingOrders(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offline_orders'], 'readonly')
    const store = transaction.objectStore('offline_orders')
    const request = store.getAll()
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

function deleteOrder(db, orderId) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offline_orders'], 'readwrite')
    const store = transaction.objectStore('offline_orders')
    const request = store.delete(orderId)
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}
}
