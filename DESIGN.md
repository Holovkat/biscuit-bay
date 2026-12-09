# DESIGN.md — Biscuit Bay Visual & Interaction Standard

**Mode:** Yiddiy Impeccable — **Experience**  
**North Star Reference:** `concept-preview.png` (Shared File Space)  
**Token Source of Truth:** `src/styles/tokens.css`, `src/styles/global.css`, `src/scene/SceneDefs.tsx`

Biscuit Bay is a tactile, sunlit-to-starlight Australian coastal gingerbread diorama. The illustration owns the screen; UI chrome adopts the physical grammar of piped royal-icing plaques and warm biscuit borders so every control feels baked into the same world.

---

## 1. Visual World & Color Palette

**Color Strategy:** Drenched storybook illustration with a cohesive coastal-confectionery palette. UI controls sit on warm royal-icing cream pills (`rgba(255, 248, 238, 0.92)`) inked in deep baked-gingerbread brown (`#3B1F0E`) so contrast remains rock-solid across Golden Arvo, Twilight, and Starry Night skies.

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| Baked Gingerbread (Base) | `--biscuit-base` | `#B86B35` | Primary cookie walls, decks, boats, kangaroo silhouettes |
| Baked Gingerbread (Toasted) | `--biscuit-dark` | `#8E4A1F` | Crust edges, eaves, plank shadows, roof trims, borders |
| Baked Gingerbread (Golden) | `--biscuit-light` | `#D48C4F` | Sunlit cookie highlights, biscuit stairs, sandcastles |
| Gingerbread Ink (Primary) | `--ink-primary` | `#3B1F0E` | Primary HUD, drawer, modal, and signboard typography |
| Gingerbread Ink (Secondary) | `--ink-secondary` | `#6B3E21` | Subtitles, metadata captions, secondary labels |
| Royal Icing Cream | `--icing-cream` | `#FFF8EE` | Piped outlines, frosted plaques, HUD pill backgrounds |
| Royal Icing Warm Shade | `--icing-warm` | `#F7E8D0` | Soft icing inner shadows, recessed chips, divider fills |
| Pavlova Meringue White | `--meringue-white` | `#FFFFFF` / `#FFF5E6` | Curling surf crest, bakery pavlova roof, icing snow |
| Pacific Surf Turquoise | `--surf-turquoise` | `#1BA8B8` | Daylight bay water, wave barrel, interactive accents |
| Deep Bay Teal | `--surf-deep` | `#0E6E84` | Deeper foreground water, active badges, accent icons |
| Brown-Sugar Sand | `--sand-gold` | `#E5A95E` | Sunlit beach foreshore |
| Caramel Sand Shade | `--sand-caramel` | `#C9843B` | Beach contours, dunes, rocky headland base |
| Crimson Holly & Patrol Red | `--holly-red` | `#D63333` | Surf club stripes, candy canes, holly berries, esky |
| Surf Patrol Gold | `--patrol-gold` | `#F5C43B` | Lifesaving flags, club stripes, golden badges |
| Fairy-Light Amber | `--fairy-amber` | `#FFD166` | Draped fairy bulbs, cozy interior window glow, focus halo |
| Gum-Leaf Eucalyptus | `--gum-leaf` | `#4A7C59` | Flowering gum canopy, wreath leaves, coastal scrub |
| Eucalyptus Shadow | `--gum-deep` | `#2F5940` | Foliage depth, shaded treehouse branches |
| Twilight Coral | `--twilight-coral` | `#F27D63` | Sunset horizon glow, warm sky transitions |
| Southern Cross Indigo | `--night-indigo` | `#131A3A` | Upper twilight sky, Starry Night vault, fireworks backdrop |

---

## 2. Typography & Contrast

