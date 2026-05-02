# Codex Prompt: Load the Full 8 Horizons of Love Content Pack

Use the content files I am providing in this package as the canonical source for the real Horizon content.

Context:
- The app is a Next.js App Router + TypeScript + Tailwind web app.
- We already refactored the content architecture so each horizon can live in its own file.
- The current app may still have placeholder horizon content.
- The goal now is to load the real full content without redesigning the UI.

Files included:
- `source-markdown/00-introduction-paused-unpaused.md`
- `source-markdown/01-awareness.md` through `source-markdown/08-conditions.md`
- `horizons-content-pack.json`
- `codex-ready/data/horizons-source/*.ts`
- `codex-ready/types/horizon-content-seed.ts`

Task:
1. Use the source markdown files as the canonical content.
2. Preserve the existing app structure, routes, styling, and helper functions.
3. Replace placeholder horizon data with real content from the package.
4. If the current `Horizon` type is too narrow, extend it rather than discarding content.
5. Preserve the full source content for each horizon in a `sourceMarkdown` or `fullContent` field, even if not every part is rendered immediately.
6. Keep concise preview fields for cards and dashboards:
   - `summary`
   - `essence`
   - `keyFactors`
   - `keyQuestions`
   - `keyPractices`
   - `signsOfNeglect`
7. Render full content on horizon detail pages using accordions, sections, or a markdown renderer.
8. Do not dump huge blocks of text onto cards or dashboards. Cards should use previews; detail pages can show more.
9. Clean obvious formatting issues as you import:
   - remove accidental HTML entities like `&nbsp;`
   - fix obvious mojibake such as `â€™` to `’`
   - add spacing between practice titles and descriptions where the source text has run-on text
10. Do not invent new theory or rewrite the framework. Normalize and structure the content, but preserve the user’s conceptual language.

Recommended implementation:
- Place the horizon files in `/data/horizons/` if that is the existing location.
- Alternatively, import from `/data/horizons-source/` and map into the app’s existing `/data/horizons.ts` exports.
- Keep helper functions working:
  - `getHorizonBySlug`
  - `getHorizonById`
  - `getRelatedHorizons`
  - `getHorizonsByQuadrant`

After loading the content, run the app and fix all TypeScript/rendering errors.

Acceptance criteria:
- `/horizons` renders all 8 horizons with real content previews.
- `/horizons/connection` and all other horizon detail pages render the real content.
- Home dashboard still works.
- No TypeScript errors.
- No broken imports.
- The app remains visually polished and readable.