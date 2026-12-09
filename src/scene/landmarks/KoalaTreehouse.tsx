import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './headland.css';

const LOLLY_COLORS = ['#FF4D5E', '#3CE0EC', '#FFD166', '#5AE082'];

const ROOF_BULBS = [
  { x: 1326, y: 204 },
  { x: 1352, y: 184 },
  { x: 1380, y: 164 },
  { x: 1412, y: 144 },
  { x: 1446, y: 134 },
  { x: 1480, y: 144 },
  { x: 1512, y: 164 },
  { x: 1540, y: 184 },
  { x: 1564, y: 204 },
];

const BALCONY_BULBS = [
  { x: 1342, y: 294 },
  { x: 1370, y: 298 },
  { x: 1400, y: 296 },
  { x: 1430, y: 299 },
  { x: 1460, y: 296 },
  { x: 1490, y: 299 },
  { x: 1520, y: 296 },
  { x: 1548, y: 294 },
];

const LADDER_RUNGS = [
  { y: 22, x: -30, w: 60 },
  { y: 48, x: -31, w: 62 },
  { y: 74, x: -32, w: 64 },
  { y: 100, x: -33, w: 66 },
  { y: 126, x: -34, w: 68 },
  { y: 152, x: -35, w: 70 },
  { y: 178, x: -36, w: 72 },
  { y: 204, x: -37, w: 74 },
];

const DRIFTING_PETALS = [
  { x: 1244, y: 84, kind: 'wattle', sway: '16px', delay: '0.02s' },
  { x: 1296, y: 58, kind: 'gum', sway: '-14px', delay: '0.16s' },
  { x: 1356, y: 74, kind: 'wattle', sway: '18px', delay: '0.08s' },
  { x: 1410, y: 92, kind: 'gum', sway: '-16px', delay: '0.26s' },
  { x: 1488, y: 78, kind: 'wattle', sway: '14px', delay: '0.12s' },
  { x: 1538, y: 96, kind: 'gum', sway: '-18px', delay: '0.32s' },
  { x: 1572, y: 128, kind: 'wattle', sway: '-12px', delay: '0.2s' },
  { x: 1324, y: 230, kind: 'gum', sway: '15px', delay: '0.28s' },
  { x: 1518, y: 242, kind: 'wattle', sway: '-15px', delay: '0.38s' },
];

function getBulbColor(pattern: LightPattern, idx: number): string {
  if (pattern === 'lolly') {
    return LOLLY_COLORS[idx % LOLLY_COLORS.length];
  }
  return idx % 2 === 0 ? '#FFD166' : '#FFF4C2';
}

/** Reusable vibrant Australian crimson flowering-gum starburst blossom */
const GumBlossom: React.FC<{ cx: number; cy: number; scale?: number }> = ({
  cx,
  cy,
  scale = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    {/* Radiating red-coral stamen filaments */}
    {[-78, -56, -34, -12, 12, 34, 56, 78, 108, -108, 140, -140].map((angle) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-15"
          stroke={Math.abs(angle) < 45 ? '#FF5E6C' : '#D63333'}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="0" cy="-15.5" r="1.4" fill="#FFE169" />
      </g>
    ))}
    {/* Soft rosy blossom heart */}
    <circle cx="0" cy="0" r="6.2" fill="#E63946" />
    <circle cx="-1" cy="-1.5" r="3.2" fill="#FF8FA3" opacity="0.82" />
    {/* Delicate royal-icing snow puff dusting the top */}
    <path
      d="M-6 -8 Q0 -13 6 -8 Q3 -5 0 -6 Q-3 -5 -6 -8 Z"
      fill="#FFF8EE"
      opacity="0.9"
    />
  </g>
);

/** Reusable drooping Australian eucalyptus leaf cluster */
const GumLeafSpray: React.FC<{
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  dark?: boolean;
}> = ({ x, y, rotate = 0, scale = 1, dark = false }) => {
  const leafFill = dark ? '#2F5940' : 'url(#gum-leaf-grad)';
  const accentFill = dark ? '#3B6D4E' : '#6EA17D';
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Left drooping lance leaf */}
      <path
        d="M0 0 C-14 6 -24 22 -20 40 C-10 30 -3 16 0 0 Z"
        fill={leafFill}
        stroke="#244632"
        strokeWidth="1"
      />
      <path d="M-2 3 C-10 13 -16 24 -18 35" fill="none" stroke="#9AC4A6" strokeWidth="0.9" opacity="0.7" />
      {/* Center long eucalyptus leaf */}
      <path
        d="M0 0 C-7 16 -5 36 4 50 C11 34 10 16 0 0 Z"
        fill={accentFill}
        stroke="#244632"
        strokeWidth="1"
      />
      <path d="M0 3 C-1 18 1 32 4 45" fill="none" stroke="#B7DBC0" strokeWidth="0.9" opacity="0.75" />
      {/* Right drooping lance leaf */}
      <path
        d="M0 0 C12 8 24 22 22 38 C12 28 5 16 0 0 Z"
        fill={leafFill}
        stroke="#244632"
        strokeWidth="1"
      />
      <path d="M2 3 C10 13 16 23 19 33" fill="none" stroke="#9AC4A6" strokeWidth="0.9" opacity="0.7" />
    </g>
  );
};

