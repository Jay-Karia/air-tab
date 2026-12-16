import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { IconPlugConnectedX } from "@tabler/icons-react";

const Connected = () => {
    return (
        <Empty className="border-none mt-2 ">
            <EmptyHeader>
                <EmptyMedia>
                    <IconPlugConnectedX stroke={1} size={28} />
                </EmptyMedia>
                <EmptyTitle>
                    <h4 className="scroll-m-20 text-[1.15rem] font-semibold tracking-tight">
                        Connected
                    </h4>
                </EmptyTitle>
                <EmptyDescription>
                    <p className="leading-7 not-first:mt-6">Device:</p>
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">

            </EmptyContent>
        </Empty>
    );
};

export default Connected;
