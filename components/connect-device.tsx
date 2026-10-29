import React from "react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";
import { IconCopyFilled } from "@tabler/icons-react";
import { IconArrowLeft } from "@tabler/icons-react";
import { cn } from "@/lib/util";
import { IconEyeFilled } from "@tabler/icons-react";
import { IconEyeOff } from "@tabler/icons-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const ConnectDevice = () => {
    const [isQrBlur, setIsQrBlur] = useState(true);
    const [isHoveringQr, setIsHoveringQr] = useState(false);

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
                    "opacity-40": isHoveringQr && !isQrBlur,
                })}
                style={{ background: "#ededed", padding: "5px" }}
            >
                <QRCode
                    value="http://localhost:3000"
                    size={130}
                    fgColor="#2e2e2d"
                    bgColor="#ededed"
                    onMouseEnter={() => {
                        setIsHoveringQr(true);
                    }}
                    onMouseLeave={() => {
                        setIsHoveringQr(false);
                    }}
                />
            </div>
            {!isQrBlur && isHoveringQr && (
                <div className="absolute hover:cursor-pointer transition-all">
                    <Tooltip>
                        <TooltipTrigger>
                            <IconEyeOff
                                color="#e3e3e3"
                                size={28}
                                stroke={3}
                                onClick={() => {
                                    setIsQrBlur(true);
                                }}
                                onMouseEnter={() => {
                                    setIsHoveringQr(true);
                                }}
                                onMouseLeave={() => {
                                    setIsHoveringQr(false);
                                }}
                            />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Hide QR Code</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            )}
            {isQrBlur && (
                <div className="absolute hover:cursor-pointer transition-all">
                    <Tooltip>
                        <TooltipTrigger>
                            <IconEyeFilled
                                color="#f2f2f2"
                                size={28}
                                onClick={() => {
                                    setIsQrBlur(false);
                                }}
                            />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Show QR Code</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            )}
            <div className="flex flex-row gap-4 my-2 mt-6">
                <Button className="w-full" variant={"secondary"}>
                    Go Back
                </Button>
                <Button className="w-full">Copy Link</Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
