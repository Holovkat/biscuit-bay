# Biscuit Bay — Australian Christmas Gingerbread Village

**Live Demo:** [https://biscuit-bay.vercel.app](https://biscuit-bay.vercel.app)

An interactive sunlit-to-starlight Australian summer Christmas gingerbread village built for **Guildmas Stop O** (`Gingerbread Village`). Instead of snowbound winter cottages, visitors step straight into a coastal Aussie cove crafted from baked gingerbread, piped royal icing, pavlova meringue surf, and brown-sugar sand.

## Highlights

- **Three Coastal Skies (`Arvo` · `Twilight` · `Night`):** Shift seamlessly from golden summer afternoon through warm coral twilight into a starry Southern Cross night with glowing interiors and sweeping lighthouse beams.
- **Six Interactive Gingerbread Landmarks:**
  - **Biscuit Bay Surf Life Saving Club** — ring the patrol bell and wave the red-and-gold candy-cane flags.
  - **Pavlova & Lamington Bakery** — puff vanilla meringue steam and slide a fresh strawberry pavlova onto the counter.
  - **Candy-Cane Jetty & Tinnie Boat** — rock Uncle Baz's gingerbread tinnie and bob the peppermint buoy.
  - **Cape Cinnamon Lighthouse** — sweep a golden amber beacon across the bay with a distant harbour foghorn pulse.
  - **Christmas Barbie & Esky Pavilion** — flip sizzling Christmas prawns under fairy-lit eaves.
  - **Eucalyptus Koala Treehouse** — wake the snoozing Santa-hat koala and shake crimson gum blossoms.
- **Four Cheeky Aussie Critters:** Surfing Gingerbread Santa, Six White Boomers beach kangaroos, a laughing gum-tree kookaburra, and a star-nibbling Christmas wombat.
- **Atmospheric Controls & Village Passport:** Toggle powdered icing-sugar snow, cycle fairy lights (`Warm` · `Chase` · `Lolly`), enable pure synthesized Web Audio coastal surf & festive chimes (muted by default), and collect all 10 royal-icing stamps to unlock the **Southern Cross Christmas Fireworks** finale.
- **Full Keyboard & Responsive Support:** Desktop (`1440×900`) full-bleed diorama, mobile (`390×844`) smooth horizontal touch-pan stage with auto-centering, `Tab`/`Enter`/`Space`/`ArrowLeft`/`ArrowRight`/`Escape` navigation, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

### Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Built with Factory Workstreams & Yiddiy

Biscuit Bay was designed, built in parallel, and verified using **Factory Workstreams** and **Yiddiy** (`Impeccable` Experience mode, `AAT`, and `design-score`):

| Track | Scope |
|---|---|
| `TASK-1` Village Architect | `PRODUCT.md`, `DESIGN.md`, `docs/DESIGN_GOLD_STANDARD.md`, shared tokens, TypeScript contracts, SVG `<defs>`, and responsive stage shell |
| `TASK-2` Coast & Atmosphere | Arvo/Twilight/Night skies, Southern Cross stars, caramel headland, brown-sugar beach, pavlova waves, draped fairy lights, and icing-snow + fireworks canvas |
| `TASK-3` Beachfront Landmarks | Surf Life Saving Club, Pavlova & Lamington Bakery, and Candy-Cane Jetty & Tinnie Boat |
| `TASK-4` Headland Landmarks | Cape Cinnamon Lighthouse, Christmas Barbie & Esky Pavilion, and Eucalyptus Koala Treehouse |
| `TASK-5` Characters, Audio & UI | Surfing Santa, Beach Kangaroos, Kookaburra, Wombat, Web Audio synthesizer, floating royal-icing HUD, story drawer, Passport & Workstreams modals |
| `TASK-6` Integration & Craft Pass | Full-scene visual integration, click-actionability hardening, WCAG AA contrast & craft-floor polish across desktop and mobile |
| `TASK-7` Independent AAT & Score | Independent Playwright journeys and Yiddiy `design-score` audit against `DESIGN.md` |

## Tech Stack

- **Vite 6** + **React 19** + **TypeScript 5.8** (strict mode)
- **Layered Interactive SVG (`1600×900`)** with shared baked-biscuit filters, gradients, and royal-icing strokes
- **HTML5 Canvas** atmospheric overlay (`IcingSnowCanvas`)
- **Web Audio API** zero-asset soundscape synthesizer (`src/utils/audio.ts`)
- **Lucide React** icons + `Fraunces` & `Plus Jakarta Sans` typography
