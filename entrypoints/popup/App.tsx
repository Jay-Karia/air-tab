import "./App.css";
import blackAndWhiteLogo from "../../assets/logo-bnw.png";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import NotConnected from "@/components/not-connected";
import {
    IconBrandGithubFilled,
    IconExternalLinkOff,
    IconUnlink,
} from "@tabler/icons-react";
import { IconBookFilled } from "@tabler/icons-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import ConnectDevice from "@/components/connect-device";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useEffect } from "react";
import {
    connectedDeviceDetailsAtom,
    magicLinkAtom,
    pageAtom,
    pairingStateAtom,
    startSearchingAtom,
} from "@/atoms";
import { checkServerForConnection } from "@/lib/util";
import Connected from "@/components/connected";

function App() {
    const currentPage = useAtomValue(pageAtom);
    const [pairingState, setPairingState] = useAtom(pairingStateAtom);
    const [isStartedSearching, setIsStartedSearching] =
        useAtom(startSearchingAtom);
    const magicLink = useAtomValue(magicLinkAtom);
    const setConnectedDeviceDetails = useSetAtom(connectedDeviceDetailsAtom);

    // Ping the server every 5s to check if any device is connected
    useEffect(() => {
        if (pairingState === "connected") setIsStartedSearching(false);
        if (!isStartedSearching) return;

        const serverPing = setInterval(async () => {
            console.log("Pinging server to check device connection...");
            const serverResponse = await checkServerForConnection(magicLink);

            setConnectedDeviceDetails({
                browser: serverResponse.browserName,
                os: serverResponse.osName,
            });

            if (serverResponse.connected) {
                setPairingState("connected");
                setIsStartedSearching(false);
            }
        }, 5000);

        return () => clearInterval(serverPing);
    }, [isStartedSearching, magicLink]);

    function handleUnlink() {
        const url = new URL(magicLink);
        const instanceId = url.searchParams.get("instanceId");
        fetch(
            `${import.meta.env.WXT_SERVER_BASE_URL}api/unregister/${instanceId}`,
            {
                method: "POST",
            },
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    console.log("Device unlinked successfully");
                    setPairingState("not-connected");
                } else {
                    console.error("Failed to unlink device:", data.message);
                }
            })
            .catch((error) => {
                console.error("Error while unlinking device:", error);
            });
    }

    return (
        <Card className="w-full h-full card">
            <CardContent>
                <div>
                    <div className="header">
                        <div className="logo-container">
                            <img
                                src={blackAndWhiteLogo}
                                alt="Logo"
                                className="logo"
                            />
                            <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                                airtab
                            </h4>
                        </div>

                        <div className="version-container">
                            <p
                                className="leading-7 not-first:mt-6 version"
                                id="version-number"
                            >
                                v0.1.0
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-2 footer overflow-hidden">
                <div className="container p-0 m-0">
                    {currentPage === "main" &&
                        pairingState === "not-connected" && <NotConnected />}
                    {currentPage === "main" && pairingState === "connected" && (
                        <Connected />
                    )}
                    {currentPage === "connect-device" && <ConnectDevice />}
                </div>
            </CardFooter>
            <div className="bottom-container">
                <div className="flex items-center ml-2">
                    {isStartedSearching && (
                        <div
                            className="ping-status is-pinging"
                            role="status"
                            aria-live="polite"
                            title="Checking for a connected device"
                        >
                            <span className="ping-signal" aria-hidden="true" />
                        </div>
                    )}
                    {pairingState === "connected" && (
                        <div>
                            <IconUnlink
                                size={20}
                                color="#d9d9d9"
                                opacity={0.7}
                                className="hover:cursor-pointer hover:opacity-100 transition-opacity duration-200"
                                onClick={handleUnlink}
                                title="Unlink Device"
                            />
                        </div>
                    )}
                </div>
                <div className="space-x-3 flex items-center">
                    <Tooltip>
                        <TooltipTrigger>
                            <a
                                href="https://github.com/Jay-Karia/air-tab"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <IconBrandGithubFilled
                                    className="footer-icon"
                                    color="#d9d9d9"
                                    opacity={0.5}
                                    size={20}
                                />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>GitHub</p>
                        </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger>
                            <a
                                href="https://github.com/Jay-Karia/air-tab/docs"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <IconBookFilled
                                    className="footer-icon"
                                    color="#d9d9d9"
                                    opacity={0.5}
                                    size={20}
                                />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Documentation</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </div>
        </Card>
    );
}

export default App;
