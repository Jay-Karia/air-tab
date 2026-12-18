import type {CheckServerResponse} from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface TabData {
    title?: string;
    url?: string;
}

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export async function checkServerForConnection(magicLink: string): Promise<CheckServerResponse> {
    const url = new URL(magicLink);
    const instanceId = url.searchParams.get("instanceId");
    if (!instanceId) {
        console.error("No instanceId found in magic link");
        return {
            connected: false,
        };
    }

    let isConnected = false;
    let browserName = undefined;
    let osName = undefined;

    await fetch(
        `${import.meta.env.WXT_SERVER_BASE_URL}api/status/${instanceId}`,
        {
            method: "POST",
        },
    )
        .then((response) => {
            if (!response.ok) {
                console.error("Failed to check server for connection");
                return;
            }
            return response.json();
        })
        .then((data) => {
            if (data.success && data.connected) {
                isConnected = true;
                browserName = data.browserName;
                osName = data.osName;
            }
        })
        .catch((error) => {
            console.error("Error checking server for connection:", error);
        });

    return {
        connected: isConnected,
        browserName,
        osName,
    };
}

export async function encryptTabData(
    key: string | null,
    data: TabData,
): Promise<string> {
    if (!key) return Promise.reject("Cannot get encryption key");

    const rawKey = Uint8Array.from(atob(key), (c) => c.charCodeAt(0));
    const cryptoKey = await window.crypto.subtle.importKey(
        "raw",
        rawKey,
        { name: "AES-GCM" },
        false,
        ["encrypt"],
    );

    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(JSON.stringify(data));

    const encryptedData = await window.crypto.subtle.encrypt(
        {
            name: "AES-GCM",
            iv: iv,
        },
        cryptoKey,
        encodedData,
    );

    const combined = new Uint8Array(iv.byteLength + encryptedData.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encryptedData), iv.byteLength);

    return btoa(String.fromCharCode(...combined));
}
