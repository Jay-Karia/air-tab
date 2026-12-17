import { SITE_BASE_URL } from "@/globals";

export type BrowserName =
    | "Chrome"
    | "Edge"
    | "Firefox"
    | "Safari"
    | "Opera"
    | "Unknown";
export type OsName =
    | "Windows"
    | "macOS"
    | "Linux"
    | "Android"
    | "iOS"
    | "Unknown";

export interface EnvInfo {
    browserName: BrowserName;
    osName: OsName;
}

export function getEnvInfo(ua: string = navigator.userAgent): EnvInfo {
    let browser: BrowserName = "Unknown";
    if (/Edg\//.test(ua)) browser = "Edge";
    else if (/OPR\//.test(ua)) browser = "Opera";
    else if (/Firefox\/|FxiOS\//.test(ua)) browser = "Firefox";
    else if (/Chrome\/|CriOS\//.test(ua)) browser = "Chrome";
    else if (/Safari\//.test(ua)) browser = "Safari";

    let os: OsName = "Unknown";
    if (/Android/.test(ua)) os = "Android";
    else if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";
    else if (/Windows/.test(ua)) os = "Windows";
    else if (/Mac OS X|Macintosh/.test(ua)) os = "macOS";
    else if (/Linux|X11/.test(ua)) os = "Linux";

    return { browserName: browser, osName: os };
}

export async function generateMagicLink(): Promise<string> {
    const instanceId = crypto.randomUUID();
    const { browserName: browser, osName: platform } = getEnvInfo();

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
