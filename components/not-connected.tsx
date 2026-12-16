import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { IconPlugConnectedX } from "@tabler/icons-react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { magicLinkAtom, pageAtom, pairingStateAtom, startSearchingAtom } from "@/atoms";

const NotConnected = () => {
    const setCurrentPage = useSetAtom(pageAtom);
    const [, setStaredSearching] = useAtom(startSearchingAtom);
    const magicLink = useAtomValue(magicLinkAtom);
    const pairingState = useAtomValue(pairingStateAtom)

    function handleConnectButtonClick() {
        setCurrentPage("connect-device");
        setStaredSearching(true);
    }

    useEffect(() => {
        if (magicLink && magicLink.length > 0 && pairingState !== "connected") setStaredSearching(true);
    });

    return (
        <Empty className="border-none mt-2 ">
            <EmptyHeader>
                <EmptyMedia>
                    <IconPlugConnectedX stroke={1} size={28} />
                </EmptyMedia>
                <EmptyTitle>
                    <h4 className="scroll-m-20 text-[1.15rem] font-semibold tracking-tight">
                        Not Connected
                    </h4>
                </EmptyTitle>
                <EmptyDescription>
                    <p className="leading-7 not-first:mt-6">
                        No device is currently connected.
                    </p>
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
                <Button onClick={handleConnectButtonClick}>Connect</Button>
            </EmptyContent>
        </Empty>
    );
};

export default NotConnected;
