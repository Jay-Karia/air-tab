import { useSearchParams } from "react-router-dom";
import logo from "../logo.png";
import React, { useEffect, useState } from "react";
import { Skeleton } from "../components/ui/skeleton.tsx";
import { Button } from "../components/ui/button.tsx";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    CardContent,
} from "../components/ui/card.tsx";
import Scanner from "../components/ui/Scanner.tsx";

import { FcGoogle } from "react-icons/fc";
import { FaFirefoxBrowser } from "react-icons/fa";
import { FaEdge } from "react-icons/fa";
import { FaOpera } from "react-icons/fa";
import { FaSafari } from "react-icons/fa";

import { FcLinux } from "react-icons/fc";
import { FaWindows } from "react-icons/fa";
import { SiMacos } from "react-icons/si";

import { AiOutlineExclamationCircle } from "react-icons/ai";
import { FaExclamation } from "react-icons/fa";
import { GoDash } from "react-icons/go";
import { CiCircleCheck } from "react-icons/ci";

import { savePairing } from "../lib/indexed-db.ts";
import { checkKeys, getEnvInfo } from "../lib/utils";

interface BrowserDetailsInterface {
    icon: React.ReactNode;
    name: string;
}

function Magic() {
    const [searchParams] = useSearchParams();
    const [instanceId, setInstanceId] = useState<string | null>(null);
    const [key, setKey] = useState<string | null>(null);
    const platform = searchParams.get("platform");
    const browser = searchParams.get("browser");

    const [loading, setLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [isNotificationDenied, setIsNotificationDenied] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [isMagicLinkExpired, setIsMagicLinkExpired] = useState(false);
    const [isDeviceAlreadyConnected, setIsDeviceAlreadyConnected] =
        useState(false);

    function getBrowserIcon(browser: string | null): BrowserDetailsInterface {
        if (!browser)
            return {
                icon: <FaExclamation className="w-5 h-5" />,
                name: "Unknown Browser",
            };

        if (browser.includes("Chrome")) {
            return {
                icon: <FcGoogle className="w-5 h-5" />,
                name: "Google Chrome",
            };
        } else if (browser.includes("Firefox")) {
            return {
                icon: <FaFirefoxBrowser className="w-5 h-5" />,
                name: "Mozilla Firefox",
            };
        } else if (browser.includes("Edge")) {
            return {
                icon: <FaEdge className="w-5 h-5" />,
                name: "Microsoft Edge",
            };
        } else if (browser.includes("Opera")) {
            return {
                icon: <FaOpera className="w-5 h-5" />,
                name: "Opera",
            };
        } else if (browser.includes("Safari")) {
            return {
                icon: <FaSafari className="w-5 h-5" />,
                name: "Apple Safari",
            };
        } else {
            return {
                icon: <FaExclamation className="w-5 h-5" />,
                name: "Unknown Browser",
            };
        }
    }

    function getPlatformIcon(platform: string | null): React.ReactNode {
        if (!platform) return <>Unknown Platform</>;

        if (platform.includes("Linux")) {
            return <FcLinux className="w-5 h-5" />;
        } else if (platform.includes("Windows")) {
            return <FaWindows className="w-5 h-5" />;
        } else if (platform.includes("Mac")) {
            return <SiMacos className="w-5 h-5" />;
        } else {
            return (
                <>
                    <GoDash className="w-5 h-5" />
                    Unknown Platform:{" "}
                </>
            );
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLoading(true);

        console.log(import.meta.env.VITE_SERVER_BASE_URL);

        try {
            setInstanceId(searchParams.get("instanceId"));
            setKey(searchParams.get("key"));

            // Check server if the magic link is expired or not
            fetch(`${import.meta.env.VITE_SERVER_BASE_URL}api/check-link`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    magicLink: window.location.href,
                }),
            })
                .then((response) => response.json())
                .then((data) => {
                    if (data.success && data.expired)
                        setIsMagicLinkExpired(true);
                })
                .catch((error) => {
                    console.error("Error checking magic link expiry:", error);
                });

            // Check if any device is already connected with this magic link
            if (!instanceId) return;
            fetch(
                `${import.meta.env.VITE_SERVER_BASE_URL}api/status/${instanceId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                },
            )
                .then((res) => {
                    return res.json();
                })
                .then((data) => {
                    if (data.success && data.connected) {
                        setIsDeviceAlreadyConnected(true);
                    }
                })
                .catch((error) => {
                    console.error(
                        "Error checking device connection status:",
                        error,
                    );
                });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [searchParams, instanceId]);

    if (!instanceId || !key) {
        return (
            <div className="flex flex-col items-center min-h-screen">
                <div className="mt-14">
                    <Card className="w-96 text-center">
                        <CardHeader>
                            <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                <AiOutlineExclamationCircle className="w-8 h-8 text-red-500" />
                            </div>
                            <CardTitle className="text-lg">
                                Invalid Magic Link
                            </CardTitle>
                            <CardDescription>
                                Please check the link and try again.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center min-h-screen">
                <div className="mt-14">
                    <Card className="w-96 text-center">
                        <CardHeader>
                            <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                <AiOutlineExclamationCircle className="w-8 h-8 text-red-500" />
                            </div>
                            <CardTitle className="text-lg">
                                An unexpected error occurred
                            </CardTitle>
                            <CardDescription>
                                Please check the logs for more information and
                                try again.
                            </CardDescription>
                            <Button
                                className="mt-4"
                                variant={"secondary"}
                                onClick={() => {
                                    window.location.reload();
                                }}
                            >
                                Refresh
                            </Button>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        );
    }

    if (isNotificationDenied) {
        return (
            <div className="flex flex-col items-center min-h-screen">
                <div className="mt-14">
                    <Card className="w-96 text-center">
                        <CardHeader>
                            <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                <AiOutlineExclamationCircle className="w-8 h-8 text-yellow-500" />
                            </div>
                            <CardTitle className="text-lg">
                                Notifications are disabled
                            </CardTitle>
                            <CardDescription>
                                Please enable notifications in your browser, to
                                make the application work. settings.
                            </CardDescription>
                            <Button
                                className="mt-4"
                                variant={"secondary"}
                                onClick={() => {
                                    window.location.reload();
                                }}
                            >
                                Refresh
                            </Button>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        );
    }

    if (isMagicLinkExpired) {
        return (
            <div className="flex flex-col items-center min-h-screen">
                <div className="mt-14">
                    <Card className="w-96 text-center">
                        <CardHeader>
                            <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                <AiOutlineExclamationCircle className="w-8 h-8 text-red-500" />
                            </div>
                            <CardTitle className="text-lg">
                                Link expired
                            </CardTitle>
                            <CardDescription>
                                The magic link has expired. Please generate a
                                new one and try again.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        );
    }

    if (isDeviceAlreadyConnected) {
        return (
            <div className="flex flex-col items-center min-h-screen">
                <div className="mt-14">
                    <Card className="w-96 text-center">
                        <CardHeader>
                            <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                <AiOutlineExclamationCircle className="w-8 h-8 text-red-500" />
                            </div>
                            <CardTitle className="text-lg">
                                Device already connected
                            </CardTitle>
                            <CardDescription>
                                The device is already connected with this magic
                                link. Please disconnect the device and try
                                again.
                            </CardDescription>
                            <Button
                                className="mt-4"
                                variant={"secondary"}
                                onClick={() => {
                                    window.location.reload();
                                }}
                            >
                                Refresh
                            </Button>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        );
    }

    async function handleConnect() {
        setIsConnecting(true);
        // Save instanceId and key to IndexedDB
        console.log("Saving instance id and key to indexed db...");
        try {
            if (!("indexedDB" in window)) {
                console.error("This browser doesn't support IndexedDB");
                setIsError(true);
                return;
            }
            savePairing({
                instanceId: instanceId as string,
                secretKey: key as string,
                browser: browser ?? "Unknown",
                platform: platform ?? "Unknown",
            });
        } catch (error) {
            console.error("Cannot save pairing data to IndexedDB:", error);
            setIsError(true);
        }

        // Request for notification permission
        console.log("Requesting notification permission...");
        Notification.requestPermission()
            .then((permission) => {
                if (permission === "denied") {
                    setIsNotificationDenied(true);
                } else if (permission === "default") {
                    setIsNotificationDenied(true);
                }
            })
            .catch((error) => {
                console.error("Notification permission request failed:", error);
                setIsError(true);
            });

        // Registering service worker
        console.log("Registering service worker...");
        navigator.serviceWorker.register("/sw.js", {
            type: "module",
        });
        const registration = await navigator.serviceWorker.ready.catch(
            (error) => {
                console.error("Service worker registration failed:", error);
                setIsError(true);
            },
        );

        if (!registration) {
            console.error(
                "Service worker registration failed: registration is undefined",
            );
            setIsError(true);
            return;
        }

        const applicationServerKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;
        const existingSubscription =
            await registration.pushManager.getSubscription();

        if (existingSubscription) {
            const existingKey =
                existingSubscription.options.applicationServerKey;
            if (existingKey && !checkKeys(existingKey, applicationServerKey)) {
                await existingSubscription.unsubscribe().catch((error) => {
                    console.error(
                        "Failed to unsubscribe existing subscription:",
                        error,
                    );
                });
            }
        }

        // Creating push subscription
        console.log("Creating push subscription...");
        const subscription = await Promise.race([
            registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey,
            }),
            new Promise<never>((_, reject) =>
                setTimeout(
                    () => reject(new Error("timed out after 15s")),
                    15000,
                ),
            ),
        ]).catch((error) => {
            console.error("Push subscription failed:", error);
            setIsError(true);
            return null;
        });

        if (!subscription) return;
        console.log("Subscription created:", subscription);

        // Get browser and OS details
        const { browserName, osName } = getEnvInfo();

        // Send the subscription to the server
        console.log("Sending subscription to server...");
        await fetch(`${import.meta.env.VITE_SERVER_BASE_URL}api/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                instanceId,
                subscription,
                browserName,
                osName,
            }),
        })
            .then((res) => {
                if (!res.ok) {
                    console.error("Failed to register subscription on server");
                    setIsError(true);
                }
                return res.json();
            })
            .then((data) => {
                if (!data.success) {
                    console.error(
                        "Failed to register subscription on server:",
                        data.message,
                    );
                    setIsError(true);
                }
            })
            .catch((error) => {
                console.error(
                    "Failed to register subscription on server:",
                    error,
                );
                setIsError(true);
            });

        setIsConnecting(false);
        setIsConnected(true);
    }

    return (
        <div className="flex flex-col items-center min-h-screen">
            <img
                src={logo}
                alt="AirTab Logo"
                className="w-14 h-14 mx-auto mt-10"
            />
            <h1 className="text-2xl font-bold text-center mt-4 text-gray-200">
                AirTab
            </h1>

            {isConnected ? (
                <div className="flex flex-col items-center min-h-screen">
                    <div className="mt-14">
                        <Card className="w-96 text-center">
                            <CardHeader>
                                <div className="mx-auto mb-2 w-12 h-12 flex items-center justify-center rounded-full">
                                    <CiCircleCheck className="w-8 h-8 text-green-500" />
                                </div>
                                <CardTitle className="text-lg">
                                    Connected Successfully
                                </CardTitle>
                                <CardDescription className="mb-4">
                                    You can now close this tab.
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            ) : (
                <>
                    {loading ? (
                        <div className="flex flex-col items-center mt-10 w-full">
                            <Card className="w-[25%]">
                                <CardContent>
                                    <Skeleton className="aspect-3.5/4 w-full" />
                                </CardContent>
                            </Card>
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-col items-center mt-14 sm:w-full w-[90%]">
                                <Card className="relative mx-auto w-full max-w-sm pt-0">
                                    <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                                    <Scanner
                                        color1="#5227FF"
                                        color2="#FF9FFC"
                                        color3="#FFFFFF"
                                        speed={0.5}
                                        sweepSpeed={0.25}
                                        sweepWidth={1.6}
                                        trail={0.5}
                                        ripple={0.22}
                                        bandDensity={11}
                                        glow={0.6}
                                        scanDirection="vertical"
                                        colorSpread={0.7}
                                        scanline
                                        scanlineIntensity={0.5}
                                        mouseInteraction
                                        clickEffect="ping"
                                        reverse={false}
                                        scale={1.5}
                                        frequency={2}
                                        lineWidth={1.2}
                                        brightness={1}
                                        vignette={0.3}
                                        grain
                                        grainIntensity={0.04}
                                        opacity={1}
                                        mouseMode="repel"
                                        mouseRadius={0.5}
                                        mouseStrength={0.7}
                                        intro
                                        lightMode={false}
                                        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
                                    />
                                    <CardHeader>
                                        <CardTitle className="text-lg">
                                            Connect Device
                                        </CardTitle>
                                        <CardDescription>
                                            <div className="flex flex-col gap-4 mt-4">
                                                <span className="flex items-center gap-2 text-md text-gray-400">
                                                    {
                                                        getBrowserIcon(browser)
                                                            .icon
                                                    }{" "}
                                                    {
                                                        getBrowserIcon(browser)
                                                            .name
                                                    }
                                                </span>
                                                <span className="text-md text-gray-400 flex items-center gap-2">
                                                    {getPlatformIcon(platform)}{" "}
                                                    {platform}
                                                </span>

                                                <span className="mt-4 text-xs text-muted-foreground ">
                                                    <b>Instance ID:</b>{" "}
                                                    {instanceId}
                                                </span>
                                            </div>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardFooter>
                                        <Button
                                            className="w-full"
                                            onClick={handleConnect}
                                        >
                                            {isConnecting
                                                ? "Connecting..."
                                                : "Connect"}
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}

export default Magic;