- **Display & Signboards (`--font-display`):** `'Fraunces', Georgia, 'Times New Roman', serif` — warm soft-serif character for the Biscuit Bay wordmark, gingerbread signboards, drawer headings, and modal titles.
- **UI & Storytelling (`--font-sans`):** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` — crisp, geometric readability for floating HUD pills, badges, ingredient tags, lore copy, and controls.
- **Contrast Floor (Non-Negotiable):**
  - Every readable text element on HUD pills, drawers, modals, badges, and buttons MUST meet or exceed **WCAG AA 4.5:1** (`>= 3:1` for large bold display >= 24px and UI borders/icons).
  - Standard cream pill (`#3B1F0E` on `rgba(255, 248, 238, 0.92)`) exceeds **12:1** contrast regardless of sky behind it.
  - Active/accent pills (e.g., `#FFF8EE` on `#8E4A1F` or `#0E6E84` or `#B52323`) must preserve `>= 4.5:1` contrast. Never place pale amber or cream text directly over bright arvo sky without an opaque or 90%+ frosted backing pill.

---

## 3. Layout, Viewport & Responsive Rules

- **Full-Viewport Stage:** The application locks cleanly to `width: 100vw; height: 100dvh; overflow: hidden;` on `html, body, #root`. Zero unwanted vertical scrollbars on desktop (`1440×900`) and zero document-level horizontal overflow on mobile (`390×844`).
- **Desktop (`1440×900` reference):**
  - The `1600×900` interactive SVG fits 100% horizontally inside the viewport (`preserveAspectRatio="xMidYMid meet"` with `overflow="visible"` sky/water vertical bleed matched to the active `timeOfDay` backdrop) so **every single landmark and critter across `x: 0..1600`** is completely visible and unclipped on `1440×900` with zero letterbox bars.
- **Mobile (`390×844` reference):**
  - The village renders inside a dedicated internal horizontal pan container (`.village-pan-viewport`, `overflow-x: auto; overflow-y: hidden; touch-action: pan-x;`) at generous height (`100dvh`, stage width `~1080px`) so every landmark remains richly detailed and comfortably tappable (`>= 44×44px` hit target).
  - On mount, mobile centers on the heart of Biscuit Bay (Bakery, Lighthouse, Kangaroos, Surf Club edge). Selecting any spot from the Passport or arrow-key tour smoothly scrolls that spot's `focusPoint.x` to the horizontal center of the viewport.
- **Floating HUD Budget:**
  - Floating HUD chrome stays anchored cleanly to the top and bottom viewport edges using safe-area padding (`12px`–`16px`).
  - Combined top + bottom HUD height must NEVER exceed **~15% of viewport height** (`<= 135px` total at `900px` desktop height, compact stacked/scrollable pill rows at `390×844`).
  - HUD pills must NEVER clip off-screen, truncate labels mid-word, or collide with one another at `1440×900` or `390×844`.
- **Drawers & Modals:**
  - `LandmarkDrawer` slides in cleanly (right sheet on desktop `max-width: 390px`; bottom sheet on mobile `max-height: 62dvh` with internal scroll) without trapping or clipping buttons.
  - `PassportModal` and `WorkstreamsModal` center cleanly with a warm dark-indigo scrim (`rgba(19, 26, 58, 0.56)`), explicit Close button, backdrop-click dismiss, and `Escape` key dismiss.

---

## 4. Shared Stage Coordinate & SVG Craft Rules (`viewBox="0 0 1600 900"`)

All visual layers share one coordinate space (`0..1600` × `0..900`) and pull shared textures and shading from `src/scene/SceneDefs.tsx`:

