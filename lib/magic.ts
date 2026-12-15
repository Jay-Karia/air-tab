import { SITE_BASE_URL } from "@/globals";

export async function generateMagicLink(): Promise<string> {
    const instanceId = crypto.randomUUID();
    const key = await window.crypto.subtle.generateKey(
        {
            name: "AES-GCM",
            length: 256,
        },
        true,
        ["encrypt", "decrypt"],
    );

    const raw = await window.crypto.subtle.exportKey("raw", key);
    const base64Key = btoa(String.fromCharCode(...new Uint8Array(raw)));

    const magicLink = new URL(`${SITE_BASE_URL}/magic`);
    magicLink.searchParams.set("instanceId", instanceId);
    magicLink.searchParams.set("key", base64Key);
    magicLink.hash = `key=${base64Key}`;

    return magicLink.toString();
}
