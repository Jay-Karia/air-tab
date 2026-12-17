import { IconArrowLeft } from "@tabler/icons-react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";
import { useEffect, useRef } from "react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
    magicLinkAtom,
    pageAtom,
    pairingStateAtom,
    startSearchingAtom,
} from "@/atoms";
import { generateMagicLink } from "@/lib/magic";

const ConnectDevice = () => {
    const setCurrentPage = useSetAtom(pageAtom);
    const [magicLink, setMagicLink] = useAtom(magicLinkAtom);
    const generating = useRef(false);
    const [copyLinkBtnText, setCopyLinkBtnText] = useState("Copy Link");
    const pairingState = useAtomValue(pairingStateAtom);
    const setStartSearching = useSetAtom(startSearchingAtom);

    useEffect(() => {
        setStartSearching(true);

        let isMagicLinkExpired = true;

        // Check if the current magic link has expired
        if (magicLink && magicLink.length > 0) {
            console.log("Checking magic link expiration...");
            fetch(`${import.meta.env.WXT_SERVER_BASE_URL}api/check-link`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ magicLink }),
            })
                .then((res) => res.json())
                .then((data) => {
                    if (data.success && data.expired) {
                        console.log("Magic link has expired.");
                        setMagicLink("");
                        isMagicLinkExpired = true;
                        generating.current = false;
                    } else if (data.success && !data.expired) {
                        console.log("Magic link is still valid.");
                        isMagicLinkExpired = false;
                    }
                })
                .catch((error) => {
                    console.error(
                        "Error checking magic link expiration on server:",
                        error,
                    );
                });
        }

        if (magicLink || generating.current || !isMagicLinkExpired) return;

        generating.current = true;
        console.log("Generating magic link...");
        generateMagicLink()
            .then((magicLink) => {
                setMagicLink(magicLink);

                // Send the magic link to server for expiration handling
                fetch(
                    `${import.meta.env.WXT_SERVER_BASE_URL}api/register-link`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({ magicLink }),
                    },
                ).catch((error) => {
                    console.error(
                        "Error registering magic link on server:",
                        error,
                    );
                });
            })
            .catch((error) => {
                generating.current = false;
                console.error(error);
            });
    }, [magicLink, setMagicLink]);

    function handleCopyLink() {
        if (magicLink) {
            navigator.clipboard.writeText(magicLink).then(() => {
                setCopyLinkBtnText("Copied!");

                setTimeout(() => {
                    setCopyLinkBtnText("Copy Link");
                }, 2000);
            });
        }
    }

    if (pairingState === "connected") {
        setCurrentPage("main");
        setStartSearching(false);
    }

    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <h4 className="scroll-m-20 text-[1.26rem] font-semibold tracking-tight">
                Magic Link
            </h4>
            <p className="text-sm text-muted-foreground my-2">
                Scan the QR in your mobile
            </p>
            <div
                className="outline-2 outline-[#686868] outline-offset-2"
                style={{ background: "#ededed", padding: "5px" }}
            >
                <QRCode
                    value={magicLink}
                    size={130}
                    fgColor="#2e2e2d"
                    bgColor="#ededed"
                />
            </div>
            <div className="flex flex-row gap-4 my-2 mt-6">
                <Button
                    className="w-full"
                    variant={"secondary"}
                    onClick={() => setCurrentPage("main")}
                >
                    <IconArrowLeft /> Back
                </Button>
                <Button className="w-full" onClick={handleCopyLink}>
                    {copyLinkBtnText}
                </Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
