import "./App.css";
import blackAndWhiteLogo from "../../assets/logo-bnw.png";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import NoDeviceConnected from "@/components/no-device";
import { IconBrandGithubFilled } from "@tabler/icons-react";
import { IconBookFilled } from "@tabler/icons-react";
import { IconCopyFilled, IconEyeFilled, IconEyeOff } from "@tabler/icons-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import ConnectDevice from "@/components/connect-device";

function App() {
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
                    {/* <NoDeviceConnected /> */}
                    <ConnectDevice />
                </div>
            </CardFooter>
            <div className="bottom-container">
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
        </Card>
    );
}

export default App;
