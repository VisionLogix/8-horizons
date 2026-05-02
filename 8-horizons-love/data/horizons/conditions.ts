import { conditionsContent } from "@/content-pack/codex-ready/data/horizons-source/conditions";
import { createHorizonFromContentSeed } from "@/data/horizons/content-adapter";

export const conditions = createHorizonFromContentSeed(conditionsContent);
