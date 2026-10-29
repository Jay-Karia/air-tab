import React from "react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";
import { IconCopyFilled } from "@tabler/icons-react";
import { IconArrowLeft } from "@tabler/icons-react";
import { cn } from "@/lib/util";
import { IconEyeFilled } from "@tabler/icons-react";

const ConnectDevice = () => {
    const [isQrBlur, setIsQrBlur] = useState(true);

    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <h4 className="scroll-m-20 text-[1.26rem] font-semibold tracking-tight">
                Magic Link
            </h4>
            <p className="text-sm text-muted-foreground my-2">
                Scan the QR in your mobile
            </p>
            <div
                className={cn("outline-2 outline-[#686868] outline-offset-2", {
                    "blur-[7px]": isQrBlur,
                })}
                style={{ background: "#ededed", padding: "5px" }}
            >
                <QRCode
                    value="http://localhost:3000"
                    size={130}
                    fgColor="#2e2e2d"
                    bgColor="#ededed"
                />
            </div>
            {isQrBlur && (
                <div className="absolute hover:cursor-pointer transition-all">
                    <IconEyeFilled
                        color="#f2f2f2"
                        size={28}
                        onClick={() => {
                            setIsQrBlur(false);
                        }}
                    />
                </div>
            )}
            <div className="flex flex-row gap-4 my-2 mt-6">
                <Button className="w-full" variant={"secondary"}>
                    <IconArrowLeft />
                    Go Back
                </Button>
                <Button className="w-full">
                    <IconCopyFilled />
                    Copy Link
                </Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
