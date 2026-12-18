console.log("Server worker for PWA");

self.addEventListener("push", (event) => {
    console.log("Notification received", event);
    self.registration.showNotification("Notification title", {
        body: "Notification body",
        data: { url: "https://github.com/Jay-Karia" },
    });
});
