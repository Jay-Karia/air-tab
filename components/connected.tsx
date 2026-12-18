import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import {
    IconBrandApple,
    IconBrandEdge,
    IconBrandFirefox,
    IconBrandSafari,
    IconBrandWindows,
    IconLinkPlus,
    IconBrandQq,
    IconWorld,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { IconBrandChrome } from "@tabler/icons-react";
import { IconBrandAndroid } from "@tabler/icons-react";
import { Button } from "./ui/button";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { IconExclamationCircle } from "@tabler/icons-react";
import { useAtomValue } from "jotai";
import { connectedDeviceDetailsAtom, magicLinkAtom } from "@/atoms";
import { IconSettingsQuestion } from "@tabler/icons-react";
import { encryptTabData } from "@/lib/util";

type Tab = chrome.tabs.Tab;

const Connected = () => {
    const [currentTab, setCurrentTab] = useState<Tab | null>(null);
    const deviceDetails = useAtomValue(connectedDeviceDetailsAtom);
    const magicLink = useAtomValue(magicLinkAtom);
    const [sendTabBtnText, setSendTabBtnText] = useState("Send Tab");

    async function getCurrentTab() {
        const api = globalThis.browser ?? globalThis.chrome;

        const options = {
            active: true,
            lastFocusedWindow: true,
        };

        const [tab] = await api.tabs.query(options);
        return tab;
    }

    useEffect(() => {
        getCurrentTab().then((tab) => {
            if (tab) setCurrentTab(tab);
        });
    });

    function getBrowserBadge(browserName: string | undefined): React.ReactNode {
        if (!browserName)
            return (
                <Badge variant={"default"} className="">
                    <IconWorld /> Unknown Browser
                </Badge>
            );

        if (browserName.includes("chrome"))
            return (
                <Badge variant={"default"} className="">
                    <IconBrandChrome /> {browserName}
                </Badge>
            );
        else if (browserName.includes("firefox"))
            return (
                <Badge variant={"default"} className="">
                    <IconBrandFirefox /> {browserName}
                </Badge>
            );
        else if (browserName.includes("edge"))
            return (
                <Badge variant={"default"} className="">
                    <IconBrandEdge /> {browserName}
                </Badge>
            );
        else if (browserName.includes("safari"))
            return (
                <Badge variant={"default"} className="">
                    <IconBrandSafari /> {browserName}
                </Badge>
            );
        else
            return (
                <Badge variant={"default"} className="">
                    <IconWorld /> {browserName}
                </Badge>
            );
    }

    function getOsBadge(osName: string | undefined): React.ReactNode {
        if (!osName)
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconSettingsQuestion /> Unknown OS
                </Badge>
            );

        if (osName.includes("android"))
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconBrandAndroid /> {osName}
                </Badge>
            );
        else if (osName.includes("ios"))
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconBrandApple /> {osName}
                </Badge>
            );
        else if (osName.includes("windows"))
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconBrandWindows /> {osName}
                </Badge>
            );
        else if (osName.includes("mac"))
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconBrandApple /> {osName}
                </Badge>
            );
        else if (osName.includes("linux"))
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconBrandQq /> {osName}
                </Badge>
            );
        else
            return (
                <Badge variant={"default"} className="bg-yellow-100">
                    <IconSettingsQuestion /> {osName}
                </Badge>
            );
    }

    async function handleSendTab() {
        const magicLinkUrl = new URL(magicLink);
        const instanceId = magicLinkUrl.searchParams.get("instanceId");
        const key = magicLinkUrl.searchParams.get("key");

        const encryptedTabData = await encryptTabData(key, {
            title: currentTab?.title,
            url: currentTab?.url,
        });

        if (!instanceId) {
            console.error("Instance ID not found in magic link");
            return;
        }

        fetch(`${import.meta.env.WXT_SERVER_BASE_URL}api/send/${instanceId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                payload: encryptedTabData
            }),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setSendTabBtnText("Sent!");
                    setTimeout(() => {
                        setSendTabBtnText("Send Tab");
                    }, 3000);
                }
            })
            .catch((error) => {
                console.error("Error sending tab to server:", error);
                setSendTabBtnText("Error Sending Tab");
                setTimeout(() => {
                    setSendTabBtnText("Send Tab");
                }, 3000);
            });
        setSendTabBtnText("Send Tab");
    }

    return (
        <Empty className="border-none w-full">
            <EmptyHeader className="w-full">
                <EmptyMedia>
                    <IconLinkPlus stroke={1} size={28} />
                </EmptyMedia>
                <EmptyTitle>
                    <h4 className="scroll-m-20 text-[1.15rem] font-semibold tracking-tight">
                        Connected
                    </h4>
                </EmptyTitle>
                <EmptyDescription className="w-full flex justify-center flex-col">
                    <div className="flex gap-4 mt-2 justify-center">
                        {getBrowserBadge(
                            deviceDetails.browser?.toLocaleLowerCase(),
                        )}
                        {getOsBadge(deviceDetails.os?.toLocaleLowerCase())}
                    </div>
                    <div className="mt-8 w-full min-h-28 border-black/70 p-2 flex flex-col">
                        {currentTab ? (
                            <div className="flex w-full flex-col gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Current tab
                                </span>
                                <p className="truncate text-sm font-semibold text-gray-100">
                                    {currentTab.title}
                                </p>
                                <p className="truncate text-xs text-gray-400">
                                    {currentTab.url}
                                </p>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    className="mt-1 w-full bg-green-300"
                                    onClick={() => {
                                        setSendTabBtnText("Sending...");
                                        handleSendTab();
                                    }}
                                >
                                    {sendTabBtnText}
                                    {sendTabBtnText === "Send Tab" && (
                                        <IconArrowNarrowRight size={16} />
                                    )}
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center gap-2">
                                <IconExclamationCircle
                                    size={28}
                                    className="text-red-300"
                                />
                                <span className="text-sm ">
                                    Could not load active tab details.
                                </span>
                            </div>
                        )}
                    </div>
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2"></EmptyContent>
        </Empty>
    );
};

export default Connected;
