import { containerContent } from "@/content-pack/codex-ready/data/horizons-source/container";
import { createHorizonFromContentSeed } from "@/data/horizons/content-adapter";

export const container = createHorizonFromContentSeed(containerContent);
