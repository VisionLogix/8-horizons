# 8 Horizons of Love — Codex Content Pack

This package contains the full updated source content for the **8 Horizons of Love** web app, extracted and normalized from the latest document.

Use `codex-prompt-load-full-content.md` as the next prompt in Codex after your data-architecture refactor is complete.

## Recommended use

1. Finish the app-shell/data-refactor prompt.
2. Add this package to the repo or attach it to Codex.
3. Paste the contents of `codex-prompt-load-full-content.md` into Codex.
4. Ask Codex to import the real content while preserving the current UI.

## Contents

- `source-markdown/` — human-readable source sections.
- `horizons-content-pack.json` — complete structured JSON pack.
- `codex-ready/data/horizons-source/` — TypeScript source-content modules.
- `codex-ready/types/horizon-content-seed.ts` — minimal seed type for the TS source modules.

## Notes

The TS modules are intentionally named `horizons-source` rather than assuming your final app type shape. This gives Codex flexibility to map the full content into the actual `Horizon` type your app currently uses.

The content is still a work in progress, and this package preserves more material than the app should show in previews. Use preview fields on cards and full content on detail pages.