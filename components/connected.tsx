import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { IconLinkPlus, IconWorld } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { IconBrandChrome } from "@tabler/icons-react";
import { IconBrandAndroid } from "@tabler/icons-react";
import { Button } from "./ui/button";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { IconExclamationCircle } from "@tabler/icons-react";

type Tab = chrome.tabs.Tab;

const Connected = () => {
    const [currentTab, setCurrentTab] = useState<Tab | null>(null);

    async function getCurrentTab() {
        const options = {
            active: true,
            lastFocusedWindow: true,
        };

        const [tab] = await chrome.tabs.query(options);
        return tab;
    }

    useEffect(() => {
        getCurrentTab().then((tab) => {
            if (tab) setCurrentTab(tab);
        });
    });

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
                        <Badge variant={"default"} className="">
                            <IconBrandChrome /> Chrome
                        </Badge>
                        <Badge variant={"destructive"} className="bg-yellow-100">
                            <IconBrandAndroid /> Android
                        </Badge>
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
                                >
                                    Send Tab <IconArrowNarrowRight size={16} />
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
