import { SITE_BASE_URL } from "@/globals";

function getBrowserName(): string | null {
    const brands = navigator.userAgentData?.brands ?? [];
    const real = brands.find((b) => !/Not.?A.?Brand|Chromium/i.test(b.brand));

    if (real) return real.brand;
    if (brands.some((b) => b.brand === "Chromium")) return "Chromium";

    return null;
}

function getBrowserNameFromUA() {
    const ua = navigator.userAgent;

    if (ua.includes("Edg/")) return "Microsoft Edge";
    if (ua.includes("OPR/") || ua.includes("Opera")) return "Opera";
    if (ua.includes("Firefox/")) return "Firefox";
    if (ua.includes("Chrome/")) return "Chrome";
    if (ua.includes("Safari/")) return "Safari";
    return "Unknown";
}

const OS_NAMES: any = {
    win: "Windows",
    mac: "macOS",
    linux: "Linux",
};

async function getOSName() {
    const { os } = await chrome.runtime.getPlatformInfo();
    return OS_NAMES[os] ?? os;
}

export async function generateMagicLink(): Promise<string> {
    const instanceId = crypto.randomUUID();
    const platform = await getOSName();
    const browser = getBrowserName() ?? getBrowserNameFromUA();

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
    magicLink.searchParams.set("platform", platform);
    magicLink.searchParams.set("browser", browser);

    magicLink.hash = `key=${base64Key}`;

    return magicLink.toString();
}
