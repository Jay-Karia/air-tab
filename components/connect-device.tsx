import React from "react";
import { Button } from "./ui/button";
import QRCode from "react-qr-code";

const ConnectDevice = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <h4 className="scroll-m-20 text-lg font-semibold tracking-tight">
                Magic Link Generated
            </h4>
            <br />
            <div
                className="qr-code-container"
                style={{ background: "white", padding: "5px" }}
            >
                <QRCode value="http://localhost:3000" size={128} />
            </div>
            <p className="text-sm text-muted-foreground">or</p>
            <div>
                <Button className="w-full">
                    Copy Link
                </Button>
            </div>
        </div>
    );
};

export default ConnectDevice;
