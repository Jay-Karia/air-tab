import { atomWithStorage } from 'jotai/utils'
import type { page } from "@/types";

export const pageAtom = atomWithStorage<page>("currentPage", "main");
