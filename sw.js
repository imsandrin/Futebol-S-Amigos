self.addEventListener("push", (event) => {
  const dados = event.data ? event.data.json() : {};

  event.waitUntil(
    self.registration.showNotification(
      dados.title || "Futebol Só Amigos",
      {
        body: dados.body || "Você tem uma nova notificação.",
        vibrate: [200, 100, 200]
      }
    )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(self.registration.scope)
  );
});