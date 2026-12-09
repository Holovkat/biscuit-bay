import React from 'react';
import type { SkyAndStarsProps } from '../types/village';
import './atmosphere.css';

interface StarSpec {
  x: number;
  y: number;
  r: number;
  color: string;
  dur: number;
  delay: number;
  twilightVisible?: boolean;
  sparkle?: boolean;
}

interface CruxStarSpec {
  id: string;
  name: string;
  x: number;
  y: number;
  r: number;
  rayLen: number;
  color: string;
  dur: number;
  delay: number;
}

/**
 * Ambient Southern Hemisphere starfield distributed across the upper sky vault,
 * with higher density on the right so twilight stars emerge gracefully from the dusk.
 */
const AMBIENT_STARS: StarSpec[] = [
  // Far-left & upper-left (visible mainly at night)
  { x: -45, y: -60, r: 1.4, color: '#FFF8E6', dur: 3.6, delay: 0.2 },
  { x: 42, y: -35, r: 1.7, color: '#E8F3FF', dur: 4.1, delay: 1.1 },
  { x: 118, y: 24, r: 1.3, color: '#FFF5DA', dur: 3.2, delay: 0.6 },
  { x: 185, y: -15, r: 1.8, color: '#FFFFFF', dur: 3.9, delay: 1.8 },
  { x: 245, y: 58, r: 1.2, color: '#DDF0FF', dur: 3.0, delay: 0.4 },
  { x: 298, y: 12, r: 1.6, color: '#FFF7DF', dur: 4.4, delay: 2.1 },
  { x: 365, y: 84, r: 1.3, color: '#FFFFFF', dur: 3.5, delay: 0.9 },
  { x: 428, y: -28, r: 1.9, color: '#FFEEC8', dur: 3.7, delay: 1.5, sparkle: true },
  { x: 482, y: 42, r: 1.4, color: '#E6F2FF', dur: 3.1, delay: 2.4 },
  { x: 538, y: 108, r: 1.2, color: '#FFF8EE', dur: 4.0, delay: 0.3 },
  { x: 590, y: 18, r: 1.6, color: '#FFFFFF', dur: 3.3, delay: 1.7, twilightVisible: true },
  { x: 642, y: -48, r: 1.5, color: '#DDF0FF', dur: 4.2, delay: 0.8 },
  { x: 668, y: 74, r: 1.4, color: '#FFF5D6', dur: 2.9, delay: 2.2, twilightVisible: true },
  { x: 718, y: 28, r: 1.8, color: '#FFFFFF', dur: 3.8, delay: 0.5, twilightVisible: true },
  { x: 748, y: -22, r: 1.3, color: '#E6F4FF', dur: 3.4, delay: 1.4 },
  // Mid-right & upper-right (twilight dusk vault + starry night)
  { x: 896, y: 22, r: 1.6, color: '#FFF8EE', dur: 3.2, delay: 0.7, twilightVisible: true },
  { x: 924, y: 66, r: 1.3, color: '#E6F2FF', dur: 3.9, delay: 1.9, twilightVisible: true },
  { x: 912, y: 146, r: 1.4, color: '#FFF4D4', dur: 3.1, delay: 0.2, twilightVisible: true },
  { x: 954, y: 18, r: 1.5, color: '#FFFFFF', dur: 4.3, delay: 1.2, twilightVisible: true },
  { x: 988, y: -32, r: 1.9, color: '#FFF7DF', dur: 3.6, delay: 2.0, sparkle: true },
  { x: 1018, y: 22, r: 1.2, color: '#DDF0FF', dur: 2.8, delay: 0.9, twilightVisible: true },
  { x: 1086, y: 38, r: 1.5, color: '#FFF8EE', dur: 3.5, delay: 1.6, twilightVisible: true },
  { x: 1126, y: 72, r: 1.6, color: '#E6F3FF', dur: 3.0, delay: 0.4, twilightVisible: true },
  { x: 1152, y: 24, r: 1.9, color: '#FFEEC8', dur: 4.1, delay: 2.3, twilightVisible: true, sparkle: true },
  { x: 1184, y: 94, r: 1.3, color: '#FFFFFF', dur: 3.4, delay: 1.0, twilightVisible: true },
  { x: 1218, y: 52, r: 1.4, color: '#FFF6DC', dur: 3.7, delay: 1.8, twilightVisible: true },
  { x: 1254, y: 16, r: 1.7, color: '#E6F4FF', dur: 3.1, delay: 0.3, twilightVisible: true },
  { x: 1308, y: -24, r: 1.5, color: '#FFFFFF', dur: 3.9, delay: 1.5 },
  { x: 1368, y: 32, r: 1.4, color: '#FFF5DA', dur: 3.3, delay: 2.1, twilightVisible: true },
  { x: 1445, y: -18, r: 1.8, color: '#E8F3FF', dur: 4.0, delay: 0.6 },
  { x: 1520, y: 42, r: 1.5, color: '#FFFFFF', dur: 3.2, delay: 1.3, twilightVisible: true },
  { x: 1585, y: -44, r: 1.6, color: '#FFEEC8', dur: 3.8, delay: 2.4 },
  { x: 1650, y: 78, r: 1.4, color: '#DDF0FF', dur: 3.4, delay: 0.8 },
  // Lower ambient sparkles peeking above headland & horizon
  { x: 64, y: 122, r: 1.2, color: '#FFF6DE', dur: 3.5, delay: 1.1 },
  { x: 210, y: 132, r: 1.3, color: '#FFFFFF', dur: 4.2, delay: 0.5 },
  { x: 332, y: 156, r: 1.1, color: '#E8F3FF', dur: 3.0, delay: 1.9 },
  { x: 472, y: 148, r: 1.4, color: '#FFF5D6', dur: 3.7, delay: 0.7 },
  { x: 562, y: 186, r: 1.2, color: '#FFFFFF', dur: 3.3, delay: 2.2 },
  { x: 645, y: 142, r: 1.5, color: '#E8F4FF', dur: 3.9, delay: 1.0, twilightVisible: true },
  { x: 706, y: 178, r: 1.2, color: '#FFF8EE', dur: 3.1, delay: 1.6, twilightVisible: true },
  { x: 964, y: 196, r: 1.3, color: '#E6F2FF', dur: 3.6, delay: 0.4, twilightVisible: true },
  { x: 1094, y: 186, r: 1.4, color: '#FFF4D2', dur: 3.2, delay: 1.7, twilightVisible: true },
  { x: 1122, y: 222, r: 1.1, color: '#FFFFFF', dur: 4.0, delay: 0.9 },
  // Upper bleed region (-160..-60) for tall screens
  { x: 165, y: -125, r: 1.5, color: '#FFFFFF', dur: 3.8, delay: 0.4 },
  { x: 380, y: -110, r: 1.7, color: '#FFF5D6', dur: 3.2, delay: 1.3 },
  { x: 590, y: -135, r: 1.4, color: '#E8F3FF', dur: 4.1, delay: 2.0 },
  { x: 845, y: -118, r: 1.6, color: '#FFFFFF', dur: 3.5, delay: 0.7 },
  { x: 1095, y: -102, r: 1.8, color: '#FFEEC8', dur: 3.9, delay: 1.6 },
  { x: 1320, y: -130, r: 1.5, color: '#DDF0FF', dur: 3.3, delay: 0.9 },
  { x: 1510, y: -115, r: 1.4, color: '#FFFFFF', dur: 3.7, delay: 2.2 },
];

