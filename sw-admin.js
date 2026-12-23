// Service worker del panel: solo muestra las notificaciones de pedidos del administrador.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { texto: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titulo || "Pide en Guacarí", {
    body: d.texto || "Tienes un pedido nuevo.",
    icon: "/img/icono-192.png",
    badge: "/img/icono-192.png",
    tag: "pedido-" + Date.now(),
    data: { url: d.url || "/admin.html" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/admin.html";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url.includes("/admin.html") && "focus" in w) return w.focus();
    return self.clients.openWindow(url);
  }));
});