- **Layer 0 (`SkyAndStars`):** Sky vault `y: -180..480` (with upward bleed for taller aspect ratios), sun/sunset/Southern Cross stars.
- **Layer 1 (`CoastBackdrop`):** Rocky headland (`x: 520..1260, y: 220..520`), brown-sugar sand beach (`x: 0..1080, y: 500..760`), foreground Pacific bay (`y: 630..1120` with downward bleed).
- **Layer 2 (Headland Landmarks):** `GingerbreadLighthouse` (`x: 740..940, y: 12..295`), `KoalaTreehouse` (`x: 1180..1600, y: 0..590`), `BarbiePavilion` (`x: 960..1410, y: 315..565`).
- **Layer 3 (Beachfront Landmarks):** `SurfClub` (`x: 115..545, y: 255..565`), `PavlovaBakery` (`x: 525..915, y: 265..580`), `TinniePier` (`x: 895..1545, y: 550..815`).
- **Layer 4 (`PavlovaWaves` & `FairyLights`):** Left curling meringue wave (`x: 0..420, y: 515..880`) and draped fairy light strands connecting eaves, headland, pavilion, treehouse, and jetty.
- **Layer 5 (`AussieCharacters`):** `santa` (`x: 145..395, y: 590..835`), `kangaroos` (`x: 565..885, y: 540..700`), `kookaburra` (`x: 1225..1355, y: 65..175`), `wombat` (`x: 1400..1535, y: 495..595`).
- **Layer 6 (`IcingSnowCanvas`):** Non-interactive HTML5 canvas overlay (`pointer-events: none`) for powdered icing-sugar snow, twilight sparkles, and Southern Cross fireworks.
- **Layer 7 (UI Chrome):** `VillageHud`, `LandmarkDrawer`, `PassportModal`, `WorkstreamsModal`.

**Mandatory SVG Craft Standards:**
- Every baked structure uses `#gingerbread-base`, `#gingerbread-dark`, or `#gingerbread-light` gradients paired with piped `#FFF8EE` / `#icing-cream` royal-icing strokes (`strokeLinecap="round"`, `strokeLinejoin="round"`), raised `#icing-shadow`, and subtle `#biscuit-grain` warmth.
- Interior windows glow warmly via `#window-warm-glow` and `#warm-glow` (strongest in `twilight` and `night`, sunlit warm in `arvo`).
- Grounded elements cast soft contact shadows (`#soft-shadow`) onto sand, rock, or water so nothing floats disconnected.

---

## 5. Interactive Craft & Accessibility

- Every interactive landmark (`6`) and critter (`4`) renders as a focusable SVG `<g>` with:
  - `role="button"`
  - `tabIndex={0}`
  - Descriptive `aria-label` (including name and discovered state)
  - `aria-pressed={isSelected}`
  - Keyboard activation on `Enter` and `Space`
  - Shared `.village-spot` class delivering smooth hover elevation/glow (`#landmark-hover-glow`) and an unmistakable `:focus-visible` royal-icing/amber focus outline.
- Global keyboard shortcuts (when focus is not inside a text input):
  - `Escape` closes the open modal or landmark drawer.
  - `ArrowRight` / `ArrowLeft` steps through the 10-spot Village Tour when a drawer is open (or starts the tour).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` pauses decorative CSS animations (waves, swaying lights, bouncing loops, steaming loops) and switches canvas snow/fireworks to calm static or low-rate sparkles while keeping all state transitions crisp and functional.

---

## 6. Anti-Patterns & Design-Score Deductions

During `yiddiy:design-score` evaluation, deduct points from 10 whenever any of the following defects occur:

| Defect | Suggested Deduction | Why It Fails Biscuit Bay |
|---|---|---|
| Clipped, truncated, or overlapping HUD pills (`1440×900` or `390×844`) | `-2` | Violates Experience HUD compactness and visual polish |
| Flat, un-shaded SVG rectangles lacking biscuit/icing craft | `-2` | Breaks the tactile baked-gingerbread visual world |
| Low-contrast text on translucent pills/drawers (`< 4.5:1`) | `-2` | Fails WCAG AA legibility across changing skies |
| Document-level horizontal overflow or unwanted vertical scrollbars | `-2` | Breaks full-viewport diorama framing |
| Un-dismissible drawer or modal (missing close/Escape/backdrop) | `-2` | Traps visitors and blocks scene exploration |
| Console errors, uncaught exceptions, or broken AudioContext calls | `-3` | Ship-blocking runtime defect |
| Missing hover/focus indicator or keyboard accessibility on spots | `-1` | Breaks interactive affordance & keyboard exploration |
| HUD obscuring key landmarks (`> 15%` combined height) | `-1` | Competes with the village hero |
