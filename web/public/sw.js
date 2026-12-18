console.log("Server worker for PWA")

self.addEventListener('push', (event) => {
  console.log('Notification received', event);
});