/**
 * Layer 2 — Eucalyptus Koala Treehouse (bounds x: 1185..1600, y: -20..585).
 * Includes sturdy eucalyptus bough passing naturally under (1285, 162) for the Kookaburra.
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const KoalaTreehouse: React.FC<LandmarkComponentProps> = ({
  timeOfDay,
  lightPattern,
  isSelected,
  isDiscovered,
  actionPulse,
  onSelect,
}) => {
  const [isBursting, setIsBursting] = useState(false);

  useEffect(() => {
    if (actionPulse <= 0) return;
    setIsBursting(true);
    const timer = window.setTimeout(() => {
      setIsBursting(false);
    }, 2450);
    return () => window.clearTimeout(timer);
  }, [actionPulse]);

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect('treehouse');
    }
  };

  const isNight = timeOfDay === 'night';
  const isTwilight = timeOfDay === 'twilight';

  const windowGlowOpacity = isNight ? 1 : isTwilight ? 0.88 : 0.45;
  const bulbHaloOpacity = isNight ? 0.56 : isTwilight ? 0.36 : 0.14;
  const cubbyBackWarmth = isNight ? 0.72 : isTwilight ? 0.5 : 0.18;

  const bulbClass =
    lightPattern === 'chase'
      ? 'hl-bulb--chase'
      : lightPattern === 'lolly'
        ? 'hl-bulb--lolly'
        : 'hl-bulb--warm';

  return (
    <g
      id="landmark-treehouse"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Eucalyptus Koala Treehouse${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('treehouse')}
      onKeyDown={handleKeyDown}
    >
      <defs>
        {/* Warm cinnamon eucalyptus bark gradient */}
        <linearGradient id="th-bark-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D48B50" />
          <stop offset="28%" stopColor="#A95E2C" />
          <stop offset="72%" stopColor="#7C3F19" />
          <stop offset="100%" stopColor="#4F240C" />
        </linearGradient>

        {/* Soft frosted-icing koala fur gradient */}
        <radialGradient id="th-koala-fur" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#DDD6CE" />
          <stop offset="56%" stopColor="#B3AAA2" />
          <stop offset="100%" stopColor="#827A74" />
        </radialGradient>

        {/* Warm cozy hearth glow inside treehouse cubby */}
        <radialGradient id="th-cubby-glow" cx="55%" cy="52%" r="62%">
          <stop offset="0%" stopColor="#FFE08A" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#D87D2E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#4A210D" stopOpacity="0" />
        </radialGradient>

        {/* Selection golden aura */}
        <radialGradient id="th-select-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE699" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#FFD166" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ===== Selection Golden Aura ===== */}
      {isSelected && (
        <ellipse
          cx="1445"
          cy="275"
          rx="168"
          ry="178"
          fill="url(#th-select-aura)"
          className="hl-selected-aura"
          pointerEvents="none"
        />
      )}

      {/* ===== Grounding Contact Shadow beneath Trunk & Ladder ===== */}
      <ellipse
        cx="1484"
        cy="574"
        rx="106"
        ry="18"
        fill="#3B1F0E"
        opacity="0.38"
        filter="url(#soft-shadow)"
      />

      {/* ===== Back Layer: Deep Shaded Eucalyptus Canopy (Behind Boughs & Roof) ===== */}
      <g>
        <GumLeafSpray x={1216} y={32} rotate={24} scale={1.25} dark />
        <GumLeafSpray x={1268} y={6} rotate={8} scale={1.3} dark />
        <GumLeafSpray x={1335} y={-4} rotate={-12} scale={1.2} dark />
        <GumLeafSpray x={1418} y={-10} rotate={-18} scale={1.28} dark />
        <GumLeafSpray x={1512} y={4} rotate={-22} scale={1.32} dark />
        <GumLeafSpray x={1576} y={46} rotate={-36} scale={1.24} dark />
        <GumLeafSpray x={1232} y={170} rotate={42} scale={1.1} dark />
        <GumLeafSpray x={1568} y={248} rotate={-28} scale={1.15} dark />
      </g>

      {/* ===== Mighty Textured Cinnamon-Bark Trunk & Spreading Gum Boughs ===== */}
      <g filter="url(#biscuit-grain)">
        {/* High arching crown boughs */}
        <path
          d="M1442 152 C1408 82 1352 30 1254 8 L1246 28 C1336 52 1384 98 1418 166 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="1.8"
        />
        <path
          d="M1474 148 C1510 88 1546 56 1598 34 L1602 58 C1556 76 1524 106 1496 164 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="1.8"
        />

        {/*
          STURDY KOOKABURRA PERCH BOUGH:
          Top bark edge sweeps smoothly right beneath Kookaburra's claws at (1285, 158) from (1358, 200) -> (1314, 162) -> (1285, 158) -> (1252, 155) -> (1188, 122).
        */}
        <path
          d="M1426 274
             C1388 228 1356 194 1316 162
             C1298 156 1272 156 1250 153
             C1226 147 1206 135 1188 120
             L1184 139
             C1206 156 1230 172 1256 177
             C1278 180 1298 182 1316 189
             C1350 215 1378 256 1408 308 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Sunlit golden bark top ridge along the Kookaburra perch bough */}
        <path
          d="M1194 126 C1214 142 1236 152 1258 155 C1278 158 1296 158 1314 164 C1346 188 1374 220 1400 254"
          fill="none"
          stroke="#EAB076"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Delicate icing-snow accents flanking the perch (keeping (1285,158) crisp bark for Kookaburra feet) */}
        <path
          d="M1208 135 Q1226 146 1244 151"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="4.2"
          strokeLinecap="round"
          filter="url(#icing-shadow)"
        />
        <path
          d="M1330 175 Q1348 190 1362 204"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#icing-shadow)"
        />
        {/* Small leafy twig extending below the Kookaburra bough */}
        <path
          d="M1264 179 C1242 194 1222 204 1196 206 L1198 214 C1228 212 1250 202 1274 185 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="1.4"
        />

        {/* Lower-left decorative fork tucking under balcony */}
        <path
          d="M1424 358 C1394 334 1364 316 1330 302 L1338 290 C1376 304 1404 322 1434 342 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="1.6"
        />

        {/* Mighty Right Main Bough cradling treehouse & arching off-frame */}
        <path
          d="M1508 358 C1544 334 1574 294 1604 242 L1604 282 C1574 326 1546 364 1516 392 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="2"
        />

        {/* Primary Sculpted Gum Trunk & Flaring Roots */}
        <path
          d="M1420 330
             C1426 402 1422 478 1396 558
             Q1414 574 1446 568
             Q1478 578 1512 568
             Q1546 576 1564 562
             C1534 486 1528 408 1532 332 Z"
          fill="url(#th-bark-grad)"
          stroke="#4E240C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Organic Bark Fissure Lines & Sunlit Gingerbread Highlight */}
        <path
          d="M1438 354 C1442 414 1436 476 1420 554
             M1462 348 C1466 418 1464 492 1460 562
             M1492 356 C1490 426 1496 492 1514 558
             M1514 366 C1512 426 1520 486 1538 554"
          fill="none"
          stroke="#4A210B"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.58"
        />
        <path
          d="M1428 356 C1432 416 1426 478 1408 548"
          fill="none"
          stroke="#EAB076"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.52"
        />
        {/* Cozy bark knot oval */}
        <ellipse
          cx="1496"
          cy="446"
          rx="7"
          ry="12"
          fill="#5A2B0E"
          stroke="#C9843B"
          strokeWidth="1.2"
          opacity="0.7"
        />
      </g>

      {/* ===== Cinnamon-Stick & Royal-Icing Rope Ladder (gently swaying) ===== */}
      <g transform="translate(1455, 344)">
        <g className="th-ladder-sway">
          {/* Soft shadow cast onto trunk behind ladder */}
          <path
            d="M-24 10 L-34 220 M34 10 L44 220"
            stroke="#3B1F0E"
            strokeWidth="5"
            opacity="0.26"
          />

          {/* Left braided royal-icing rope */}
          <path
            d="M-28 0 L-38 220"
            fill="none"
            stroke="#8E4A1F"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M-28 0 L-38 220"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="6 3"
          />

          {/* Right braided royal-icing rope */}
          <path
            d="M28 0 L38 220"
            fill="none"
            stroke="#8E4A1F"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M28 0 L38 220"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="6 3"
          />

          {/* Chunky toasted cinnamon-stick rungs & piped icing lashing knots */}
          {LADDER_RUNGS.map((rung, idx) => (
            <g key={`ladder-rung-${idx}`}>
              {/* Cinnamon stick rung */}
              <rect
                x={rung.x - 5}
                y={rung.y}
                width={rung.w + 10}
                height="11"
                rx="5.5"
                fill="url(#wood-cinnamon)"
                stroke="#4E240C"
                strokeWidth="1.4"
                filter="url(#biscuit-grain)"
              />
              {/* Warm baked icing-sugar highlight along top of rung */}
              <line
                x1={rung.x}
                y1={rung.y + 2.5}
                x2={rung.x + rung.w}
                y2={rung.y + 2.5}
                stroke="#FFF8EE"
                strokeWidth="1.9"
                strokeLinecap="round"
                opacity="0.78"
              />
              {/* Left & right royal-icing rope lashing knots */}
              <rect
                x={rung.x - 1}
                y={rung.y - 1.5}
                width="7"
                height="14"
                rx="3"
                fill="url(#icing-cream)"
                stroke="#8E4A1F"
                strokeWidth="1"
              />
              <rect
                x={rung.x + rung.w - 6}
                y={rung.y - 1.5}
                width="7"
                height="14"
                rx="3"
                fill="url(#icing-cream)"
                stroke="#8E4A1F"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>
      </g>

      {/* ===== Cozy Gingerbread Treehouse Cubby ===== */}
      <g id="treehouse-cubby">
        {/* Angled gingerbread support struts under platform */}
        <path
          d="M1352 336 L1422 368 L1426 356 L1366 330 Z"
          fill="url(#gingerbread-dark)"
          stroke="#4E240C"
          strokeWidth="1.5"
        />
        <path
          d="M1548 336 L1496 368 L1492 356 L1534 330 Z"
          fill="url(#gingerbread-dark)"
          stroke="#4E240C"
          strokeWidth="1.5"
        />

        {/* Baked Gingerbread Cubby Walls */}
        <rect
          x="1346"
          y="188"
          width="206"
          height="136"
          rx="6"
          fill="url(#gingerbread-base)"
          stroke="#6B3516"
          strokeWidth="2"
          filter="url(#biscuit-grain)"
        />
        {/* Horizontal clapboard biscuit seams */}
        {[206, 224, 242, 260, 278].map((wy) => (
          <line
            key={`th-wall-${wy}`}
            x1="1348"
            y1={wy}
            x2="1550"
            y2={wy}
            stroke="#7C3F19"
            strokeWidth="1.2"
            opacity="0.52"
          />
        ))}
        {/* Right-side toasted biscuit shading panel for 3D depth */}
        <rect
          x="1494"
          y="188"
          width="58"
          height="136"
          rx="4"
          fill="#5A2B0E"
          opacity="0.18"
        />

        {/* Cozy Glowing Right Side Window */}
        <g>
          <rect
            x="1503"
            y="222"
            width="38"
            height="54"
            rx="6"
            fill="#4E240C"
            stroke="#FFF8EE"
            strokeWidth="3"
            filter="url(#icing-shadow)"
          />
          <rect
            x="1506"
            y="225"
            width="32"
            height="48"
            rx="3.5"
            fill="url(#window-warm-glow)"
            opacity={0.48 + windowGlowOpacity * 0.52}
            filter={isNight || isTwilight ? 'url(#warm-glow)' : undefined}
          />
          {/* Window mullions */}
          <path
            d="M1522 225 L1522 273 M1506 249 L1538 249"
            stroke="#7C3F19"
            strokeWidth="2.4"
          />
          <path
            d="M1522 225 L1522 273 M1506 249 L1538 249"
            stroke="#FFF8EE"
            strokeWidth="0.9"
            opacity="0.7"
          />
          {/* Piped snow sill */}
          <rect
            x="1499"
            y="274"
            width="46"
            height="6.5"
            rx="3.2"
            fill="url(#icing-cream)"
            stroke="#8E4A1F"
            strokeWidth="1"
          />
        </g>

        {/* Warm Shadowed Cubby Alcove Opening framing our Koala */}
        <g>
          <path
            d="M1366 292 L1366 208 Q1426 184 1486 208 L1486 292 Z"
            fill="#3B1A09"
            stroke="#FFF8EE"
            strokeWidth="3.2"
            strokeLinejoin="round"
            filter="url(#icing-shadow)"
          />
          {/* Cozy warm lantern hearth glow inside the cubby */}
          <ellipse
            cx="1428"
            cy="248"
            rx="54"
            ry="44"
            fill="url(#th-cubby-glow)"
            opacity={cubbyBackWarmth}
          />
          {/* Tiny glowing star lantern hanging from cubby ceiling */}
          <line x1="1426" y1="198" x2="1426" y2="210" stroke="#8E4A1F" strokeWidth="1.3" />
          <circle
            cx="1426"
            cy="213"
            r="4.2"
            fill="#FFD166"
            opacity={0.55 + windowGlowOpacity * 0.45}
            filter="url(#warm-glow)"
          />
        </g>

        {/* ===== Adorable Sleepy Santa-Hat Koala on the Balcony ===== */}
        <g transform="translate(1426, 260)">
          <g
            key={isBursting ? `koala-wake-${actionPulse}` : 'koala-sleep'}
            className={isBursting ? 'th-koala-wake' : 'th-koala-breathe'}
          >
            {/* Plump fuzzy koala shoulders */}
            <ellipse
              cx="0"
              cy="22"
              rx="34"
              ry="20"
              fill="url(#th-koala-fur)"
              stroke="#5A524C"
              strokeWidth="1.5"
            />
            {/* Cream fuzzy tummy patch */}
            <ellipse cx="0" cy="25" rx="18" ry="12" fill="#F2ECE4" opacity="0.88" />

            {/* Big Fluffy Scalloped Koala Ears */}
            {/* Left ear */}
            <g transform="translate(-31, -8)">
              <circle cx="0" cy="0" r="15.5" fill="url(#th-koala-fur)" stroke="#5A524C" strokeWidth="1.5" />
              <path
                d="M-7 -6 Q-12 0 -6 7 Q-2 10 4 6 Q8 0 3 -7 Q-2 -10 -7 -6 Z"
                fill="#FFF8EE"
              />
              {/* Fluffy icing ear tufts */}
              <path
                d="M-13 -4 Q-16 0 -13 5"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
            {/* Right ear */}
            <g transform="translate(31, -8)">
              <circle cx="0" cy="0" r="15.5" fill="url(#th-koala-fur)" stroke="#5A524C" strokeWidth="1.5" />
              <path
                d="M-4 -7 Q2 -10 7 -6 Q12 0 6 7 Q2 10 -4 6 Q-8 0 -4 -7 Z"
                fill="#FFF8EE"
              />
              <path
                d="M13 -4 Q16 0 13 5"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>

            {/* Round Huggable Koala Head */}
            <ellipse
              cx="0"
              cy="-4"
              rx="28"
              ry="24"
              fill="url(#th-koala-fur)"
              stroke="#5A524C"
              strokeWidth="1.6"
            />
            {/* Soft biscuit-cream muzzle highlight */}
            <ellipse cx="0" cy="4" rx="16" ry="11" fill="#E6DFD6" opacity="0.55" />

            {/* Rosy Spiced-Sugar Cheeks */}
            <ellipse cx="-16" cy="4" rx="5.5" ry="3.4" fill="#F28482" opacity="0.48" />
            <ellipse cx="16" cy="4" rx="5.5" ry="3.4" fill="#F28482" opacity="0.48" />

            {/* Eyes: Peaceful curved sleeping lids OR wide twinkling awake eyes */}
            {isBursting ? (
              <g>
                <circle cx="-11.5" cy="-4.5" r="3.4" fill="#2A140A" />
                <circle cx="11.5" cy="-4.5" r="3.4" fill="#2A140A" />
                <circle cx="-10.3" cy="-5.8" r="1.25" fill="#FFFFFF" />
                <circle cx="12.7" cy="-5.8" r="1.25" fill="#FFFFFF" />
                {/* Cheerful happy smile */}
                <path
                  d="M-6.5 9 Q0 14.5 6.5 9"
                  fill="none"
                  stroke="#3B1F0E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                {/* Peaceful snoozing eyelids */}
                <path
                  d="M-15.5 -4 Q-11.5 -0.5 -7.5 -4"
                  fill="none"
                  stroke="#3B1F0E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M7.5 -4 Q11.5 -0.5 15.5 -4"
                  fill="none"
                  stroke="#3B1F0E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Soft contented sleeping smile */}
                <path
                  d="M-4.5 9.5 Q0 12.2 4.5 9.5"
                  fill="none"
                  stroke="#3B1F0E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Iconic Velvety Dark-Cocoa Oval Koala Nose */}
            <ellipse
              cx="0"
              cy="1.5"
              rx="6.2"
              ry="8.6"
              fill="#3B1F0E"
              stroke="#241006"
              strokeWidth="1"
            />
            <ellipse cx="-2" cy="-1.5" rx="2" ry="3" fill="#7D533A" opacity="0.6" />

            {/* Fluffy Crimson & Whipped-Icing Santa Hat */}
            <g transform="translate(0, -21)">
              {/* Slouchy crimson Santa cap */}
              <path
                d="M-22 2 C-20 -18 4 -28 24 -12 C32 -6 36 4 33 10 C27 7 22 4 14 2 Z"
                fill="url(#candy-red)"
                stroke="#8E1919"
                strokeWidth="1.4"
              />
              {/* Soft shine along red hat fold */}
              <path
                d="M-12 -8 C-4 -17 10 -18 19 -11"
                fill="none"
                stroke="#FF9E9E"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.52"
              />
              {/* Bouncy fluffy whipped-icing pom-pom */}
              <g transform="translate(33, 9)">
                <g className={isBursting ? 'th-hat-pom-bounce' : undefined}>
                  <circle
                    cx="0"
                    cy="0"
                    r="7.2"
                    fill="url(#icing-cream)"
                    stroke="#B86B35"
                    strokeWidth="1.1"
                    filter="url(#icing-shadow)"
                  />
                  <circle cx="-2" cy="-2" r="2.2" fill="#FFFFFF" />
                </g>
              </g>
              {/* Scalloped royal-icing Santa hat fur brim */}
              <path
                d="M-24 2 Q-18 -5 -11 0 Q-4 -6 3 0 Q10 -6 17 0 Q23 -4 25 3 Q19 9 12 7 Q4 10 -3 7 Q-11 10 -18 7 Q-24 8 -24 2 Z"
                fill="url(#icing-cream)"
                stroke="#B86B35"
                strokeWidth="1.1"
                filter="url(#icing-shadow)"
              />
            </g>

            {/* Koala Right Waving Paw (lifts up & waves joyfully when awake!) */}
            {isBursting && (
              <g transform="translate(26, 12)">
                <g className="th-koala-wave-paw">
                  <path
                    d="M-2 6 C6 -2 14 -12 12 -22 C10 -28 0 -28 -3 -20 C-6 -12 -6 -2 -2 6 Z"
                    fill="url(#th-koala-fur)"
                    stroke="#5A524C"
                    strokeWidth="1.5"
                  />
                  {/* Cute little paw pads */}
                  <circle cx="5" cy="-19" r="2.2" fill="#5A4E48" />
                  <circle cx="1.5" cy="-16" r="1.6" fill="#5A4E48" />
                  <circle cx="8" cy="-15.5" r="1.6" fill="#5A4E48" />
                </g>
              </g>
            )}
          </g>

          {/* Gentle Idle Snooze "Zzz" Letters drifting up while asleep */}
          {!isBursting && (
            <g pointerEvents="none">
              <g transform="translate(26, -34)">
                <text
                  x="0"
                  y="0"
                  fill="#FFF8EE"
                  fontFamily="var(--font-display)"
                  fontWeight="700"
                  fontSize="12"
                  className="th-zzz-float"
                >
                  z
                </text>
              </g>
              <g transform="translate(35, -45)">
                <text
                  x="0"
                  y="0"
                  fill="#FFE699"
                  fontFamily="var(--font-display)"
                  fontWeight="700"
                  fontSize="14.5"
                  className="th-zzz-float"
                  style={{ animationDelay: '1.2s' }}
                >
                  Z
                </text>
              </g>
            </g>
          )}
        </g>

        {/* ===== Holly-Wreathed Gingerbread Balcony Railing ===== */}
        <g id="treehouse-balcony">
          {/* Baked gingerbread deck floor & piped snow trim */}
          <rect
            x="1322"
            y="322"
            width="248"
            height="14"
            rx="5"
            fill="url(#gingerbread-dark)"
            stroke="#5A2D12"
            strokeWidth="1.6"
            filter="url(#biscuit-grain)"
          />
          <path
            d="M1320 332 Q1338 341 1356 333 Q1374 342 1392 333 Q1410 341 1428 333 Q1446 342 1464 333 Q1482 341 1500 333 Q1518 342 1536 333 Q1554 341 1572 333 L1572 327 L1320 327 Z"
            fill="url(#icing-cream)"
            filter="url(#icing-shadow)"
          />

          {/* Vertical gingerbread balcony balusters */}
          {[
            1334, 1352, 1370, 1388, 1406, 1424, 1442, 1460, 1478, 1496, 1514, 1532, 1550, 1564,
          ].map((bx) => (
            <rect
              key={`th-baluster-${bx}`}
              x={bx}
              y="286"
              width="7"
              height="37"
              rx="2.5"
              fill="url(#gingerbread-base)"
              stroke="#5A2D12"
              strokeWidth="1.1"
            />
          ))}

          {/* Top gingerbread balcony handrail with royal-icing snow cap */}
          <rect
            x="1324"
            y="279"
            width="248"
            height="10"
            rx="4.5"
            fill="url(#gingerbread-light)"
            stroke="#6B3516"
            strokeWidth="1.5"
          />
          <line
            x1="1327"
            y1="281.5"
            x2="1569"
            y2="281.5"
            stroke="#FFF8EE"
            strokeWidth="3.6"
            strokeLinecap="round"
            filter="url(#icing-shadow)"
          />

          {/* Koala's Cozy Fuzzy Paws Resting Right Over the Handrail */}
          <g>
            {/* Left paw always resting gently on the rail */}
            <ellipse
              cx="1400"
              cy="284"
              rx="10.5"
              ry="7.5"
              fill="url(#th-koala-fur)"
              stroke="#5A524C"
              strokeWidth="1.4"
            />
            <path d="M1396 286 L1396 289 M1401 286 L1401 290 M1405 286 L1405 289" stroke="#5A524C" strokeWidth="1.1" strokeLinecap="round" />

            {/* Right paw rests on rail when asleep (lifts to wave during actionPulse!) */}
            {!isBursting && (
              <g>
                <ellipse
                  cx="1452"
                  cy="284"
                  rx="10.5"
                  ry="7.5"
                  fill="url(#th-koala-fur)"
                  stroke="#5A524C"
                  strokeWidth="1.4"
                />
                <path d="M1448 286 L1448 289 M1453 286 L1453 290 M1457 286 L1457 289" stroke="#5A524C" strokeWidth="1.1" strokeLinecap="round" />
              </g>
            )}
          </g>

          {/* Festive Corner Holly & Crimson Berry Clusters on Balcony */}
          {[1340, 1554].map((hx) => (
            <g key={`th-holly-${hx}`} transform={`translate(${hx}, 292)`}>
              <ellipse cx="-8" cy="2" rx="8" ry="4" transform="rotate(-24 -8 2)" fill="#2F5940" />
              <ellipse cx="8" cy="2" rx="8" ry="4" transform="rotate(24 8 2)" fill="#4A7C59" />
              <ellipse cx="0" cy="8" rx="6" ry="3.5" fill="#2F5940" />
              <circle cx="-3.2" cy="1" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.7" />
              <circle cx="3.2" cy="1" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.7" />
              <circle cx="0" cy="-2.2" r="3.2" fill="#FF4D5E" stroke="#FFF8EE" strokeWidth="0.7" />
            </g>
          ))}

          {/* Draped Fairy Bulbs along Balcony Rail */}
          <path
            d="M1334 290 Q1368 302 1400 294 Q1432 302 1460 294 Q1492 302 1520 294 Q1542 301 1558 290"
            fill="none"
            stroke="#4A2410"
            strokeWidth="1.3"
          />
          {BALCONY_BULBS.map((bulb, idx) => {
            const color = getBulbColor(lightPattern, idx + 2);
            return (
              <g key={`th-balc-bulb-${idx}`} transform={`translate(${bulb.x}, ${bulb.y})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={isNight ? 6.5 : 4.8}
                  fill={color}
                  opacity={bulbHaloOpacity}
                  filter="url(#warm-glow)"
                  className={bulbClass}
                  style={{ animationDelay: `${idx * 0.14}s` }}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="2.8"
                  fill={color}
                  stroke="#FFFDF5"
                  strokeWidth="0.8"
                  className={bulbClass}
                  style={{ animationDelay: `${idx * 0.14}s` }}
                />
              </g>
            );
          })}
        </g>

        {/* ===== Pitched Icing-Draped Gingerbread Roof ===== */}
        <g id="treehouse-roof">
          {/* Recessed dark gable underside */}
          <polygon
            points="1318,210 1446,128 1574,210 1552,216 1446,148 1340,216"
            fill="#4E240C"
          />

          {/* Main baked-gingerbread pitched roof slopes */}
          <polygon
            points="1308,208 1446,118 1584,208 1568,216 1446,138 1324,216"
            fill="url(#gingerbread-dark)"
            stroke="#5A2D12"
            strokeWidth="2"
            strokeLinejoin="round"
            filter="url(#biscuit-grain)"
          />

          {/* Thick sumptuous piped royal-icing snow blanket cascading down both roof slopes */}
          <path
            d="M1306 206
               L1446 116
               L1586 206
               Q1575 218 1563 209
               Q1550 202 1538 193
               Q1522 186 1510 176
               Q1494 168 1482 158
               Q1464 148 1446 138
               Q1428 148 1410 158
               Q1398 168 1382 176
               Q1370 186 1354 193
               Q1342 202 1329 209
               Q1317 218 1306 206 Z"
            fill="url(#icing-cream)"
            stroke="#FFFDF8"
            strokeWidth="2"
            strokeLinejoin="round"
            filter="url(#icing-shadow)"
          />
          {/* Piped crimson candy dots tucked along gable trim */}
          {[
            { x: 1346, y: 184 },
            { x: 1380, y: 162 },
            { x: 1414, y: 140 },
            { x: 1478, y: 140 },
            { x: 1512, y: 162 },
            { x: 1546, y: 184 },
          ].map((dot, idx) => (
            <circle
              key={`th-roof-dot-${idx}`}
              cx={dot.x}
              cy={dot.y}
              r="3.2"
              fill={idx % 2 === 0 ? '#D63333' : '#4A7C59'}
              stroke="#FFF8EE"
              strokeWidth="1"
            />
          ))}

          {/* Peak peppermint finial & mini holly */}
          <g transform="translate(1446, 118)">
            <ellipse cx="-8" cy="2" rx="7" ry="3.5" transform="rotate(-24 -8 2)" fill="#4A7C59" />
            <ellipse cx="8" cy="2" rx="7" ry="3.5" transform="rotate(24 8 2)" fill="#4A7C59" />
            <circle cx="0" cy="-2" r="5" fill="url(#candy-red)" stroke="#FFF8EE" strokeWidth="1.6" />
          </g>

          {/* Warm Under-Eave Roof Fairy Lights */}
          <path
            d="M1322 206 L1446 132 L1570 206"
            fill="none"
            stroke="#4A2410"
            strokeWidth="1.3"
          />
          {ROOF_BULBS.map((bulb, idx) => {
            const color = getBulbColor(lightPattern, idx);
            return (
              <g key={`th-roof-bulb-${idx}`} transform={`translate(${bulb.x}, ${bulb.y})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={isNight ? 6.8 : 5}
                  fill={color}
                  opacity={bulbHaloOpacity}
                  filter="url(#warm-glow)"
                  className={bulbClass}
                  style={{ animationDelay: `${idx * 0.13}s` }}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="2.9"
                  fill={color}
                  stroke="#FFFDF5"
                  strokeWidth="0.8"
                  className={bulbClass}
                  style={{ animationDelay: `${idx * 0.13}s` }}
                />
              </g>
            );
          })}
        </g>
      </g>

      {/* ===== Foreground Lush Flowering Red-Gum Canopy & Blossoms ===== */}
      {/* Gently rustles on actionPulse when petals shake down! */}
      <g transform="translate(1440, 120)">
        <g
          key={isBursting ? `th-canopy-rustle-${actionPulse}` : 'th-canopy-idle'}
          className={isBursting ? 'th-bough-shake' : undefined}
        >
          <g transform="translate(-1440, -120)">
            {/* Upper-left framing foliage (leaves clear space around Kookaburra at x:1248..1336, y:74..158) */}
            <GumLeafSpray x={1196} y={42} rotate={34} scale={1.15} />
            <GumLeafSpray x={1232} y={12} rotate={18} scale={1.18} />
            <GumLeafSpray x={1312} y={-8} rotate={-6} scale={1.08} />
            <GumLeafSpray x={1398} y={-8} rotate={-16} scale={1.18} />
            <GumLeafSpray x={1488} y={-4} rotate={-22} scale={1.16} />
            <GumLeafSpray x={1562} y={24} rotate={-32} scale={1.22} />
            <GumLeafSpray x={1590} y={102} rotate={-44} scale={1.15} />

            {/* Lower-left blossom branch below the Kookaburra bough */}
            <GumLeafSpray x={1214} y={182} rotate={38} scale={1.06} />
            <GumLeafSpray x={1248} y={186} rotate={24} scale={0.96} />

            {/* Vibrant Crimson-Coral Australian Flowering Gum Blossoms */}
            <GumBlossom cx={1214} cy={88} scale={1.15} />
            <GumBlossom cx={1242} cy={38} scale={1.05} />
            <GumBlossom cx={1216} cy={202} scale={1.12} />
            <GumBlossom cx={1258} cy={176} scale={0.86} />
            <GumBlossom cx={1366} cy={26} scale={0.95} />
            <GumBlossom cx={1524} cy={46} scale={1.08} />
            <GumBlossom cx={1580} cy={92} scale={1.18} />
            <GumBlossom cx={1586} cy={172} scale={0.98} />

            {/* Golden Aussie Wattle Puffs tucked among eucalyptus leaves */}
            {[
              { x: 1236, y: 112 },
              { x: 1244, y: 120 },
              { x: 1228, y: 122 },
              { x: 1544, y: 74 },
              { x: 1554, y: 82 },
              { x: 1538, y: 84 },
            ].map((w, idx) => (
              <circle
                key={`th-wattle-${idx}`}
                cx={w.x}
                cy={w.y}
                r="4.2"
                fill="#FFD166"
                stroke="#C9843B"
                strokeWidth="0.7"
              />
            ))}
          </g>
        </g>
      </g>

      {/* Lower-right coastal gum-blossom shrub anchoring the right edge */}
      <g>
        <GumLeafSpray x={1554} y={488} rotate={-32} scale={1.05} />
        <GumLeafSpray x={1584} y={504} rotate={-48} scale={1.0} />
        <GumBlossom cx={1566} cy={522} scale={1.02} />
        <GumBlossom cx={1588} cy={544} scale={0.9} />
      </g>

      {/* ===== actionPulse Burst: Cute "G'day!" Royal-Icing Speech Tag & Drifting Petals ===== */}
      {isBursting && (
        <g key={`th-burst-${actionPulse}`} pointerEvents="none">
          {/* Drifting golden wattle puffs & crimson gum petals */}
          {DRIFTING_PETALS.map((p, idx) => (
            <g key={`petal-${idx}`} transform={`translate(${p.x}, ${p.y})`}>
              <g
                className="th-petal-drift"
                style={
                  {
                    animationDelay: p.delay,
                    '--petal-sway': p.sway,
                  } as React.CSSProperties
                }
              >
                {p.kind === 'wattle' ? (
                  <circle
                    cx="0"
                    cy="0"
                    r="4.6"
                    fill="#FFD166"
                    stroke="#FFF8EE"
                    strokeWidth="1"
                  />
                ) : (
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="5.5"
                    ry="2.8"
                    transform="rotate(28)"
                    fill="#FF5E6C"
                    stroke="#FFF8EE"
                    strokeWidth="0.8"
                  />
                )}
              </g>
            </g>
          ))}

          {/* Cute Piped Royal-Icing "G'day!" Speech Tag beside the Treehouse */}
          <g transform="translate(1318, 224)">
            <g className="th-speech-bubble">
              {/* Speech pointer tail pointing toward waving Koala */}
              <polygon
                points="32,8 50,16 34,20"
                fill="#FFF8EE"
                stroke="#8E4A1F"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Scalloped royal-icing speech plaque */}
              <rect
                x="-46"
                y="-18"
                width="86"
                height="40"
                rx="18"
                fill="#FFF8EE"
                stroke="#8E4A1F"
                strokeWidth="2.4"
                filter="url(#icing-shadow)"
              />
              {/* Cover inner seam of tail */}
              <polygon points="30,9 46,16 32,19" fill="#FFF8EE" />
              <text
                x="-3"
                y="7"
                textAnchor="middle"
                fill="#3B1F0E"
                fontFamily="var(--font-display)"
                fontWeight="700"
                fontSize="16"
              >
                G&apos;day!
              </text>
              {/* Tiny golden star accent on speech bubble */}
              <circle cx="-34" cy="-7" r="2.3" fill="#F5C43B" />
              <circle cx="29" cy="-7" r="2.3" fill="#D63333" />
            </g>
          </g>
        </g>
      )}

      {/* ===== Subtle Gold-Icing Discovered Star Badge ===== */}
      {isDiscovered && (
        <g transform="translate(1548, 134)" pointerEvents="none">
          <g className="hl-discovered-badge">
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="#FFF8EE"
              stroke="#8E4A1F"
              strokeWidth="1.8"
              filter="url(#icing-shadow)"
            />
            <polygon
              points="0,-9.5 2.7,-3.1 9.5,-2.6 4.2,1.9 5.9,8.6 0,5 -5.9,8.6 -4.2,1.9 -9.5,-2.6 -2.7,-3.1"
              fill="url(#patrol-gold)"
              stroke="#8E4A1F"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <g transform="translate(6, -7)">
              <circle
                cx="0"
                cy="0"
                r="2.1"
                fill="#FFFDF5"
                className="hl-discovered-star-sparkle"
              />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
