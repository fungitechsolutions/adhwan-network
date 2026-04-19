self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Let external requests bypass the service worker entirely
  // so they are not subject to the page CSP
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    return; // don't call event.respondWith — browser handles it natively
  }

  event.respondWith(fetch(event.request));
});
