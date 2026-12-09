import React from 'react';
import type { CoastBackdropProps } from '../types/village';
import './atmosphere.css';

interface CrumbSpeck {
  x: number;
  y: number;
  r: number;
  fill: string;
  opacity: number;
}

/** Deterministic brown-sugar & cinnamon-crumb speckles across the sandy cove */
const SAND_CRUMBS: CrumbSpeck[] = [
  { x: 165, y: 578, r: 1.8, fill: '#9E5620', opacity: 0.48 },
  { x: 215, y: 602, r: 1.5, fill: '#FFF6DC', opacity: 0.65 },
  { x: 262, y: 572, r: 2.1, fill: '#B06224', opacity: 0.42 },
  { x: 312, y: 626, r: 1.6, fill: '#FFF4D2', opacity: 0.7 },
  { x: 348, y: 584, r: 2.0, fill: '#A85C22', opacity: 0.46 },
  { x: 382, y: 640, r: 1.5, fill: '#FFEBC2', opacity: 0.65 },
  { x: 406, y: 598, r: 2.2, fill: '#9C521D', opacity: 0.4 },
  { x: 425, y: 668, r: 1.6, fill: '#FFF8E2', opacity: 0.72 },
  { x: 468, y: 582, r: 1.8, fill: '#B3682A', opacity: 0.45 },
  { x: 486, y: 678, r: 2.0, fill: '#9D531E', opacity: 0.42 },
  { x: 522, y: 606, r: 1.5, fill: '#FFF6DA', opacity: 0.68 },
  { x: 545, y: 652, r: 2.2, fill: '#AC6024', opacity: 0.44 },
  { x: 582, y: 596, r: 1.7, fill: '#FFF7DF', opacity: 0.66 },
  { x: 604, y: 682, r: 1.9, fill: '#A25720', opacity: 0.46 },
  { x: 638, y: 622, r: 1.5, fill: '#FFF4D0', opacity: 0.72 },
  { x: 658, y: 666, r: 2.1, fill: '#994E1A', opacity: 0.42 },
  { x: 694, y: 604, r: 1.6, fill: '#FFF8E4', opacity: 0.68 },
  { x: 718, y: 692, r: 1.8, fill: '#AD6126', opacity: 0.45 },
  { x: 748, y: 636, r: 1.5, fill: '#FFF5D6', opacity: 0.7 },
  { x: 774, y: 662, r: 2.3, fill: '#A0561E', opacity: 0.4 },
  { x: 805, y: 608, r: 1.6, fill: '#FFF8E2', opacity: 0.66 },
  { x: 832, y: 674, r: 1.9, fill: '#B2672A', opacity: 0.45 },
  { x: 862, y: 630, r: 1.5, fill: '#FFF5D4', opacity: 0.72 },
  { x: 896, y: 616, r: 2.1, fill: '#9E541E', opacity: 0.44 },
  { x: 928, y: 644, r: 1.6, fill: '#FFF7DF', opacity: 0.64 },
  { x: 960, y: 604, r: 1.8, fill: '#A85C24', opacity: 0.46 },
  { x: 998, y: 624, r: 1.5, fill: '#FFF4D0', opacity: 0.62 },
  { x: 432, y: 652, r: 1.4, fill: '#8E4A1F', opacity: 0.45 },
  { x: 514, y: 628, r: 1.5, fill: '#FFF8EE', opacity: 0.62 },
  { x: 672, y: 642, r: 1.4, fill: '#8E4A1F', opacity: 0.4 },
  { x: 756, y: 598, r: 1.7, fill: '#FFF7DF', opacity: 0.58 },
  { x: 848, y: 654, r: 1.4, fill: '#8E4A1F', opacity: 0.42 },
  { x: 556, y: 696, r: 1.5, fill: '#FFF6D8', opacity: 0.65 },
  { x: 642, y: 702, r: 1.9, fill: '#9A501C', opacity: 0.44 },
  { x: 734, y: 706, r: 1.4, fill: '#FFF8E4', opacity: 0.6 },
];

/** Deterministic crimson flowering-gum pom-pom blossom cluster helper */
const CrimsonGumBlossom: React.FC<{ cx: number; cy: number; r?: number }> = ({
  cx,
  cy,
  r = 9,
}) => {
  const rays = 10;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r={r * 0.52} fill="#B82127" />
      {Array.from({ length: rays }).map((_, idx) => {
        const angle = (idx * Math.PI * 2) / rays;
        const x2 = Math.cos(angle) * r;
        const y2 = Math.sin(angle) * r;
        return (
          <g key={idx}>
            <line
              x1="0"
              y1="0"
              x2={x2}
              y2={y2}
              stroke="#E63946"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <circle cx={x2} cy={y2} r="1.25" fill="#FFE082" />
          </g>
        );
      })}
      <circle r={r * 0.28} fill="#FFE699" />
    </g>
  );
};

