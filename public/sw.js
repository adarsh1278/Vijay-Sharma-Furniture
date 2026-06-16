// Service worker for PWA installability
const CACHE_NAME = "vs-furniture-v1";
const OFFLINE_URL = "/";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // A simple pass-through fetch listener that lets dynamic requests go to the network,
  // satisfying PWA requirements without caching dynamic API endpoints, forms, or pages.
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
