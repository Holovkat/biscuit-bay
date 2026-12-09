import type {
  CritterId,
  LandmarkId,
  VillageSpotId,
  VillageSpotMeta,
  WorkstreamAgentCredit,
} from '../types/village';

export const LANDMARK_IDS: LandmarkId[] = [
  'surfclub',
  'bakery',
  'jetty',
  'lighthouse',
  'barbie',
  'treehouse',
];

export const CRITTER_IDS: CritterId[] = [
  'santa',
  'kangaroos',
  'kookaburra',
  'wombat',
];

export const ALL_SPOT_IDS: VillageSpotId[] = [...LANDMARK_IDS, ...CRITTER_IDS];

export const VILLAGE_SPOTS: Record<VillageSpotId, VillageSpotMeta> = {
  surfclub: {
    id: 'surfclub',
    kind: 'landmark',
    name: 'Biscuit Bay Surf Life Saving Club',
    subtitle: 'Between the red-and-gold candy flags since 1928',
    actionLabel: 'Ring Patrol Bell',
    actionFeedback: 'CLANG-CLANG! Red-and-gold candy flags snapped briskly in the sea breeze.',
    ingredients: [
      'Molasses gingerbread clapboards',
      'Crimson & patrol-gold sugar stripes',
      'Piped royal-icing scallop roof',
      'Peppermint flagpole & butterscotch surfboard',
    ],
    story:
      'Every Christmas morning, the Nippers of Biscuit Bay plant their candy-cane flags along the brown-sugar foreshore and keep watch for overly ambitious uncles riding inflatable flamingos past the meringue break.',
    aussieFact:
      'Australian surf lifesavers have volunteered on beaches since 1907 — their iconic red-and-yellow flags mark the safest place to swim all summer.',
    builtBy: 'Beachfront Landmarks Agent (TASK-3)',
    focusPoint: { x: 330, y: 420 },
  },
  bakery: {
    id: 'bakery',
    kind: 'landmark',
    name: 'Pavlova & Lamington Bakery',
    subtitle: 'Crisp meringue roof, marshmallow heart, zero soggy bottoms',
    actionLabel: 'Fresh Pav Out of the Oven',
    actionFeedback: 'POOF! Warm vanilla steam rises as a jewel-topped strawberry pavlova hits the counter.',
    ingredients: [
      'Torched pavlova meringue roof peaks',
      'Glazed ruby strawberries & spearmint leaves',
      'Coconut-dusted dark chocolate lamingtons',
      'Candy-stripe awning & piped biscuit walls',
    ],
    story:
      'Biscuit Bay’s pride and joy smells of toasted vanilla bean and roasted coconut from three headlands away. Queue early on Christmas Eve — the passionfruit pavlovas sell out faster than cold prawns.',
    aussieFact:
      'Pavlova topped with summer berries, kiwi, and passionfruit is the undisputed centrepiece of the Aussie Christmas lunch table — right beside square chocolate-and-coconut lamingtons.',
    builtBy: 'Beachfront Landmarks Agent (TASK-3)',
    focusPoint: { x: 720, y: 430 },
  },
  jetty: {
    id: 'jetty',
    kind: 'landmark',
    name: 'Candy-Cane Jetty & Tinnie Boat',
    subtitle: 'Cinnamon-stick planks moored over turquoise shallows',
    actionLabel: 'Rock the Tinnie',
    actionFeedback: 'SPLISH! The gingerbread tinnie bobs cheerfully while the peppermint buoy chimes.',
    ingredients: [
      'Cinnamon-quill pilings & toasted biscuit decking',
      'Royal-icing mooring ropes & snow caps',
      'Gingerbread tinnie hull with liquorice outboard',
      'Floating peppermint-swirl channel buoy',
    ],
    story:
      'Tied up with thick royal-icing half-hitches, Uncle Baz’s gingerbread tinnie is already loaded with handlines and a spare bucket of icing-sugar bait for the Boxing Day flathead run.',
    aussieFact:
      'A "tinnie" (small aluminium dinghy) is a staple of coastal Australian summers — perfect for exploring calm bays, creeks, and fishing off the local jetty.',
    builtBy: 'Beachfront Landmarks Agent (TASK-3)',
    focusPoint: { x: 1220, y: 690 },
  },
  lighthouse: {
    id: 'lighthouse',
    kind: 'landmark',
    name: 'Cape Cinnamon Lighthouse',
    subtitle: 'Guiding Santa’s sleigh and late-night prawns safe to shore',
    actionLabel: 'Sweep Golden Beacon',
    actionFeedback: 'WHOOOSH! A warm amber beacon sweeps across Biscuit Bay with a gentle harbour horn.',
    ingredients: [
      'Red-and-cream candy-striped biscuit tower',
      'Spun-sugar lantern cupola',
      'Honeycomb caramel headland boulders',
      'Piped royal-icing cliffside fence',
    ],
    story:
      'Perched high atop Cape Cinnamon’s caramel cliffs, the lighthouse switches from daytime beach-watch to a sweeping golden starlight beam the moment twilight spills across the Pacific.',
    aussieFact:
      'Australia’s coastline is dotted with historic white-and-red heritage lighthouses like Cape Byron and Hornby Light, famous for dramatic summer twilight vistas.',
    builtBy: 'Headland Landmarks Agent (TASK-4)',
    focusPoint: { x: 840, y: 165 },
  },
  barbie: {
    id: 'barbie',
    kind: 'landmark',
    name: 'Christmas Barbie & Esky Pavilion',
    subtitle: 'Prawns on the hotplate, cold drinks in the red esky',
    actionLabel: 'Flip the Christmas Prawns',
    actionFeedback: 'SIZZLE! Garlic-ginger prawns flip on the grill as savoury steam drifts under the fairy lights.',
    ingredients: [
      'Red icing-tiled biscuit pavilion roof',
      'Peppermint candy-cane verandah posts',
      'Gingham fondant picnic cloth & caramel grill',
      'Cherry-red royal-icing esky chilled with sugar ice',
    ],
    story:
      'Forget heavy roast chestnuts — under the fairy-lit pavilion eaves, tongs are clicking in double time, the red esky is packed to the brim, and someone has just claimed the shaded bench.',
    aussieFact:
      'An Aussie Christmas feast commonly happens outdoors around a sizzling barbecue ("barbie") with seafood, salads, and drinks kept frosty in a portable cooler ("esky").',
    builtBy: 'Headland Landmarks Agent (TASK-4)',
    focusPoint: { x: 1185, y: 445 },
  },
  treehouse: {
    id: 'treehouse',
    kind: 'landmark',
    name: 'Eucalyptus Koala Treehouse',
    subtitle: 'High in the crimson-flowering gum, snooze mode engaged',
    actionLabel: 'Wake Snoozing Koala',
    actionFeedback: 'YAWN! The Santa-hat koala waves sleepily as golden wattle and gum blossoms flutter down.',
    ingredients: [
      'Spiced gingerbread eucalyptus trunk & boughs',
      'Crimson gum-blossom piping & sage-fondant leaves',
      'Biscuit balcony with cinnamon rung ladder',
      'Fluffy icing-dusted koala in a cherry Santa cap',
    ],
    story:
      'Tucked up among fragrant flowering red gums, Biscuit Bay’s sleepiest resident has strung fairy lights around his balcony — then promptly nodded off after one too many eucalyptus drops.',
    aussieFact:
      'Koalas sleep up to 18–20 hours a day in eucalyptus trees, and in December many Australian flowering gums burst into vivid crimson-red blossoms just in time for Christmas.',
    builtBy: 'Headland Landmarks Agent (TASK-4)',
    focusPoint: { x: 1415, y: 310 },
  },
  santa: {
    id: 'santa',
    kind: 'critter',
    name: 'Surfing Gingerbread Santa',
    subtitle: 'Shredding a six-foot pavlova barrel in hibiscus boardies',
    actionLabel: 'Hang Ten, Santa!',
    actionFeedback: 'G’DAY, HO HO HO! Santa carves a crisp spray of whipped meringue foam.',
    ingredients: [
      'Golden spiced gingerbread surfer',
      'Teal hibiscus-iced boardshorts & liquorice sunnies',
      'Whipped royal-icing beard & pom-pom cap',
      'Peppermint candy-striped shortboard',
    ],
    story:
      'Why climb down chimneys in 32-degree heat when there’s a clean offshore swell rolling into Biscuit Bay? Santa waxes his peppermint board with buttercream and drops straight into the pavlova curl.',
    aussieFact:
      'At Sydney’s Bondi Beach and coasts nationwide, hundreds of locals hit the waves on Christmas morning wearing Santa hats and festive boardshorts.',
    builtBy: 'Characters, Audio & UI Agent (TASK-5)',
    focusPoint: { x: 265, y: 715 },
  },
  kangaroos: {
    id: 'kangaroos',
    kind: 'critter',
    name: 'Six White Boomers — Beach Kangaroos',
    subtitle: 'Turbo-charged sleigh team bounding across brown-sugar sand',
    actionLabel: 'Hop Down the Beach',
    actionFeedback: 'BOING-BOING! Mother roo and joey bound joyfully over the gingerbread sandcastle.',
    ingredients: [
      'Crisp cinnamon-spiced biscuit silhouettes',
      'Double-piped royal-icing outline trim',
      'Candy-striped knitted scarf & mini Santa hats',
      'Brown-sugar sparkle sand footprints',
    ],
    story:
      'Reindeer overheat south of the Tropic of Capricorn, so Biscuit Bay’s beach kangaroos cheerfully take over sleigh duty — stopping only to admire the piped sandcastle on the foreshore.',
    aussieFact:
      'Australian Christmas carols famously replace snowy reindeer with "six white boomers" (large kangaroos) pulling Santa’s sleigh across the scorching sunburnt plains.',
    builtBy: 'Characters, Audio & UI Agent (TASK-5)',
    focusPoint: { x: 725, y: 625 },
  },
  kookaburra: {
    id: 'kookaburra',
    kind: 'critter',
    name: 'Cheeky Gum-Tree Kookaburra',
    subtitle: 'Best seat in the bay — and eyeing off the BBQ snags',
    actionLabel: 'Hear the Kookaburra Laugh',
    actionFeedback: 'KOO-KOO-KAA-KAA! The kookaburra chuckles merrily from the crimson gum branch.',
    ingredients: [
      'Layered cocoa & biscuit feather piping',
      'Sky-blue icing wing flecks',
      'Caramel-almond beak & toasted berry eyes',
      'Perched high on a flowering gum bough',
    ],
    story:
      'Don’t turn your back on the Christmas BBQ for even five seconds. This feathered comedian knows the exact sound of a snag hitting the hotplate and laughs loudly whenever someone drops a lamington.',
    aussieFact:
      'The laughing kookaburra’s unmistakable territorial chorus rings out at dawn and twilight across eastern Australia — the true soundtrack of an Aussie summer evening.',
    builtBy: 'Characters, Audio & UI Agent (TASK-5)',
    focusPoint: { x: 1290, y: 120 },
  },
  wombat: {
    id: 'wombat',
    kind: 'critter',
    name: 'Christmas Wombat',
    subtitle: 'Esky guard and notorious iced-star biscuit bandit',
    actionLabel: 'Offer a Gingerbread Star',
    actionFeedback: 'CRUNCH! The wombat wiggles its ears happily and nibbles a frosted cinnamon star.',
    ingredients: [
      'Plump dark-molasses gingerbread body',
      'Velvet cocoa-sugar fur texture',
      'Mini holly-sprig Santa hat',
      'Purloined royal-iced gingerbread star',
    ],
    story:
      'Emerging at twilight from a cosy burrow beneath the gum roots, Biscuit Bay’s stockiest guest waddles straight past the esky whenever there’s a stray gingerbread star left unguarded.',
    aussieFact:
      'Wombats are nocturnal Australian marsupials famous for their sturdy burrow-digging paws, surprisingly brisk sprints, and uniquely cube-shaped droppings.',
    builtBy: 'Characters, Audio & UI Agent (TASK-5)',
    focusPoint: { x: 1465, y: 545 },
  },
};

