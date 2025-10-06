// Apple-style Service Worker for optimal caching
const CACHE_NAME = 'mcs-v1';
const CRITICAL_RESOURCES = [
  '/',
  '/logo1.png',
  '/images/herobar/iPhone 17 Pro.jpg',
  '/images/herobar/Iphone Air1.jpg',
  '/images/herobar/Apple Watch.jpg'
];

// Apple-style cache strategy
const CACHE_STRATEGIES = {
  // Critical resources - cache first
  critical: (request) => {
    return caches.match(request).then(response => {
      return response || fetch(request).then(fetchResponse => {
        const responseClone = fetchResponse.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(request, responseClone);
        });
        return fetchResponse;
      });
    });
  },
  
  // Images - cache first with fallback
  images: (request) => {
    return caches.match(request).then(response => {
      if (response) {
        return response;
      }
      return fetch(request).then(fetchResponse => {
        if (fetchResponse.status === 200) {
          const responseClone = fetchResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(request, responseClone);
          });
        }
        return fetchResponse;
      });
    });
  },
  
  // API calls - network first
  api: (request) => {
    return fetch(request).then(response => {
      if (response.status === 200) {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(request, responseClone);
        });
      }
      return response;
    }).catch(() => {
      return caches.match(request);
    });
  }
};

// Install event - cache critical resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(CRITICAL_RESOURCES);
    })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event - Apple-style caching strategy
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Determine cache strategy based on resource type
  if (url.pathname === '/' || url.pathname.includes('critical')) {
    event.respondWith(CACHE_STRATEGIES.critical(request));
  } else if (url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
    event.respondWith(CACHE_STRATEGIES.images(request));
  } else if (url.pathname.includes('/api/')) {
    event.respondWith(CACHE_STRATEGIES.api(request));
  } else {
    // Default strategy - network first
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match(request);
      })
    );
  }
});
