import type {CheckServerResponse} from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