/**
 * Astronomically faithful Southern Cross (Crux) + The Two Pointers (Alpha & Beta Centauri)
 * framed cleanly in the upper-right sky vault (x: 920..1240, y: 35..210)
 * between Cape Cinnamon Lighthouse and the flowering gum canopy.
 */
const SOUTHERN_CROSS_STARS: CruxStarSpec[] = [
  {
    id: 'gacrux',
    name: 'Gamma Crucis (Gacrux)',
    x: 1048,
    y: 72,
    r: 3.3,
    rayLen: 12.5,
    color: '#FFE0A6', // Warm orange-gold giant
    dur: 3.6,
    delay: 0.1,
  },
  {
    id: 'acrux',
    name: 'Alpha Crucis (Acrux)',
    x: 1012,
    y: 186,
    r: 3.9,
    rayLen: 15.5,
    color: '#F4FAFF', // Brightest star in Crux
    dur: 3.2,
    delay: 0.7,
  },
  {
    id: 'mimosa',
    name: 'Beta Crucis (Mimosa)',
    x: 966,
    y: 118,
    r: 3.5,
    rayLen: 13.5,
    color: '#E3F3FF', // Brilliant blue-white
    dur: 3.9,
    delay: 1.3,
  },
  {
    id: 'imai',
    name: 'Delta Crucis (Imai)',
    x: 1082,
    y: 128,
    r: 2.8,
    rayLen: 10.5,
    color: '#EAF4FF',
    dur: 3.4,
    delay: 1.9,
  },
  {
    id: 'ginan',
    name: 'Epsilon Crucis (Ginan)',
    x: 1054,
    y: 154,
    r: 2.1,
    rayLen: 7.2,
    color: '#FFE7BD',
    dur: 4.1,
    delay: 0.5,
  },
  {
    id: 'hadar',
    name: 'Beta Centauri (Hadar — Inner Pointer)',
    x: 1144,
    y: 164,
    r: 3.5,
    rayLen: 13.5,
    color: '#E2F2FF',
    dur: 3.5,
    delay: 1.1,
  },
  {
    id: 'rigil-kentaurus',
    name: 'Alpha Centauri (Rigil Kentaurus — Outer Pointer)',
    x: 1202,
    y: 194,
    r: 4.1,
    rayLen: 16.5,
    color: '#FFF6D8',
    dur: 3.1,
    delay: 0.3,
  },
];

