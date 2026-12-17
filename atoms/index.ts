import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import type { DeviceDetails, Page, PairingState } from "@/types";

export const pageAtom = atomWithStorage<Page>("currentPage", "main");

export const magicLinkAtom = atomWithStorage<string>(
    "magicLink",
    "",
    undefined,
    {
        getOnInit: true,
    },
);

export const pairingStateAtom = atomWithStorage<PairingState>(
    "pairingState",
    "not-connected",
);

export const startSearchingAtom = atom(false);

export const connectedDeviceDetailsAtom = atomWithStorage<DeviceDetails>(
    "connectedDeviceDetails",
    {
        browser: undefined,
        os: undefined,
    },
);
