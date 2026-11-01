import { IconArrowLeft } from "@tabler/icons-react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";
import { useEffect } from "react";
import { useAtom, useSetAtom } from "jotai";
import { magicLinkAtom, pageAtom } from "@/atoms";
import { generateMagicLink } from "@/lib/magic";

const ConnectDevice = () => {
    const setCurrentPage = useSetAtom(pageAtom);
    const [magicLink, setMagicLink] = useAtom(magicLinkAtom);

    useEffect(() => {
        const setMagicLinkToStorage = async () => {
            try {
                if (!magicLink) {
                    const newMagicLink = await generateMagicLink();
                    setMagicLink(newMagicLink);
                }
            } catch (error) {
                console.error(error);
            }
        };

        setMagicLinkToStorage();
    }, [magicLink, setMagicLink]);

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
                <Button className="w-full">Copy Link</Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
