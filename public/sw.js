const CACHE_NAME = "ap-blackjack-pro-v1"
const STATIC_CACHE = "ap-blackjack-static-v1"
const DYNAMIC_CACHE = "ap-blackjack-dynamic-v1"

// Files to cache immediately
const STATIC_ASSETS = ["/", "/manifest.json", "/icon-192.png", "/icon-512.png"]

// Install event - cache static assets
self.addEventListener("install", (event) => {
  console.log("[Service Worker] Installing...")
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log("[Service Worker] Caching static assets")
      return cache.addAll(STATIC_ASSETS)
    }),
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  console.log("[Service Worker] Activating...")
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== STATIC_CACHE && cache !== DYNAMIC_CACHE) {
            console.log("[Service Worker] Deleting old cache:", cache)
            return caches.delete(cache)
          }
        }),
      )
    }),
  )
  self.clients.claim()
})

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== "GET") {
    return
  }

  // Skip chrome extensions and non-http(s) requests
  if (!url.protocol.startsWith("http")) {
    return
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        console.log("[Service Worker] Serving from cache:", request.url)
        return cachedResponse
      }

      // Clone the request
      return fetch(request.clone())
        .then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response
          }

          // Clone the response
          const responseToCache = response.clone()

          caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, responseToCache)
          })

          return response
        })
        .catch((error) => {
          console.log("[Service Worker] Fetch failed:", error)
          // Return offline page if available
          return caches.match("/")
        })
    }),
  )
})

// Background sync for offline actions
self.addEventListener("sync", (event) => {
  console.log("[Service Worker] Background sync:", event.tag)
  if (event.tag === "sync-data") {
    event.waitUntil(syncData())
  }
})

async function syncData() {
  console.log("[Service Worker] Syncing data...")
  // Implement data sync logic here
  return Promise.resolve()
}

// Push notifications (optional for future use)
self.addEventListener("push", (event) => {
  console.log("[Service Worker] Push received")
  const options = {
    body: event.data ? event.data.text() : "New update available!",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    vibrate: [200, 100, 200],
  }

  event.waitUntil(self.registration.showNotification("AP Blackjack Pro", options))
})