export const VILLAGE_SPOT_LIST: VillageSpotMeta[] = ALL_SPOT_IDS.map(
  (id) => VILLAGE_SPOTS[id],
);

export const WORKSTREAM_AGENTS: WorkstreamAgentCredit[] = [
  {
    id: 'architect',
    role: 'Village Architect',
    taskId: 'TASK-1',
    layer: 'Design System, SVG Defs & Stage Shell',
    owns: 'PRODUCT.md, DESIGN.md, tokens, TypeScript contracts, shared baked-biscuit filters, and responsive stage wiring.',
  },
  {
    id: 'coast',
    role: 'Coast & Atmosphere Builder',
    taskId: 'TASK-2',
    layer: 'Layers 0, 1, 4 & 6',
    owns: 'Arvo/Twilight/Night skies, Southern Cross stars, rocky headland, brown-sugar beach, pavlova surf waves, draped fairy lights, and icing-snow + fireworks canvas.',
  },
  {
    id: 'beachfront',
    role: 'Beachfront Landmarks Builder',
    taskId: 'TASK-3',
    layer: 'Layer 3 (Beachfront)',
    owns: 'Biscuit Bay Surf Life Saving Club, Pavlova & Lamington Bakery, and Candy-Cane Jetty & Tinnie Boat.',
  },
  {
    id: 'headland',
    role: 'Headland Landmarks Builder',
    taskId: 'TASK-4',
    layer: 'Layer 2 (Headland)',
    owns: 'Cape Cinnamon Lighthouse with sweeping beam, Christmas Barbie & Esky Pavilion, and Eucalyptus Koala Treehouse.',
  },
  {
    id: 'characters-ui',
    role: 'Characters, Audio & UI Builder',
    taskId: 'TASK-5',
    layer: 'Layers 5 & 7',
    owns: 'Surfing Santa, Beach Kangaroos, Kookaburra, Wombat, synthesized Web Audio soundscape, floating royal-icing HUD, story drawers, Passport & Workstreams modals.',
  },
  {
    id: 'integration-qa',
    role: 'Integration, Craft & Independent AAT',
    taskId: 'TASK-6 & TASK-7',
    layer: 'Cross-Stage Polish & Verification',
    owns: 'Cohesive lighting integration, real Playwright browser journeys on desktop & mobile, and Yiddiy design-score audit.',
  },
];
