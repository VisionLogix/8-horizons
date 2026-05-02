import { embodimentContent } from "@/content-pack/codex-ready/data/horizons-source/embodiment";
import { createHorizonFromContentSeed } from "@/data/horizons/content-adapter";

export const embodiment = createHorizonFromContentSeed(embodimentContent);