/** Australian eucalyptus & red-flowering Christmas bush cluster dusted with royal icing */
const FloweringGumBush: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Deep shadow foliage base */}
    <ellipse cx="0" cy="14" rx="44" ry="20" fill="#234431" />
    <ellipse cx="-20" cy="4" rx="26" ry="18" fill="#2F5940" />
    <ellipse cx="22" cy="6" rx="28" ry="17" fill="#2F5940" />
    <ellipse cx="2" cy="-6" rx="30" ry="20" fill="url(#gum-leaf-grad)" />
    {/* Graceful eucalyptus leaf blades */}
    <path
      d="M -36 12 Q -46 -4 -28 -14 Q -24 2 -36 12 Z M -12 -14 Q -18 -34 2 -32 Q 2 -14 -12 -14 Z M 18 -10 Q 34 -28 42 -12 Q 28 0 18 -10 Z M 30 12 Q 48 2 46 18 Q 34 20 30 12 Z"
      fill="#5C916C"
    />
    {/* Royal icing snow dusting along upper leaves */}
    <path
      d="M -24 -11 Q -8 -22 8 -16 Q 22 -18 32 -6"
      fill="none"
      stroke="#FFF8EE"
      strokeWidth="3.2"
      strokeLinecap="round"
      opacity="0.88"
    />
    <circle cx="-18" cy="4" r="2.2" fill="#FFF8EE" opacity="0.82" />
    <circle cx="16" cy="2" r="2" fill="#FFF8EE" opacity="0.8" />
    {/* Vibrant crimson flowering gum pom-poms */}
    <CrimsonGumBlossom cx={-18} cy={-12} r={8.5} />
    <CrimsonGumBlossom cx={12} cy={-18} r={9.5} />
    <CrimsonGumBlossom cx={26} cy={0} r={7.5} />
    <CrimsonGumBlossom cx={-2} cy={6} r={7} />
  </g>
);

/** Piped royal-icing white picket fence segment following a sloped headland path */
const HeadlandFenceSegment: React.FC<{
  points: Array<{ x: number; y: number }>;
}> = ({ points }) => {
  if (points.length < 2) return null;
  const topRail = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y - 17}`).join(' ');
  const midRail = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y - 8}`).join(' ');

  return (
    <g filter="url(#icing-shadow)">
      {/* Horizontal royal-icing rails */}
      <path
        d={topRail}
        fill="none"
        stroke="#FFF8EE"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={midRail}
        fill="none"
        stroke="#F4E2C8"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Individual piped fence pickets */}
      {points.map((p, idx) => (
        <g key={idx}>
          <line
            x1={p.x}
            y1={p.y}
            x2={p.x}
            y2={p.y - 23}
            stroke="#FFF8EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx={p.x} cy={p.y - 24} r="2.2" fill="#FFFFFF" />
        </g>
      ))}
    </g>
  );
};

