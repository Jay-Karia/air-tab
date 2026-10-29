import React from "react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";
// import { IconArrowBadgeLeft } from "@tabler/icons-react";

const ConnectDevice = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            {/* <IconArrowBadgeLeft className="absolute left-10 top-28"/> */}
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
                <QRCode value="http://localhost:3000" size={130} fgColor="#2e2e2d" bgColor="#ededed" />
            </div>
            {/* <p className="text-sm text-muted-foreground my-2">or</p> */}
            <div className="flex flex-row gap-4 my-2 mt-6">
                <Button className="w-full" variant={"secondary"}>Go Back</Button>
                <Button className="w-full">Copy Link</Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
