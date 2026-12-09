# Design Gold Standard — Biscuit Bay (Provisional)

Calibration record for `yiddiy:design-score`. It does not change design authority; the documents below keep their order.

> **Status: Provisional (pending owner UAT).** Initial anchors are derived from `DESIGN.md`, `PRODUCT.md`, and the approved concept north star (`concept-preview.png`). Update scores and reference notes once the owner completes UAT.

## Authority read by the score

1. `PRODUCT.md` — Biscuit Bay product truth, interactive spots, and acceptance flows
2. `DESIGN.md` — Visual world, palette, typography, contrast floor, layout rules, and anti-pattern deductions
3. `src/styles/tokens.css`, `src/styles/global.css`, `src/scene/SceneDefs.tsx` — Shared design tokens, pill styles, and SVG craft primitives
4. `src/components/VillageStage.tsx` & `src/components/VillageHud.tsx` — Viewport framing and floating chrome implementation

## Reference screen (10/10 — Provisional)

| Form factor | Screen | Score | Why it is the reference |
|---|---|---|---|
| Web (Desktop `1440×900`) | Initial Twilight Village | 10 (provisional) | Full-bleed sunlit-to-twilight Biscuit Bay coastal diorama matching `concept-preview.png` warmth and depth; all 6 landmarks and 4 critters visible with crisp biscuit shading, piped royal icing, glowing windows, draped fairy lights, and compact floating cream pills (`<= 15%` height, `>= 4.5:1` contrast, zero clipping). |
| Mobile (`390×844`) | Initial Twilight Village (Pan Stage) | 10 (provisional) | Full-height (`100dvh`) coastal scene centered cleanly on the village heart with smooth internal horizontal pan, zero page overflow, generous touch targets, and clean non-colliding top/bottom royal-icing HUD pills. |

## Target Surfaces Audited by `design-score`

Every scoring run captures and evaluates four core interactive states on Desktop (`1440×900`) and Mobile (`390×844`):

1. **Initial Twilight Village** — Default load framing, sky gradient, SVG biscuit/icing craft, HUD compactness and contrast.
2. **Landmark Drawer Open** — Selecting a landmark (e.g., `Surf Life Saving Club` or `Pavlova & Lamington Bakery`): drawer readability, ingredient chips, action button trigger, visual highlight on selected landmark, unobstructed dismissal.
3. **Night + Snow + Fireworks** — Starry Night Southern Cross sky, Cape Cinnamon Lighthouse golden beam sweep, toggleable icing-sugar snow canvas, Lolly/Chase fairy lights, and Southern Cross Christmas Fireworks celebration.
4. **Passport / Workstreams Modal** — Clean centered cream-icing modal dialog over dimmed scrim, progress badges (`0/6 Landmarks · 0/4 Critters` -> `10/10`), agent ownership cards, crisp contrast, clean Close + `Escape` dismissal.

## Calibration anchors (Provisional)

| Screen | Form factor | Score | Deductions (provisional calibration criteria) |
|---|---|---|---|
| Initial Twilight Village | Web / Mobile | 8 | `-2` if any HUD pill wraps awkwardly, clips text, or overlaps neighboring controls. |
| Initial Twilight Village | Web | 7 | `-2` flat/un-shaded placeholder geometry lacking piped icing and biscuit texture; `-1` HUD occupying `> 15%` viewport height. |
| Landmark Drawer Open | Mobile | 8 | `-2` if bottom drawer obscures its own close/action button or introduces document-level horizontal overflow. |
| Night + Snow + Fireworks | Both | 7 | `-2` low-contrast text on translucent badges against dark/bright regions; `-1` lighthouse beam or snow canvas missing/invisible. |
| Any surface | Both | `<= 6` | `-3` any browser console error, unhandled rejection, or Web Audio crash on click/toggle. |

## Capture

- **Desktop size:** `1440×900` (Playwright Chromium, `deviceScaleFactor: 2` or `1`, matching `plan.md` J1–J4)
- **Phone size:** `390×844` (Playwright mobile viewport, touch enabled, matching `plan.md` J1–J4)
- **Web surface:** Local production build served via `npm run build && npx vite preview --port 4173 --strictPort` at `http://127.0.0.1:4173/` (verified clean console and DOM title `Biscuit Bay — Australian Christmas Gingerbread Village`)
- **Native surface:** Not applicable (web-only Vite + React 19 application)
- **Screen inventory source:** `src/App.tsx` (single Experience-mode stage with state-driven overlays: `VillageStage`, `VillageHud`, `LandmarkDrawer`, `PassportModal`, `WorkstreamsModal`)

## History

- 2026-12-09: Provisional gold-standard record created by Village Architect (`TASK-1`), anchored to `DESIGN.md` and `concept-preview.png`, pending independent AAT scoring (`TASK-7`) and owner UAT.
