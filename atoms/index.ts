import { atomWithStorage } from 'jotai/utils'
import type { Page } from "@/types";

export const pageAtom = atomWithStorage<Page>("currentPage", "main");

export const magicLinkAtom = atomWithStorage<string>("magicLink", "", undefined, {
	getOnInit: true,
});
