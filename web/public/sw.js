function b64ToBytes(b64) {
    const s = b64.replace(/-/g, "+").replace(/_/g, "/");
    const padded = s + "=".repeat((4 - (s.length % 4)) % 4);
    return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}

function getPairing() {
    return new Promise((resolve, reject) => {
        const open = indexedDB.open("airtab");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
            const db = open.result;
            const get = db
                .transaction("pairing")
                .objectStore("pairing")
                .get("current");
            get.onerror = () => reject(get.error);
            get.onsuccess = () => {
                db.close();
                resolve(get.result);
            };
        };
    });
}

async function decrypt(b64) {
    const pairing = await getPairing();
    if (!pairing) throw new Error("not paired");

    const bytes = b64ToBytes(b64);
    const iv = bytes.slice(0, 12);
    const ct = bytes.slice(12);

    const key = await crypto.subtle.importKey(
        "raw",
        b64ToBytes(pairing.secretKey),
        "AES-GCM",
        false,
        ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
    return JSON.parse(new TextDecoder().decode(plain));
}

self.addEventListener("push", (event) => {
    console.log("[AirTab] push received");
    event.waitUntil(showTab(event));
});

async function showTab(event) {
    let title = "New tab received";
    let body = "";
    let url = null;

    try {
        console.log(event);
        const tab = await decrypt(event.data.json());
        if (/^https?:\/\//.test(tab.url)) {
            url = tab.url;
            title = tab.title || new URL(url).hostname;
            body = url;
            console.log(url, title, body);
        }
    } catch (err) {
        console.error("[AirTab] could not read push", err);
    }

    await self.registration.showNotification(title, {
        body,
        icon: "/logo.png",
        data: { url },
    });
}

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const url = event.notification.data.url;
    if (url) event.waitUntil(self.clients.openWindow(url));
});
