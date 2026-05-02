import { connectionContent } from "@/content-pack/codex-ready/data/horizons-source/connection";
import { createHorizonFromContentSeed } from "@/data/horizons/content-adapter";

export const connection = createHorizonFromContentSeed(connectionContent);
