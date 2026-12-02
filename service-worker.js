"use strict";

const CACHE_NAME = "rememberer-static-v10";
const APP_FILES = ["./", "./index.html", "./manifest.json", "./icon.png", "./apple-touch-icon-v2.png", "./tears2.png", "./fml.png"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        return response;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request))
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const data = event.notification.data || {};
  const drop = data.drop;
  const snoozeMinutes = data.snoozeMinutes;
  const action = event.action || "open";

  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const scope = self.registration.scope;
    const client = clients.find(c => c.url && c.url.startsWith(scope)) || clients[0];

    if (client) {
      if (typeof client.focus === "function") {
        await client.focus();
      }
      if (drop && (action === "log" || action === "snooze")) {
        client.postMessage({
          type: "notification-action",
          action,
          drop,
          snoozeMinutes
        });
      }
      return;
    }

    const targetUrl = new URL("./index.html", scope);
    if (drop && (action === "log" || action === "snooze")) {
      targetUrl.searchParams.set("notifAction", action);
      targetUrl.searchParams.set("drop", drop);
    }
    await self.clients.openWindow(targetUrl.toString());
  })());
});