/** Helper to draw a crisp 4-point star sparkle polygon */
function starDiamondPath(cx: number, cy: number, ray: number, inner = 0.24): string {
  const k = ray * inner;
  return [
    `M ${cx} ${cy - ray}`,
    `L ${cx + k} ${cy - k}`,
    `L ${cx + ray} ${cy}`,
    `L ${cx + k} ${cy + k}`,
    `L ${cx} ${cy + ray}`,
    `L ${cx - k} ${cy + k}`,
    `L ${cx - ray} ${cy}`,
    `L ${cx - k} ${cy - k} Z`,
  ].join(' ');
}

/**
 * Layer 0 — Dynamic coastal sky vault (Arvo, Twilight, Night), radiant sun/sunset/moon,
 * whipped-meringue & sunset-streaked clouds, and the Southern Cross + Pointers constellation.
 * Full bleed x: -200..1800, y: -200..560 for seamless 1440x900 and tall-aspect framing.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const SkyAndStars: React.FC<SkyAndStarsProps> = ({ timeOfDay }) => {
  const isArvo = timeOfDay === 'arvo';
  const isTwilight = timeOfDay === 'twilight';
  const isNight = timeOfDay === 'night';

  const arvoOpacity = isArvo ? 1 : 0;
  const twilightOpacity = isTwilight ? 1 : 0;
  const nightOpacity = isNight ? 1 : 0;

  return (
    <g id="layer-sky" data-time-of-day={timeOfDay}>
      <defs>
        {/* === ARVO SKY GRADIENTS === */}
        <linearGradient id="sky-arvo-vert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E96CA" />
          <stop offset="30%" stopColor="#45BCE0" />
          <stop offset="58%" stopColor="#8BDCEB" />
          <stop offset="78%" stopColor="#F8E1B4" />
          <stop offset="100%" stopColor="#FCD492" />
        </linearGradient>

        <radialGradient id="sky-arvo-sun-bloom" cx="17%" cy="59%" r="48%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.95" />
          <stop offset="16%" stopColor="#FFF0A8" stopOpacity="0.72" />
          <stop offset="44%" stopColor="#FCD07E" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FCD07E" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="sky-arvo-sun-disc" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FFF9CE" />
          <stop offset="100%" stopColor="#FFE17D" />
        </radialGradient>

        {/* Whipped-meringue cloud shading for Golden Arvo */}
        <linearGradient id="sky-meringue-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#FFF8EE" />
          <stop offset="100%" stopColor="#F2DFC6" />
        </linearGradient>

        {/* === TWILIGHT SKY GRADIENTS (Concept-Preview North Star!) === */}
        <linearGradient id="sky-twilight-vert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1F4E" />
          <stop offset="28%" stopColor="#463473" />
          <stop offset="54%" stopColor="#9A537C" />
          <stop offset="74%" stopColor="#E67A69" />
          <stop offset="90%" stopColor="#F8B06E" />
          <stop offset="100%" stopColor="#FFD98B" />
        </linearGradient>

        {/* Left-to-right sunset-gold to velvety twilight-indigo blend */}
        <linearGradient id="sky-twilight-horiz" x1="0%" y1="42%" x2="100%" y2="18%">
          <stop offset="0%" stopColor="#FFA756" stopOpacity="0.78" />
          <stop offset="24%" stopColor="#F27D63" stopOpacity="0.56" />
          <stop offset="50%" stopColor="#8E4E86" stopOpacity="0.24" />
          <stop offset="76%" stopColor="#26255C" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#131942" stopOpacity="0.9" />
        </linearGradient>

        <radialGradient id="sky-twilight-sun-bloom" cx="17.2%" cy="60%" r="44%">
          <stop offset="0%" stopColor="#FFFBE0" stopOpacity="0.96" />
          <stop offset="14%" stopColor="#FFD873" stopOpacity="0.82" />
          <stop offset="34%" stopColor="#FA965A" stopOpacity="0.46" />
          <stop offset="64%" stopColor="#E06772" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#6D4382" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="sky-twilight-sun-disc" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="58%" stopColor="#FFE885" />
          <stop offset="100%" stopColor="#FBB04B" />
        </radialGradient>

        {/* Sunset-streaked coral-apricot cloud gradients */}
        <linearGradient id="sky-sunset-cloud-warm" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DF7289" />
          <stop offset="48%" stopColor="#F48F6C" />
          <stop offset="86%" stopColor="#FFC978" />
          <stop offset="100%" stopColor="#FFE9A3" />
        </linearGradient>

        <linearGradient id="sky-sunset-cloud-mauve" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C528D" />
          <stop offset="55%" stopColor="#C46B84" />
          <stop offset="100%" stopColor="#F49A74" />
        </linearGradient>

        {/* === NIGHT SKY GRADIENTS === */}
        <linearGradient id="sky-night-vert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#070C20" />
          <stop offset="28%" stopColor="#0D1433" />
          <stop offset="62%" stopColor="#1B2654" />
          <stop offset="86%" stopColor="#283164" />
          <stop offset="100%" stopColor="#2D3E6E" />
        </linearGradient>

        <radialGradient id="sky-night-moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.62" />
          <stop offset="28%" stopColor="#C6DEFF" stopOpacity="0.28" />
          <stop offset="68%" stopColor="#6B93D6" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#1B2654" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="sky-milky-way" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#435AA8" stopOpacity="0" />
          <stop offset="30%" stopColor="#6C7FD1" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#94A9F0" stopOpacity="0.22" />
          <stop offset="78%" stopColor="#6677C2" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2A3570" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="sky-star-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="36%" stopColor="#CFE6FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#8AB8FF" stopOpacity="0" />
        </radialGradient>

        {/* Soft blur filter for atmospheric clouds & Milky Way mist */}
        <filter id="sky-soft-blur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="8" />
        </filter>

        {/* Mask for crisp crescent moon silhouette */}
        <mask id="sky-crescent-mask">
          <rect x="90" y="130" width="130" height="130" fill="white" />
          <circle cx="171" cy="184" r="29" fill="black" />
        </mask>
      </defs>

      {/* ==================== 1. ARVO SKY VAULT ==================== */}
      <g className="atmo-fade" opacity={arvoOpacity}>
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-arvo-vert)" />
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-arvo-sun-bloom)" />

        {/* Radiant Golden Arvo Sun near (145, 250) */}
        <g transform="translate(145, 250)">
          {/* Soft rotating sunburst rays */}
          <g className="atmo-sun-rays" opacity="0.28">
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="-7,-62 7,-62 2,-165 -2,-165"
                fill="#FFF4B8"
                transform={`rotate(${i * 30})`}
              />
            ))}
          </g>
          {/* Outer warm glow rings */}
          <circle className="atmo-sun-halo" r="108" fill="#FFE694" opacity="0.24" />
          <circle className="atmo-sun-halo" r="76" fill="#FFF3B8" opacity="0.44" />
          <circle r="48" fill="url(#sky-arvo-sun-disc)" />
        </g>

        {/* Plump Whipped-Meringue Clouds drifting gently across Arvo sky */}
        <g className="atmo-cloud-slow" opacity="0.94">
          {/* Left-mid meringue puff */}
          <g transform="translate(275, 112)">
            <ellipse cx="0" cy="20" rx="84" ry="20" fill="#EBD5B8" opacity="0.5" />
            <path
              d="M -78 18 C -82 2 -64 -10 -44 -6 C -36 -26 -4 -34 16 -18 C 30 -30 58 -24 64 -4 C 82 -4 90 12 78 20 Z"
              fill="url(#sky-meringue-cloud)"
            />
            <path
              d="M -42 -4 C -32 -18 -8 -22 8 -12 M 18 -14 C 30 -22 48 -18 54 -6"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
          {/* Upper-right whipped meringue puff */}
          <g transform="translate(1055, 86)">
            <ellipse cx="0" cy="18" rx="76" ry="16" fill="#E7D3BC" opacity="0.45" />
            <path
              d="M -72 16 C -76 2 -58 -8 -40 -4 C -30 -24 -2 -28 16 -14 C 32 -24 56 -16 62 0 C 76 2 80 14 68 18 Z"
              fill="url(#sky-meringue-cloud)"
            />
            <path
              d="M -36 -4 C -24 -16 -2 -18 12 -10"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        </g>

        <g className="atmo-cloud-med" opacity="0.9">
          {/* Center-left sunlit puff framing Cape Cinnamon Lighthouse */}
          <g transform="translate(612, 74)">
            <ellipse cx="0" cy="18" rx="94" ry="18" fill="#EBD6BC" opacity="0.44" />
            <path
              d="M -88 18 C -94 4 -74 -10 -52 -6 C -42 -28 -8 -36 16 -20 C 34 -32 68 -24 76 -4 C 94 -2 98 14 84 18 Z"
              fill="url(#sky-meringue-cloud)"
            />
            <path
              d="M -48 -5 C -34 -22 -4 -26 14 -14 M 28 -18 C 44 -24 62 -18 68 -6"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.88"
            />
          </g>
          {/* Lower distant horizon meringue wisps */}
          <g transform="translate(455, 198) scale(0.74)">
            <path
              d="M -74 14 C -76 2 -58 -8 -40 -4 C -26 -20 4 -22 20 -10 C 38 -18 60 -10 64 4 C 76 6 76 16 64 16 Z"
              fill="url(#sky-meringue-cloud)"
              opacity="0.86"
            />
          </g>
        </g>

        <g className="atmo-cloud-gentle" opacity="0.86">
          {/* Far-left warm breeze puff */}
          <g transform="translate(48, 128) scale(0.84)">
            <path
              d="M -70 16 C -74 2 -54 -10 -34 -6 C -22 -22 6 -24 22 -10 C 38 -18 60 -10 64 4 C 78 6 76 16 62 18 Z"
              fill="url(#sky-meringue-cloud)"
            />
          </g>
          {/* Right gentle puff */}
          <g transform="translate(1225, 178) scale(0.76)">
            <path
              d="M -68 15 C -72 2 -54 -8 -36 -4 C -24 -20 2 -22 18 -10 C 34 -18 54 -10 58 4 C 70 6 68 15 56 16 Z"
              fill="url(#sky-meringue-cloud)"
              opacity="0.8"
            />
          </g>
        </g>
      </g>

      {/* ==================== 2. TWILIGHT SKY VAULT (DEFAULT — CONCEPT PREVIEW) ==================== */}
      <g className="atmo-fade" opacity={twilightOpacity}>
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-twilight-vert)" />
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-twilight-horiz)" />
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-twilight-sun-bloom)" />

        {/* Dipping Golden-Apricot Sunset Sun near (145, 255) */}
        <g transform="translate(145, 255)">
          <circle className="atmo-sun-halo" r="126" fill="#FFBE6B" opacity="0.22" />
          <circle className="atmo-sun-halo" r="82" fill="#FFD97D" opacity="0.4" />
          <circle r="54" fill="url(#sky-twilight-sun-disc)" />
          {/* Soft sunset cloud-glint band grazing across lower sun rim */}
          <path
            d="M -68 18 Q -18 11 24 17 Q 58 21 82 14"
            fill="none"
            stroke="#FFAB68"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M -52 29 Q 2 24 64 28"
            fill="none"
            stroke="#F58D62"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.52"
          />
        </g>

        {/* Sculpted Coral-Pink & Apricot Streaked Sunset Clouds */}
        <g className="atmo-cloud-slow">
          {/* Warm left-horizon streaked sunset clouds framing the sun */}
          <path
            d="M -95 162 C -45 142 18 144 68 158 C 115 144 175 148 228 164 C 282 162 325 174 345 186 C 280 198 202 192 130 194 C 55 196 -30 192 -95 182 Z"
            fill="url(#sky-sunset-cloud-warm)"
            opacity="0.86"
          />
          <path
            d="M -40 184 Q 55 194 162 189 Q 248 185 332 184"
            fill="none"
            stroke="#FFE99E"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* High coral-lavender cloud banner sweeping toward the lighthouse */}
          <path
            d="M 190 92 C 242 66 322 62 384 82 C 446 60 538 66 592 94 C 655 88 712 104 734 122 C 668 136 584 128 492 130 C 392 132 280 124 190 108 Z"
            fill="url(#sky-sunset-cloud-mauve)"
            opacity="0.78"
          />
          <path
            d="M 225 112 Q 355 128 502 124 Q 618 122 710 118"
            fill="none"
            stroke="#FFBD7E"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.68"
          />
        </g>

        <g className="atmo-cloud-med">
          {/* Glowing tangerine-pink puff above the Surf Club */}
          <path
            d="M 285 184 C 335 162 412 164 466 180 C 516 172 574 182 606 198 C 556 212 480 206 410 208 C 348 209 306 202 285 192 Z"
            fill="url(#sky-sunset-cloud-warm)"
            opacity="0.8"
          />
          <path
            d="M 305 196 Q 418 208 584 198"
            fill="none"
            stroke="#FFE599"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Rosy-violet twilight streak behind the lighthouse peak */}
          <path
            d="M 555 160 C 618 144 686 146 742 160 C 805 152 868 164 908 178 C 845 188 765 182 688 184 C 625 185 578 178 555 168 Z"
            fill="url(#sky-sunset-cloud-mauve)"
            opacity="0.64"
          />
        </g>

        <g className="atmo-cloud-gentle">
          {/* Upper-left sunset feather streak */}
          <path
            d="M -60 72 C 18 48 112 52 178 72 C 234 64 294 76 322 92 C 248 104 152 96 68 98 C 12 100 -34 92 -60 82 Z"
            fill="url(#sky-sunset-cloud-warm)"
            opacity="0.72"
          />
          {/* Soft violet dusk wisps on the right */}
          <path
            d="M 885 138 C 948 126 1022 130 1084 144 C 1028 156 942 154 885 146 Z"
            fill="#5C4484"
            opacity="0.42"
          />
        </g>
      </g>

      {/* ==================== 3. NIGHT SKY VAULT ==================== */}
      <g className="atmo-fade" opacity={nightOpacity}>
        <rect x="-200" y="-200" width="2000" height="760" fill="url(#sky-night-vert)" />

        {/* Subtle Southern Hemisphere Milky Way star-dust veil sweeping behind Crux */}
        <path
          d="M 760 350 C 885 245 1010 140 1165 25 C 1275 -55 1390 -135 1520 -195 L 1680 -105 C 1515 10 1375 110 1235 210 C 1105 300 985 375 880 430 Z"
          fill="url(#sky-milky-way)"
          filter="url(#sky-soft-blur)"
        />

        {/* Glowing Warm Silver Crescent Moon near (155, 195) */}
        <g transform="translate(0, 0)">
          <circle
            className="atmo-sun-halo"
            cx="155"
            cy="195"
            r="118"
            fill="url(#sky-night-moon-halo)"
          />
          {/* Subtle earthshine full disc behind crescent */}
          <circle cx="155" cy="195" r="32" fill="#2A396E" opacity="0.45" />
          {/* Luminous crescent moon */}
          <circle
            cx="155"
            cy="195"
            r="33"
            fill="#FFF8E2"
            mask="url(#sky-crescent-mask)"
            filter="url(#warm-glow)"
          />
          <circle
            cx="155"
            cy="195"
            r="33"
            fill="#FFFFFF"
            opacity="0.45"
            mask="url(#sky-crescent-mask)"
          />
        </g>

        {/* Velvety silver-rimmed night cloud wisps */}
        <g className="atmo-cloud-slow" opacity="0.52">
          <path
            d="M -30 238 C 32 222 108 224 166 238 C 218 232 272 242 296 254 C 228 264 136 258 60 258 C 12 258 -16 252 -30 245 Z"
            fill="#1D2A5C"
          />
          <path
            d="M 18 236 Q 112 224 236 240"
            fill="none"
            stroke="#A8C7F0"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
        <g className="atmo-cloud-med" opacity="0.42">
          <path
            d="M 410 144 C 474 128 552 132 612 146 C 668 140 722 150 752 162 C 674 170 578 164 494 166 C 446 166 420 158 410 150 Z"
            fill="#18224E"
          />
          <path
            d="M 442 142 Q 555 130 688 148"
            fill="none"
            stroke="#8FB2E6"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.42"
          />
        </g>
      </g>

      {/* ==================== 4. STARFIELD & SOUTHERN CROSS (CRUX) ==================== */}
      {/* Emerging gently in Twilight and shining brilliantly in Starry Night */}
      <g
        id="layer-stars-and-crux"
        className="atmo-fade"
        opacity={isNight ? 1 : isTwilight ? 0.56 : 0}
      >
        {/* Ambient starfield */}
        {AMBIENT_STARS.map((star, idx) => {
          const baseVis = isNight ? 1 : star.twilightVisible ? 0.82 : 0.12;
          return (
            <g
              key={idx}
              className="atmo-star-twinkle"
              opacity={baseVis}
              style={
                {
                  '--star-dur': `${star.dur}s`,
                  '--star-delay': `${star.delay}s`,
                } as React.CSSProperties
              }
            >
              {star.sparkle ? (
                <>
                  <circle cx={star.x} cy={star.y} r={star.r * 3.1} fill="url(#sky-star-halo)" opacity="0.5" />
                  <path d={starDiamondPath(star.x, star.y, star.r * 3.6, 0.22)} fill={star.color} />
                </>
              ) : (
                <circle cx={star.x} cy={star.y} r={star.r} fill={star.color} />
              )}
            </g>
          );
        })}

        {/* Iconic Southern Cross (Crux) + The Two Pointers (Alpha & Beta Centauri) */}
        <g
          id="southern-cross-constellation"
          aria-label="Southern Cross constellation and Pointers"
          opacity={isNight ? 1 : 0.85}
        >
          {/* Gossamer constellation guide threads (stronger in Night, whispered in Twilight) */}
          <g
            stroke="#A8CEFF"
            strokeWidth="1.05"
            strokeDasharray="3.5 5.5"
            strokeLinecap="round"
            opacity={isNight ? 0.36 : 0.16}
          >
            {/* Crux spine: Gacrux -> Acrux */}
            <line x1="1048" y1="72" x2="1012" y2="186" />
            {/* Crux crossbar: Mimosa -> Imai */}
            <line x1="966" y1="118" x2="1082" y2="128" />
            {/* Pointers line: Alpha Centauri -> Beta Centauri */}
            <line x1="1202" y1="194" x2="1144" y2="164" />
          </g>

          {/* The 5 stars of Crux + 2 Pointers */}
          {SOUTHERN_CROSS_STARS.map((star) => (
            <g
              key={star.id}
              data-star={star.id}
              className="atmo-crux-star"
              style={
                {
                  '--star-dur': `${star.dur}s`,
                  '--star-delay': `${star.delay}s`,
                } as React.CSSProperties
              }
            >
              {/* Soft celestial halo */}
              <circle
                cx={star.x}
                cy={star.y}
                r={star.rayLen * 1.15}
                fill="url(#sky-star-halo)"
                opacity={isNight ? 0.72 : 0.42}
              />
              {/* Secondary diagonal twinkle cross */}
              <path
                d={starDiamondPath(star.x, star.y, star.rayLen * 0.56, 0.2)}
                fill={star.color}
                opacity="0.72"
                transform={`rotate(45 ${star.x} ${star.y})`}
              />
              {/* Primary 4-point star sparkle */}
              <path d={starDiamondPath(star.x, star.y, star.rayLen, 0.2)} fill={star.color} />
              {/* Luminous core */}
              <circle cx={star.x} cy={star.y} r={star.r * 0.72} fill="#FFFFFF" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};