/**
 * Layer 1 — Distant Pacific horizon & sunset/moonlight shimmer, caramel-biscuit rocky headland
 * with white royal-icing picket fence and crimson flowering gums, golden brown-sugar sandy beach
 * with gingerbread sandcastle & starfish, and sparkling foreground bay water (bleed to y=1120).
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const CoastBackdrop: React.FC<CoastBackdropProps> = ({ timeOfDay }) => {
  const isArvo = timeOfDay === 'arvo';
  const isTwilight = timeOfDay === 'twilight';
  const isNight = timeOfDay === 'night';

  // Winding fence posts leading up to Cape Cinnamon Lighthouse & down toward BBQ Pavilion
  const leftHeadlandFence = [
    { x: 678, y: 274 },
    { x: 696, y: 267 },
    { x: 714, y: 262 },
    { x: 732, y: 258 },
    { x: 750, y: 256 },
    { x: 768, y: 255 },
  ];

  const rightHeadlandFence = [
    { x: 924, y: 266 },
    { x: 944, y: 271 },
    { x: 964, y: 278 },
    { x: 984, y: 286 },
    { x: 1004, y: 295 },
    { x: 1024, y: 305 },
    { x: 1044, y: 316 },
    { x: 1064, y: 328 },
    { x: 1084, y: 339 },
  ];

  return (
    <g id="layer-coast" data-time-of-day={timeOfDay}>
      <defs>
        {/* === DISTANT HORIZON OCEAN GRADIENTS === */}
        <linearGradient id="coast-horizon-arvo" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3AC4DA" />
          <stop offset="48%" stopColor="#1BA8B8" />
          <stop offset="100%" stopColor="#0E6E84" />
        </linearGradient>

        <linearGradient id="coast-horizon-twilight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B8DA8" />
          <stop offset="35%" stopColor="#207B97" />
          <stop offset="100%" stopColor="#0D556E" />
        </linearGradient>

        <linearGradient id="coast-horizon-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#143252" />
          <stop offset="50%" stopColor="#0D2642" />
          <stop offset="100%" stopColor="#081C33" />
        </linearGradient>

        {/* Distant left coastline silhouette */}
        <linearGradient id="coast-far-hills-twilight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9A6674" />
          <stop offset="100%" stopColor="#5C446B" />
        </linearGradient>

        <linearGradient id="coast-far-hills-arvo" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#65A7BE" />
          <stop offset="100%" stopColor="#437D96" />
        </linearGradient>

        <linearGradient id="coast-far-hills-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1D2B54" />
          <stop offset="100%" stopColor="#121C3A" />
        </linearGradient>

        {/* === HEADLAND ROCK & BEACH GRADIENTS === */}
        <linearGradient id="coast-headland-base" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#D68E4E" />
          <stop offset="48%" stopColor="#AF622E" />
          <stop offset="100%" stopColor="#723916" />
        </linearGradient>

        <linearGradient id="coast-beach-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5CA82" />
          <stop offset="46%" stopColor="#E6AA5C" />
          <stop offset="82%" stopColor="#D48D42" />
          <stop offset="100%" stopColor="#C17831" />
        </linearGradient>

        <linearGradient id="coast-wet-sand" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C8823B" />
          <stop offset="100%" stopColor="#9C5D24" />
        </linearGradient>

        {/* === FOREGROUND BAY WATER GRADIENTS (Seamless Bleed to y=1120) === */}
        <linearGradient id="coast-bay-arvo" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#54DDE4" />
          <stop offset="22%" stopColor="#26B8C6" />
          <stop offset="56%" stopColor="#138E9F" />
          <stop offset="100%" stopColor="#0E6E84" />
        </linearGradient>

        <linearGradient id="coast-bay-twilight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#35C5CE" />
          <stop offset="22%" stopColor="#1A9AA9" />
          <stop offset="58%" stopColor="#10788D" />
          <stop offset="100%" stopColor="#0E6E84" />
        </linearGradient>

        <linearGradient id="coast-bay-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#135A73" />
          <stop offset="26%" stopColor="#0D435C" />
          <stop offset="62%" stopColor="#09344B" />
          <stop offset="100%" stopColor="#072F42" />
        </linearGradient>

        {/* Warm jetty fairy-light reflection pool on foreground bay */}
        <radialGradient id="coast-jetty-gold-pool" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#FFD873" stopOpacity="0.46" />
          <stop offset="45%" stopColor="#F5A94C" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1BA8B8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ==================== 1. DISTANT LEFT OCEAN HORIZON (x: -200..660, y: 300..565) ==================== */}
      <g id="coast-distant-ocean">
        {/* Distant coastal headland silhouette on the far left horizon */}
        <g className="atmo-fade" opacity={isArvo ? 1 : 0}>
          <path
            d="M -90 344 Q -10 306 58 316 Q 112 324 162 314 Q 214 328 265 344 Z"
            fill="url(#coast-far-hills-arvo)"
          />
        </g>
        <g className="atmo-fade" opacity={isTwilight ? 1 : 0}>
          <path
            d="M -90 344 Q -10 306 58 316 Q 112 324 162 314 Q 214 328 265 344 Z"
            fill="url(#coast-far-hills-twilight)"
          />
          <path
            d="M -40 318 Q 35 308 115 320 Q 168 314 230 336"
            fill="none"
            stroke="#FFB870"
            strokeWidth="2.4"
            opacity="0.58"
          />
        </g>
        <g className="atmo-fade" opacity={isNight ? 1 : 0}>
          <path
            d="M -90 344 Q -10 306 58 316 Q 112 324 162 314 Q 214 328 265 344 Z"
            fill="url(#coast-far-hills-night)"
          />
        </g>

        {/* Open Pacific Ocean band spanning behind both sides of the rocky headland */}
        <rect
          className="atmo-fade"
          x="-200"
          y="338"
          width="2000"
          height="295"
          fill="url(#coast-horizon-arvo)"
          opacity={isArvo ? 1 : 0}
        />
        <rect
          className="atmo-fade"
          x="-200"
          y="338"
          width="2000"
          height="295"
          fill="url(#coast-horizon-twilight)"
          opacity={isTwilight ? 1 : 0}
        />
        <rect
          className="atmo-fade"
          x="-200"
          y="338"
          width="2000"
          height="295"
          fill="url(#coast-horizon-night)"
          opacity={isNight ? 1 : 0}
        />

        {/* Warm horizon sky tint reflected on the left sea in twilight */}
        <rect
          className="atmo-fade"
          x="-200"
          y="338"
          width="560"
          height="78"
          fill="#FFAC66"
          opacity={isTwilight ? 0.24 : isArvo ? 0.14 : 0}
        />

        {/* Shimmering sun-path (arvo/twilight) & silver moonlight path (night) below x=145 */}
        <g id="coast-sun-moon-reflection">
          {[
            { y: 346, w: 196, h: 4.5, d: 3.6, delay: 0.1 },
            { y: 358, w: 172, h: 4.2, d: 4.2, delay: 0.7 },
            { y: 372, w: 152, h: 4.0, d: 3.9, delay: 1.3 },
            { y: 387, w: 134, h: 3.8, d: 4.5, delay: 0.4 },
            { y: 403, w: 120, h: 3.6, d: 3.8, delay: 1.8 },
            { y: 420, w: 104, h: 3.4, d: 4.1, delay: 0.9 },
            { y: 438, w: 90, h: 3.2, d: 4.6, delay: 1.5 },
            { y: 458, w: 78, h: 3.0, d: 3.7, delay: 0.2 },
            { y: 478, w: 66, h: 2.8, d: 4.3, delay: 1.1 },
          ].map((bar, idx) => (
            <rect
              key={idx}
              className="atmo-water-shimmer"
              x={145 - bar.w / 2 + (idx % 2 === 0 ? -5 : 6)}
              y={bar.y}
              width={bar.w}
              height={bar.h}
              rx={bar.h / 2}
              fill={isNight ? '#DCEBFF' : isTwilight ? '#FFE28A' : '#FFF8D6'}
              opacity={isNight ? 0.62 : isTwilight ? 0.85 : 0.72}
              style={
                {
                  '--shimmer-dur': `${bar.d}s`,
                  '--shimmer-delay': `${bar.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>

        {/* Subtle distant rolling ocean swell crests */}
        <g
          fill="none"
          stroke={isNight ? '#6FA2C8' : '#D9F8FC'}
          strokeLinecap="round"
          opacity={isNight ? 0.24 : 0.42}
        >
          <path d="M -90 398 Q -15 394 58 399 Q 128 403 196 397" strokeWidth="2.2" />
          <path d="M -50 434 Q 35 428 118 435 Q 190 439 245 433" strokeWidth="2.4" />
          <path d="M -110 472 Q -10 465 88 474" strokeWidth="2.6" />
        </g>

        {/* Left Coastal Baked-Gingerbread Rocks bordering the Surf Club */}
        <g id="coast-left-rocks" filter="url(#biscuit-grain)">
          <path
            d="M -55 548 L -28 478 L 28 456 L 78 468 L 122 452 L 178 486 L 210 548 Z"
            fill="url(#gingerbread-dark)"
          />
          {/* Sunlit left rock facets */}
          <path
            d="M -28 478 L 28 456 L 44 494 L 8 525 L -42 528 Z"
            fill="url(#gingerbread-light)"
          />
          <path
            d="M 78 468 L 122 452 L 152 496 L 96 522 L 62 498 Z"
            fill="url(#gingerbread-base)"
          />
          {/* Royal-icing sea-spray foam caps on left boulders */}
          <path
            d="M -18 476 Q 12 456 42 465 M 86 465 Q 114 449 140 462"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.9"
          />
        </g>
      </g>

      {/* ==================== 2. BISCUIT-CRUMB ROCKY HEADLAND (x: 470..1360, y: 215..535) ==================== */}
      <g id="coast-rocky-headland">
        {/* Background coastal flowering gum canopy peeking behind Surf Club & Bakery saddle */}
        <FloweringGumBush x={436} y={292} scale={1.15} />
        <FloweringGumBush x={505} y={316} scale={0.92} flip />
        <FloweringGumBush x={685} y={248} scale={0.86} />
        <FloweringGumBush x={994} y={232} scale={1.02} flip />
        <FloweringGumBush x={1065} y={288} scale={0.96} />

        {/* Main layered baked-gingerbread headland silhouette */}
        <g filter="url(#biscuit-grain)">
          <path
            d="M 465 526
               C 515 440 582 332 678 272
               C 748 230 818 220 895 236
               C 982 254 1068 296 1152 346
               C 1240 398 1318 452 1388 532
               L 465 538 Z"
            fill="url(#coast-headland-base)"
          />

          {/* Sculpted angular cookie-cliff facets catching warm golden light from the left */}
          {/* Upper Lighthouse summit ridge */}
          <path
            d="M 684 274 L 774 238 L 866 238 L 938 268 L 892 316 L 786 308 L 712 318 Z"
            fill="url(#gingerbread-light)"
          />
          {/* Mid-left faceted caramel crag */}
          <path
            d="M 558 418 L 642 326 L 732 308 L 774 366 L 698 442 L 604 456 Z"
            fill="url(#gingerbread-base)"
          />
          <path
            d="M 642 326 L 722 310 L 702 368 L 622 384 Z"
            fill="url(#gingerbread-light)"
            opacity="0.82"
          />
          {/* Deep central gingerbread crevice & overhang shadows */}
          <path
            d="M 736 312 L 826 304 L 868 378 L 806 462 L 734 432 Z"
            fill="url(#gingerbread-dark)"
          />
          <path
            d="M 852 296 L 948 278 L 1014 348 L 952 446 L 862 418 Z"
            fill="url(#gingerbread-base)"
          />
          {/* Sunlit caramel cliff shoulder right of center */}
          <path
            d="M 856 298 L 934 282 L 962 340 L 898 364 Z"
            fill="url(#gingerbread-light)"
            opacity="0.78"
          />
          {/* Right headland rock terraces sloping behind BBQ Pavilion */}
          <path
            d="M 962 344 L 1068 320 L 1168 380 L 1138 484 L 1002 478 Z"
            fill="url(#gingerbread-dark)"
          />
          <path
            d="M 1018 358 L 1106 344 L 1164 412 L 1076 446 Z"
            fill="url(#gingerbread-base)"
            opacity="0.88"
          />
          <path
            d="M 1148 378 L 1258 424 L 1354 516 L 1192 522 Z"
            fill="url(#gingerbread-dark)"
            opacity="0.9"
          />
          {/* Crisp baked-crust fissure strokes */}
          <path
            d="M 734 312 L 758 386 L 728 446 M 866 302 L 898 378 L 876 442 M 972 348 L 1012 424"
            fill="none"
            stroke="#54270D"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.62"
          />
        </g>

        {/* Piped Royal-Icing Sugar-Snow Ledges draped on the caramel cliff terraces */}
        <g filter="url(#icing-shadow)">
          <path
            d="M 692 276 Q 748 258 804 264 Q 862 256 916 270"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 758 318 Q 814 306 864 316 Q 906 322 942 308"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="5.2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M 884 368 Q 934 354 988 372 Q 1032 384 1076 370"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="4.6"
            strokeLinecap="round"
            opacity="0.86"
          />
          <path
            d="M 616 364 Q 658 348 704 358"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.82"
          />
        </g>

        {/* Winding Royal-Icing White Picket Fence leading up to Cape Cinnamon Lighthouse */}
        <HeadlandFenceSegment points={leftHeadlandFence} />
        <HeadlandFenceSegment points={rightHeadlandFence} />

        {/* Lower-headland crimson flowering gum & coastal Christmas bush clusters */}
        <FloweringGumBush x={938} y={482} scale={1.08} />
        <FloweringGumBush x={886} y={506} scale={0.82} flip />
        <FloweringGumBush x={1008} y={512} scale={0.78} />

        {/* Soft eastern coastal eucalyptus ridge grounding the Koala Treehouse shoreline */}
        <g id="coast-east-ridge">
          <path
            d="M 1255 530 C 1320 456 1412 418 1518 426 C 1578 430 1632 452 1685 496 L 1685 552 L 1255 552 Z"
            fill="url(#coast-headland-base)"
            opacity="0.72"
          />
          <FloweringGumBush x={1356} y={448} scale={0.92} />
          <FloweringGumBush x={1565} y={462} scale={1.06} flip />
        </g>

        {/* Right-side coastal gingerbread boulders & flowering gum beneath Treehouse */}
        <g id="coast-right-rocks">
          <g filter="url(#biscuit-grain)">
            <path
              d="M 1388 618 L 1434 542 L 1512 522 L 1598 538 L 1665 612 L 1640 658 L 1396 646 Z"
              fill="url(#gingerbread-dark)"
            />
            <path
              d="M 1434 542 L 1512 522 L 1546 576 L 1474 614 L 1408 604 Z"
              fill="url(#gingerbread-base)"
            />
            <path
              d="M 1456 544 L 1506 528 L 1522 562 L 1468 574 Z"
              fill="url(#gingerbread-light)"
              opacity="0.78"
            />
            <path
              d="M 1444 544 Q 1484 524 1528 532"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.88"
            />
          </g>
          <FloweringGumBush x={1546} y={528} scale={1.12} flip />
        </g>

        {/* Atmospheric evening/night tint overlay over headland rocks */}
        <path
          className="atmo-fade"
          d="M 465 526 C 515 440 582 332 678 272 C 748 230 818 220 895 236 C 982 254 1068 296 1152 346 C 1240 398 1318 452 1388 532 L 1650 532 L 1650 645 L 465 645 Z"
          fill="#131A3A"
          opacity={isNight ? 0.34 : isTwilight ? 0.06 : 0}
        />
      </g>

      {/* ==================== 3. GOLDEN BROWN-SUGAR SANDY BEACH (x: -80..1120, y: 505..745) ==================== */}
      <g id="coast-sandy-beach">
        {/* Warm sandy bank extending smoothly behind BBQ Pavilion & Treehouse base */}
        <path
          d="M 920 512 Q 1165 496 1445 520 L 1465 628 L 920 626 Z"
          fill="#D9964C"
        />

        {/* Wet caramel foreshore shoreline rim wrapping organically from left cove rocks */}
        <path
          d="M 28 564
             Q 245 514 520 518
             Q 825 524 1095 572
             C 1118 612 1072 668 972 698
             C 824 742 588 754 345 732
             C 205 718 98 696 28 660 Z"
          fill="url(#coast-wet-sand)"
        />

        {/* Main sunlit golden brown-sugar sandy cove (lets ocean flow freely behind left wave!) */}
        <path
          d="M 48 552
             Q 255 510 525 514
             Q 820 520 1078 564
             C 1094 598 1044 648 946 678
             C 806 720 580 732 345 710
             C 210 696 112 674 48 642 Z"
          fill="url(#coast-beach-grad)"
        />

        {/* Sculpted sand dune highlight contours */}
        <path
          d="M 65 588 Q 280 562 525 576 Q 748 588 948 574"
          fill="none"
          stroke="#FAE0A6"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.34"
        />
        <path
          d="M 245 642 Q 495 668 742 652 Q 868 644 962 618"
          fill="none"
          stroke="#C57D35"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.32"
        />

        {/* Soft grounding shadows beneath Surf Club, Pavlova Bakery & BBQ Pavilion */}
        <g filter="url(#soft-shadow)" opacity={isNight ? 0.44 : 0.28}>
          <ellipse cx="332" cy="552" rx="185" ry="18" fill="#5A2D12" />
          <ellipse cx="722" cy="564" rx="182" ry="19" fill="#5A2D12" />
          <ellipse cx="1175" cy="554" rx="188" ry="18" fill="#5A2D12" />
        </g>

        {/* Scattered brown-sugar & cinnamon-crumb sand speckles */}
        <g id="coast-sand-crumbs">
          {SAND_CRUMBS.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={s.fill}
              opacity={isNight ? s.opacity * 0.65 : s.opacity}
            />
          ))}
        </g>

        {/* Charming Gingerbread Sandcastle with Iced Turrets near (445, 625) */}
        <g id="coast-gingerbread-sandcastle" transform="translate(445, 625)">
          {/* Soft contact shadow grounding the sandcastle */}
          <ellipse cx="2" cy="24" rx="50" ry="11" fill="#7D431A" opacity="0.36" filter="url(#soft-shadow)" />

          {/* Left turret */}
          <path
            d="M -42 20 L -38 -14 L -20 -14 L -16 20 Z"
            fill="url(#gingerbread-base)"
            stroke="#FFF8EE"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Left turret crenellations */}
          <path
            d="M -41 -14 L -41 -22 L -34 -22 L -34 -16 L -28 -16 L -28 -22 L -19 -22 L -19 -14"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="-30" cy="-24" r="2.8" fill="#FFF8EE" />

          {/* Right turret */}
          <path
            d="M 16 20 L 20 -16 L 38 -16 L 42 20 Z"
            fill="url(#gingerbread-base)"
            stroke="#FFF8EE"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Right turret crenellations */}
          <path
            d="M 19 -16 L 19 -24 L 26 -24 L 26 -18 L 32 -18 L 32 -24 L 40 -24 L 40 -16"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="-26" r="2.8" fill="#FFF8EE" />

          {/* Center Keep */}
          <path
            d="M -22 22 L -20 -26 L 20 -26 L 22 22 Z"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Center keep crenellations */}
          <path
            d="M -22 -26 L -22 -35 L -12 -35 L -12 -28 L -4 -28 L -4 -36 L 4 -36 L 4 -28 L 12 -28 L 12 -35 L 22 -35 L 22 -26"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Tiny festive flag atop center keep */}
          <line x1="0" y1="-36" x2="0" y2="-52" stroke="#FFF8EE" strokeWidth="2" strokeLinecap="round" />
          <path d="M 1 -52 L 15 -47 L 1 -42 Z" fill="url(#candy-red)" />
          <path d="M 1 -47 L 12 -47 L 1 -42 Z" fill="url(#patrol-gold)" />

          {/* Piped royal-icing doorway window & cute scalloped icing seashell ornament */}
          <path
            d="M -8 -8 L -8 -16 A 8 8 0 0 1 8 -16 L 8 -8 Z"
            fill="#6E3514"
            stroke="#FFF8EE"
            strokeWidth="2"
          />
          {/* Scalloped seashell emblem on sandcastle base (matches concept-preview!) */}
          <g transform="translate(0, 10)" filter="url(#icing-shadow)">
            <path
              d="M -11 6 C -13 -3 -6 -10 0 -10 C 6 -10 13 -3 11 6 L 5 9 L -5 9 Z"
              fill="url(#icing-cream)"
              stroke="#D8A774"
              strokeWidth="1.2"
            />
            <path
              d="M 0 -9 L 0 8 M -5 -7 L -2 8 M 5 -7 L 2 8"
              stroke="#D8A774"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>
          {/* Piped icing base scallops */}
          <path
            d="M -42 20 Q -32 16 -22 21 Q -11 16 0 22 Q 11 16 22 21 Q 32 16 42 20"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        {/* Festive Red-and-White Iced Starfish beside the Sandcastle near (504, 646) */}
        <g id="coast-festive-starfish" transform="translate(504, 646) rotate(12)" filter="url(#icing-shadow)">
          <path
            d="M 0 -16 L 4.5 -5.5 L 15.8 -4.5 L 7.2 3 L 9.8 14.2 L 0 8.2 L -9.8 14.2 L -7.2 3 L -15.8 -4.5 L -4.5 -5.5 Z"
            fill="url(#candy-red)"
            stroke="#FFF8EE"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="2.2" fill="#FFF8EE" />
          <circle cx="0" cy="-7" r="1.2" fill="#FFF8EE" />
          <circle cx="6.5" cy="-2" r="1.2" fill="#FFF8EE" />
          <circle cx="-6.5" cy="-2" r="1.2" fill="#FFF8EE" />
          <circle cx="4.2" cy="5.5" r="1.2" fill="#FFF8EE" />
          <circle cx="-4.2" cy="5.5" r="1.2" fill="#FFF8EE" />
        </g>

        {/* Tiny Piped Icing Seashells scattered along the brown-sugar foreshore */}
        <g id="coast-icing-seashells" filter="url(#icing-shadow)">
          {/* Scallop shell near left foreshore */}
          <g transform="translate(388, 658) rotate(-18)">
            <path
              d="M -8 5 C -9 -2 -4 -7 0 -7 C 4 -7 9 -2 8 5 Z"
              fill="url(#icing-cream)"
              stroke="#C9843B"
              strokeWidth="1.1"
            />
            <path d="M 0 -6 L 0 4 M -4 -4 L -1.5 4 M 4 -4 L 1.5 4" stroke="#D49558" strokeWidth="0.9" />
          </g>
          {/* Spiral icing auger shell near mid-beach */}
          <g transform="translate(566, 672) rotate(24)">
            <path
              d="M -11 2 Q -2 -6 10 -2 Q 0 6 -11 2 Z"
              fill="#FFF4E4"
              stroke="#C9843B"
              strokeWidth="1.1"
            />
            <path d="M -4 -2 Q -2 2 -3 4 M 2 -3 Q 4 1 3 3" stroke="#D49558" strokeWidth="1" fill="none" />
          </g>
          {/* Pink-blush scallop near kangaroos */}
          <g transform="translate(792, 678) rotate(14)">
            <path
              d="M -7 4 C -8 -2 -3 -6 0 -6 C 3 -6 8 -2 7 4 Z"
              fill="#FFEBE6"
              stroke="#C97B6B"
              strokeWidth="1"
            />
          </g>
          {/* Cream cockle shell near jetty entry */}
          <g transform="translate(894, 652) rotate(-12)">
            <path
              d="M -7 4 C -8 -2 -4 -6 0 -6 C 4 -6 8 -2 7 4 Z"
              fill="url(#icing-cream)"
              stroke="#C9843B"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* Subtle evening/night warmth & shadow balance on the sand */}
        <path
          className="atmo-fade"
          d="M -90 540 Q 215 508 525 514 Q 820 520 1078 564 C 1118 612 1072 668 972 698 C 824 742 588 754 345 732 C 175 716 42 706 -90 718 Z"
          fill="#1A2454"
          opacity={isNight ? 0.3 : isTwilight ? 0.04 : 0}
        />
      </g>

      {/* ==================== 4. FOREGROUND SPARKLING BAY WATER (x: -200..1800, y: 610..1120) ==================== */}
      <g id="coast-foreground-bay">
        {/* Curved Pacific bay path wrapping smoothly around beach spit & under Candy-Cane Jetty */}
        <path
          className="atmo-fade"
          d="M -200 710
             C 35 696 205 712 385 728
             C 625 748 845 734 985 688
             C 1072 658 1118 620 1192 612
             C 1320 598 1485 612 1800 622
             L 1800 1120 L -200 1120 Z"
          fill="url(#coast-bay-arvo)"
          opacity={isArvo ? 1 : 0}
        />
        <path
          className="atmo-fade"
          d="M -200 710
             C 35 696 205 712 385 728
             C 625 748 845 734 985 688
             C 1072 658 1118 620 1192 612
             C 1320 598 1485 612 1800 622
             L 1800 1120 L -200 1120 Z"
          fill="url(#coast-bay-twilight)"
          opacity={isTwilight ? 1 : 0}
        />
        <path
          className="atmo-fade"
          d="M -200 710
             C 35 696 205 712 385 728
             C 625 748 845 734 985 688
             C 1072 658 1118 620 1192 612
             C 1320 598 1485 612 1800 622
             L 1800 1120 L -200 1120 Z"
          fill="url(#coast-bay-night)"
          opacity={isNight ? 1 : 0}
        />

        {/* Bright turquoise shallow reef band hugging the sandy curve */}
        <path
          d="M 190 726 C 460 756 765 752 988 696 C 1078 666 1138 632 1240 626 C 1152 652 1085 686 998 724 C 790 784 480 782 225 752 Z"
          fill={isNight ? '#1E7E94' : '#58E4EB'}
          opacity={isNight ? 0.25 : 0.42}
        />

        {/* Warm golden fairy-light & sunset reflection shimmer under the Candy-Cane Jetty */}
        <ellipse
          className="atmo-fade"
          cx="1195"
          cy="768"
          rx="275"
          ry="82"
          fill="url(#coast-jetty-gold-pool)"
          opacity={isNight ? 0.95 : isTwilight ? 0.78 : 0.16}
        />

        {/* Animated light caustic ribbons across the sparkling foreground bay */}
        <g id="coast-water-caustics">
          {[
            { d: 'M 445 776 Q 535 768 628 776', dur: 5.2, delay: 0.2 },
            { d: 'M 680 804 Q 775 796 878 805', dur: 6.0, delay: 1.1 },
            { d: 'M 520 842 Q 635 833 752 842', dur: 5.6, delay: 2.0 },
            { d: 'M 865 754 Q 955 746 1048 754', dur: 4.8, delay: 0.6 },
            { d: 'M 985 836 Q 1110 826 1238 836', dur: 5.9, delay: 1.5 },
            { d: 'M 1275 782 Q 1380 773 1490 782', dur: 5.1, delay: 0.9 },
            { d: 'M 1350 854 Q 1465 846 1575 855', dur: 6.2, delay: 2.3 },
            { d: 'M 335 868 Q 430 860 532 868', dur: 5.4, delay: 1.7 },
          ].map((rib, idx) => (
            <path
              key={idx}
              className="atmo-caustic-glide"
              d={rib.d}
              fill="none"
              stroke={isNight ? '#5EC3D9' : '#9CF6FA'}
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity={isNight ? 0.3 : 0.48}
              style={
                {
                  '--caustic-dur': `${rib.dur}s`,
                  '--caustic-delay': `${rib.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Dancing golden fairy-light water glints beneath the jetty in Twilight & Night */}
          <g className="atmo-fade" opacity={isNight ? 0.85 : isTwilight ? 0.68 : 0}>
            {[
              { x: 968, y: 742, w: 46, dur: 3.4, delay: 0.2 },
              { x: 1035, y: 766, w: 58, dur: 4.1, delay: 0.8 },
              { x: 1120, y: 752, w: 64, dur: 3.7, delay: 1.4 },
              { x: 1218, y: 774, w: 54, dur: 4.4, delay: 0.5 },
              { x: 1304, y: 746, w: 48, dur: 3.9, delay: 1.9 },
              { x: 1384, y: 768, w: 52, dur: 3.6, delay: 1.1 },
              { x: 1078, y: 806, w: 42, dur: 4.2, delay: 0.4 },
              { x: 1255, y: 814, w: 48, dur: 3.8, delay: 1.6 },
            ].map((glint, idx) => (
              <rect
                key={idx}
                className="atmo-water-shimmer"
                x={glint.x}
                y={glint.y}
                width={glint.w}
                height="3.4"
                rx="1.7"
                fill="#FFE085"
                style={
                  {
                    '--shimmer-dur': `${glint.dur}s`,
                    '--shimmer-delay': `${glint.delay}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </g>
        </g>
      </g>
    </g>
  );
};
