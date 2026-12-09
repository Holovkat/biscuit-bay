import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './headland.css';

const LOLLY_COLORS = ['#FF4D5E', '#3CE0EC', '#FFD166', '#5AE082'];

const EAVE_BULBS = [
  { x: 990, y: 428 },
  { x: 1018, y: 432 },
  { x: 1046, y: 430 },
  { x: 1074, y: 433 },
  { x: 1102, y: 431 },
  { x: 1130, y: 434 },
  { x: 1158, y: 432 },
  { x: 1185, y: 435 },
  { x: 1212, y: 432 },
  { x: 1240, y: 434 },
  { x: 1268, y: 431 },
  { x: 1296, y: 433 },
  { x: 1324, y: 430 },
  { x: 1352, y: 432 },
  { x: 1380, y: 428 },
];

const FROST_SPARKLES = [
  { x: 1324, y: 492, dx: '-22px', delay: '0.06s', scale: 1.0 },
  { x: 1340, y: 490, dx: '-9px', delay: '0.16s', scale: 1.15 },
  { x: 1352, y: 490, dx: '2px', delay: '0.02s', scale: 0.92 },
  { x: 1364, y: 491, dx: '14px', delay: '0.22s', scale: 1.1 },
  { x: 1376, y: 493, dx: '24px', delay: '0.12s', scale: 0.88 },
];

function getBulbColor(pattern: LightPattern, idx: number): string {
  if (pattern === 'lolly') {
    return LOLLY_COLORS[idx % LOLLY_COLORS.length];
  }
  return idx % 2 === 0 ? '#FFD166' : '#FFF5C4';
}

/**
 * Layer 2 — Christmas Barbie & Esky Pavilion (bounds x: 965..1405, y: 318..568).
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const BarbiePavilion: React.FC<LandmarkComponentProps> = ({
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
      onSelect('barbie');
    }
  };

  const isNight = timeOfDay === 'night';
  const isTwilight = timeOfDay === 'twilight';

  const interiorGlowOpacity = isNight ? 0.42 : isTwilight ? 0.28 : 0.08;
  const bulbHaloOpacity = isNight ? 0.56 : isTwilight ? 0.36 : 0.14;
  const emberIntensity = isBursting ? 1 : isNight ? 0.96 : isTwilight ? 0.82 : 0.52;

  const bulbClass =
    lightPattern === 'chase'
      ? 'hl-bulb--chase'
      : lightPattern === 'lolly'
        ? 'hl-bulb--lolly'
        : 'hl-bulb--warm';

  return (
    <g data-spot-wrapper="barbie">
      <defs>
        {/* Hipped roof clip path for red tiles & scalloped icing courses */}
        <clipPath id="bbq-roof-clip">
          <path d="M972 418 L1068 332 L1302 332 L1398 418 Z" />
        </clipPath>

        {/* Warm cozy glow underneath the pavilion eaves */}
        <radialGradient id="bbq-canopy-glow" cx="50%" cy="18%" r="72%">
          <stop offset="0%" stopColor="#FFE699" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#FFB84D" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#EA8C38" stopOpacity="0" />
        </radialGradient>

        {/* Glowing charcoal BBQ ember bed gradient */}
        <radialGradient id="bbq-ember-glow" cx="50%" cy="55%" r="58%">
          <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#FF7A24" stopOpacity="0.86" />
          <stop offset="82%" stopColor="#D63333" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#D63333" stopOpacity="0" />
        </radialGradient>

        {/* Gingerbread gable signboard frosted face */}
        <linearGradient id="bbq-sign-face" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="62%" stopColor="#FBF0DC" />
          <stop offset="100%" stopColor="#EED7B4" />
        </linearGradient>

        {/* Dark cast-iron gingerbread BBQ finish */}
        <linearGradient id="bbq-iron-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6D4430" />
          <stop offset="48%" stopColor="#4A2B1D" />
          <stop offset="100%" stopColor="#2E1910" />
        </linearGradient>

        {/* Golden-orange grilled prawn gradient */}
        <linearGradient id="bbq-prawn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFBE6B" />
          <stop offset="55%" stopColor="#F27238" />
          <stop offset="100%" stopColor="#C93E1E" />
        </linearGradient>

        {/* Glossy crimson Esky highlight */}
        <linearGradient id="bbq-esky-shine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF9696" stopOpacity="0.44" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="68%" stopColor="#9E1D1D" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#5C0E0E" stopOpacity="0.34" />
        </linearGradient>

        {/* Selection golden aura */}
        <radialGradient id="bbq-select-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE699" stopOpacity="0.72" />
          <stop offset="62%" stopColor="#FFD166" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g
        id="landmark-barbie"
        className={`village-spot${isSelected ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Christmas Barbie & Esky Pavilion${isDiscovered ? ' (discovered)' : ''}`}
        aria-pressed={isSelected}
        data-time-of-day={timeOfDay}
        data-light-pattern={lightPattern}
        data-action-pulse={actionPulse}
        onClick={() => onSelect('barbie')}
        onKeyDown={handleKeyDown}
      >
      {/* Full pavilion archway hit area so clicking anywhere inside the open BBQ shelter selects it */}
      <rect x="984" y="340" width="398" height="214" fill="transparent" />

      {/* ===== Selection Golden Aura ===== */}
      {isSelected && (
        <ellipse
          cx="1186"
          cy="452"
          rx="212"
          ry="126"
          fill="url(#bbq-select-aura)"
          className="hl-selected-aura"
          pointerEvents="none"
        />
      )}

      {/* ===== Grounding Contact Shadows & Sandy Clearing ===== */}
      <ellipse
        cx="1190"
        cy="556"
        rx="204"
        ry="18"
        fill="#3B1F0E"
        opacity="0.32"
        filter="url(#soft-shadow)"
      />
      {/* Warm compacted gingerbread-sand pavilion apron */}
      <ellipse
        cx="1192"
        cy="552"
        rx="192"
        ry="13"
        fill="#D48C4F"
        opacity="0.42"
      />

      {/* ===== Rear Open-Air Gingerbread Support Posts (Depth Layer) ===== */}
      <g opacity="0.88">
        <rect
          x="1044"
          y="424"
          width="12"
          height="122"
          rx="3"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        <rect
          x="1312"
          y="424"
          width="12"
          height="122"
          rx="3"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        {/* Back beam */}
        <rect
          x="1040"
          y="426"
          width="288"
          height="10"
          rx="3"
          fill="#6B3516"
          opacity="0.78"
        />
      </g>

      {/* ===== Warm Cozy Under-Canopy Interior Glow (Time-of-Day Reactive) ===== */}
      <path
        d="M1014 426 L1360 426 L1378 552 L996 552 Z"
        fill="url(#bbq-canopy-glow)"
        opacity={interiorGlowOpacity}
        pointerEvents="none"
      />

      {/* ===== Left Interior: Sizzling Australian BBQ Grill ===== */}
      <g id="barbie-grill">
        {/* Soft shadow beneath grill */}
        <ellipse
          cx="1098"
          cy="552"
          rx="42"
          ry="7"
          fill="#3B1F0E"
          opacity="0.45"
        />

        {/* Lower gingerbread-iron frame legs & condiment shelf */}
        <path
          d="M1066 508 L1060 551 M1130 508 L1136 551 M1076 508 L1073 547 M1120 508 L1123 547"
          stroke="#3B1F0E"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* Side wooden prep tray */}
        <rect
          x="1048"
          y="497"
          width="15"
          height="6"
          rx="2"
          fill="url(#gingerbread-light)"
          stroke="#5A2D12"
          strokeWidth="1.1"
        />
        {/* Lower shelf with tomato sauce & mustard bottles */}
        <rect
          x="1064"
          y="532"
          width="68"
          height="5.5"
          rx="2"
          fill="#5A3320"
          stroke="#3B1F0E"
          strokeWidth="1"
        />
        {/* Mini Aussie tomato sauce bottle */}
        <rect x="1080" y="519" width="7" height="13" rx="2" fill="#D63333" />
        <polygon points="1082,519 1083.5,514 1085,519" fill="#D63333" />
        {/* Mini mustard bottle */}
        <rect x="1092" y="521" width="6.5" height="11" rx="2" fill="#F5C43B" />

        {/* BBQ raised back wind-guard */}
        <path
          d="M1062 490 L1062 478 Q1098 474 1134 478 L1134 490 Z"
          fill="url(#bbq-iron-grad)"
          stroke="#3B1F0E"
          strokeWidth="1.4"
        />
        <line
          x1="1066"
          y1="480"
          x2="1130"
          y2="480"
          stroke="#FFF8EE"
          strokeWidth="1.2"
          opacity="0.55"
        />

        {/* Firebox body */}
        <path
          d="M1058 490 L1138 490 L1133 513 Q1098 518 1063 513 Z"
          fill="url(#bbq-iron-grad)"
          stroke="#2A140A"
          strokeWidth="1.6"
        />
        {/* Piped white control knobs on BBQ front panel */}
        <circle cx="1077" cy="503" r="3" fill="#FFF8EE" stroke="#3B1F0E" strokeWidth="1" />
        <circle cx="1091" cy="504" r="3" fill="#FFF8EE" stroke="#3B1F0E" strokeWidth="1" />
        <circle cx="1105" cy="504" r="3" fill="#FFF8EE" stroke="#3B1F0E" strokeWidth="1" />
        <circle cx="1119" cy="503" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="1" />

        {/* Glowing warm amber embers beneath grill grate */}
        <g transform="translate(1098, 491)">
          <ellipse
            key={isBursting ? `bbq-ember-${actionPulse}` : 'bbq-ember-idle'}
            cx="0"
            cy="0"
            rx="34"
            ry="11"
            fill="url(#bbq-ember-glow)"
            opacity={emberIntensity}
            filter="url(#warm-glow)"
            className={isBursting ? 'bbq-ember-burst' : 'bbq-ember-idle'}
          />
          {/* Individual glowing coal pips */}
          <circle cx="-18" cy="1" r="2.8" fill="#FF7A24" opacity={emberIntensity} />
          <circle cx="-7" cy="2" r="3.2" fill="#FFD166" opacity={emberIntensity} />
          <circle cx="6" cy="1" r="3" fill="#FF6B2B" opacity={emberIntensity} />
          <circle cx="19" cy="2" r="2.6" fill="#FFD166" opacity={emberIntensity} />
        </g>

        {/* Grill hotplate rim & iron grate lines */}
        <ellipse
          cx="1098"
          cy="490"
          rx="39"
          ry="6.5"
          fill="#3E2317"
          stroke="#C9843B"
          strokeWidth="1.4"
        />
        <path
          d="M1066 490 L1130 490 M1072 487 L1124 487 M1072 493 L1124 493"
          stroke="#2A140A"
          strokeWidth="1.3"
        />

        {/* Sizzling Aussie Christmas Snags (Sausages) on right side of hotplate */}
        <g>
          <rect
            x="1106"
            y="483"
            width="18"
            height="6.2"
            rx="3.1"
            transform="rotate(-8 1115 486)"
            fill="#A8421E"
            stroke="#5A220D"
            strokeWidth="1"
          />
          <path
            d="M1110 484 L1112 488 M1116 483 L1118 487"
            stroke="#3B1F0E"
            strokeWidth="1"
            opacity="0.7"
          />
          <rect
            x="1102"
            y="488"
            width="17"
            height="5.8"
            rx="2.9"
            transform="rotate(6 1110 491)"
            fill="#BA4D25"
            stroke="#5A220D"
            strokeWidth="1"
          />
        </g>

        {/* Sizzling Golden-Orange Christmas Prawns (flip into air on actionPulse!) */}
        {/* Prawn 1 (left) */}
        <g transform="translate(1078, 487)">
          <g
            key={isBursting ? `prawn-1-${actionPulse}` : 'prawn-1-rest'}
            className={isBursting ? 'bbq-prawn-flip-1' : undefined}
          >
            <path
              d="M-8 1 C-9 -6 2 -9 8 -4 C11 -1 10 4 6 5 C3 6 1 3 2 1 C3 -1 0 -3 -3 -1 C-4 0 -4 3 -6 3 Z"
              fill="url(#bbq-prawn-grad)"
              stroke="#7A240E"
              strokeWidth="1"
            />
            {/* Coral stripes */}
            <path
              d="M-3 -5 L-1 -2 M2 -6 L3 -2 M6 -4 L5 -1"
              stroke="#FFF2DC"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Tail fan */}
            <path d="M-8 1 L-12 -2 L-11 3 Z" fill="#D63333" />
          </g>
        </g>

        {/* Prawn 2 (center) */}
        <g transform="translate(1096, 486)">
          <g
            key={isBursting ? `prawn-2-${actionPulse}` : 'prawn-2-rest'}
            className={isBursting ? 'bbq-prawn-flip-2' : undefined}
          >
            <path
              d="M-7 2 C-8 -5 3 -8 8 -3 C11 0 9 5 5 5 C2 5 1 2 2 0 C3 -2 -1 -3 -3 -1 C-4 0 -4 2 -6 3 Z"
              fill="url(#bbq-prawn-grad)"
              stroke="#7A240E"
              strokeWidth="1"
            />
            <path
              d="M-2 -4 L0 -1 M3 -5 L4 -1"
              stroke="#FFF2DC"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path d="M-7 2 L-11 -1 L-10 4 Z" fill="#D63333" />
          </g>
        </g>

      </g>

      {/* ===== Center Interior: Gingerbread Gingham Picnic Table & Feast ===== */}
      <g id="barbie-picnic-table">
        {/* Contact shadow under picnic table */}
        <ellipse
          cx="1224"
          cy="552"
          rx="72"
          ry="8"
          fill="#3B1F0E"
          opacity="0.38"
        />

        {/* Sturdy gingerbread A-frame table legs */}
        <path
          d="M1178 516 L1166 551 M1270 516 L1282 551 M1184 516 L1194 551 M1264 516 L1254 551"
          stroke="url(#wood-cinnamon)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Crossbar */}
        <line
          x1="1170"
          y1="538"
          x2="1278"
          y2="538"
          stroke="#7C3F19"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Front gingerbread bench plank */}
        <rect
          x="1156"
          y="526"
          width="136"
          height="9"
          rx="3"
          fill="url(#gingerbread-base)"
          stroke="#5A2D12"
          strokeWidth="1.4"
          filter="url(#biscuit-grain)"
        />
        {/* Piped icing highlight along bench edge */}
        <line
          x1="1159"
          y1="528"
          x2="1289"
          y2="528"
          stroke="#FFF8EE"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Red-and-White Gingham Tablecloth Top & Drape */}
        <g>
          {/* Perspective top plane of tablecloth */}
          <polygon
            points="1162,494 1286,494 1296,506 1152,506"
            fill="url(#picnic-gingham)"
            stroke="#9E1D1D"
            strokeWidth="1.2"
          />
          {/* Front hanging gingham skirt */}
          <path
            d="M1152 506 L1296 506 L1294 524 Q1282 528 1270 523 Q1258 528 1246 523 Q1234 528 1224 523 Q1212 528 1200 523 Q1188 528 1176 523 Q1164 528 1154 523 Z"
            fill="url(#picnic-gingham)"
            stroke="#9E1D1D"
            strokeWidth="1.2"
          />
          {/* Piped white lace trim along hem of tablecloth */}
          <path
            d="M1154 523 Q1164 528 1176 523 Q1188 528 1200 523 Q1212 528 1224 523 Q1234 528 1246 523 Q1258 528 1270 523 Q1282 528 1294 524"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Subtle shadow right under table lip */}
          <line
            x1="1153"
            y1="507"
            x2="1295"
            y2="507"
            stroke="#5A1414"
            strokeWidth="2"
            opacity="0.28"
          />
        </g>

        {/* Feast Centerpiece 1: Mini Whipped-Meringue Pavlova */}
        <g transform="translate(1196, 496)">
          {/* Biscuit pedestal plate */}
          <ellipse cx="0" cy="4" rx="16" ry="4" fill="#FFF8EE" stroke="#B86B35" strokeWidth="1.2" />
          {/* Crisp meringue pavlova nest */}
          <path
            d="M-13 2 Q-14 -9 -6 -11 Q0 -15 6 -11 Q14 -9 13 2 Z"
            fill="url(#meringue-swirl)"
            stroke="#D48C4F"
            strokeWidth="1"
          />
          {/* Whipped cream top swirl */}
          <path
            d="M-8 -8 Q0 -16 8 -8"
            fill="#FFFFFF"
            stroke="#F2DFC2"
            strokeWidth="1"
          />
          {/* Ruby strawberries & mint leaf */}
          <circle cx="-4.5" cy="-10" r="2.7" fill="#D63333" />
          <circle cx="4.5" cy="-10" r="2.7" fill="#E63946" />
          <circle cx="0" cy="-13" r="2.8" fill="#FF4D5E" />
          <ellipse cx="8" cy="-8" rx="3" ry="1.5" transform="rotate(-25 8 -8)" fill="#4A7C59" />
        </g>

        {/* Feast Centerpiece 2: Fresh Aussie Summer Salad Bowl */}
        <g transform="translate(1246, 495)">
          {/* Fluffy green salad leaves & cherry tomatoes */}
          <circle cx="-11" cy="-8" r="6" fill="#5D9A6B" />
          <circle cx="-3" cy="-11" r="6.5" fill="#70B27D" />
          <circle cx="6" cy="-10" r="6" fill="#4A7C59" />
          <circle cx="12" cy="-7" r="5" fill="#639873" />
          <circle cx="-6" cy="-10" r="2.3" fill="#FF4D5E" />
          <circle cx="4" cy="-12" r="2.4" fill="#FFD166" />
          <circle cx="9" cy="-9" r="2.2" fill="#D63333" />
          {/* Gingerbread ceramic bowl */}
          <path
            d="M-18 -6 L18 -6 C16 5 10 8 0 8 C-10 8 -16 5 -18 -6 Z"
            fill="url(#gingerbread-light)"
            stroke="#7C3F19"
            strokeWidth="1.3"
          />
          <path
            d="M-16 -2 Q0 2 16 -2"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="1.5"
            strokeDasharray="3 2.5"
          />
        </g>

        {/* Festive Christmas Crackers / Bonbons on the table corners */}
        <g transform="translate(1169, 500) rotate(-8)">
          <polygon points="-9,-3 -5,0 -9,3" fill="#F5C43B" />
          <polygon points="9,-3 5,0 9,3" fill="#F5C43B" />
          <rect x="-5" y="-3" width="10" height="6" rx="1.5" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.8" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#FFE169" strokeWidth="1.6" />
        </g>
        <g transform="translate(1277, 500) rotate(9)">
          <polygon points="-9,-3 -5,0 -9,3" fill="#D63333" />
          <polygon points="9,-3 5,0 9,3" fill="#D63333" />
          <rect x="-5" y="-3" width="10" height="6" rx="1.5" fill="#1BA8B8" stroke="#FFF8EE" strokeWidth="0.8" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#FFE169" strokeWidth="1.6" />
        </g>
      </g>

      {/* ===== Right Side: Glossy Crimson Aussie Esky Cooler ===== */}
      <g id="barbie-esky">
        {/* Ground contact shadow */}
        <ellipse
          cx="1348"
          cy="554"
          rx="42"
          ry="7.5"
          fill="#3B1F0E"
          opacity="0.44"
        />

        {/* Glossy crimson Esky body */}
        <rect
          x="1308"
          y="505"
          width="78"
          height="47"
          rx="7"
          fill="url(#candy-red)"
          stroke="#8E1919"
          strokeWidth="1.8"
        />
        <rect
          x="1308"
          y="505"
          width="78"
          height="47"
          rx="7"
          fill="url(#bbq-esky-shine)"
        />
        {/* Piped white icing side trims & molded horizontal rib */}
        <path
          d="M1313 511 L1313 546 M1381 511 L1381 546"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.82"
        />
        <line
          x1="1310"
          y1="544"
          x2="1384"
          y2="544"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Molded side carry handles */}
        <path
          d="M1308 518 L1303 518 L1303 531 L1308 531"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1386 518 L1391 518 L1391 531 L1386 531"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated Piped Royal-Icing Lid & Silver Latch (hops on actionPulse!) */}
        <g transform="translate(1347, 502)">
          <g
            key={isBursting ? `esky-lid-${actionPulse}` : 'esky-lid-rest'}
            className={isBursting ? 'bbq-esky-lid-hop' : undefined}
          >
            {/* Lid overhanging royal-icing cap */}
            <rect
              x="-42"
              y="-10"
              width="84"
              height="16"
              rx="6"
              fill="url(#icing-cream)"
              stroke="#B86B35"
              strokeWidth="1.6"
              filter="url(#icing-shadow)"
            />
            {/* Top molded bevel highlight */}
            <line
              x1="-34"
              y1="-5.5"
              x2="34"
              y2="-5.5"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Frosty cool turquoise glint along lid rim */}
            <line
              x1="-36"
              y1="2.5"
              x2="36"
              y2="2.5"
              stroke="#A9EAF2"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.78"
            />
            {/* Gleaming silver center latch */}
            <rect
              x="-7"
              y="1"
              width="14"
              height="11"
              rx="2.5"
              fill="#E8F1F7"
              stroke="#5D7487"
              strokeWidth="1.4"
            />
            <line
              x1="-3.5"
              y1="5.5"
              x2="3.5"
              y2="5.5"
              stroke="#7A93A8"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Frosty Sparkle Stars popping out of the Esky on actionPulse */}
        {isBursting && (
          <g key={`esky-frost-${actionPulse}`} pointerEvents="none">
            {FROST_SPARKLES.map((s, idx) => (
              <g key={`frost-${idx}`} transform={`translate(${s.x}, ${s.y})`}>
                <g
                  className="bbq-frost-sparkle"
                  style={
                    {
                      animationDelay: s.delay,
                      '--frost-dx': s.dx,
                    } as React.CSSProperties
                  }
                >
                  <g transform={`scale(${s.scale})`}>
                    <path
                      d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
                      fill={idx % 2 === 0 ? '#E8FCFF' : '#7EE8F5'}
                      stroke="#FFFFFF"
                      strokeWidth="0.9"
                    />
                  </g>
                </g>
              </g>
            ))}
          </g>
        )}
      </g>

      {/* ===== Front Gingerbread Verandah Posts with Piped Icing Zigzags ===== */}
      <g>
        {[
          { x: 1006, w: 18 },
          { x: 1352, w: 18 },
        ].map((post) => (
          <g key={`bbq-post-${post.x}`}>
            {/* Post base snow cushion */}
            <ellipse
              cx={post.x + post.w / 2}
              cy="552"
              rx="14"
              ry="4.5"
              fill="url(#icing-cream)"
              opacity="0.88"
            />
            {/* Baked cinnamon-gingerbread pillar */}
            <rect
              x={post.x}
              y="420"
              width={post.w}
              height="132"
              rx="4"
              fill="url(#wood-cinnamon)"
              stroke="#5A2D12"
              strokeWidth="1.6"
              filter="url(#biscuit-grain)"
            />
            {/* Piped royal-icing candy-cane zigzag wrap */}
            <path
              d={`M ${post.x + 2} 432 L ${post.x + post.w - 2} 444 L ${post.x + 2} 458 L ${post.x + post.w - 2} 472 L ${post.x + 2} 486 L ${post.x + post.w - 2} 500 L ${post.x + 2} 514 L ${post.x + post.w - 2} 528 L ${post.x + 2} 542`}
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
            />
            {/* Decorative biscuit capital collar */}
            <rect
              x={post.x - 3}
              y="420"
              width={post.w + 6}
              height="8"
              rx="2.5"
              fill="url(#gingerbread-light)"
              stroke="#FFF8EE"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Curved gingerbread corner knee-braces */}
        <path
          d="M1024 426 L1052 426 Q1026 436 1024 460 Z"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M1352 426 L1324 426 Q1350 436 1352 460 Z"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Horizontal baked-gingerbread front lintel beam */}
        <rect
          x="992"
          y="414"
          width="390"
          height="13"
          rx="4"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="2"
          filter="url(#biscuit-grain)"
        />
      </g>

      {/* ===== Draped Under-Eave Fairy Lights ===== */}
      <g>
        {/* Scalloped dark-cocoa wire */}
        <path
          d="M984 424 Q1018 438 1052 424 Q1086 438 1120 424 Q1152 438 1185 424 Q1218 438 1252 424 Q1286 438 1320 424 Q1354 438 1386 424"
          fill="none"
          stroke="#4A2410"
          strokeWidth="1.6"
        />
        {EAVE_BULBS.map((bulb, idx) => {
          const color = getBulbColor(lightPattern, idx);
          return (
            <g key={`bbq-bulb-${idx}`} transform={`translate(${bulb.x}, ${bulb.y})`}>
              <circle
                cx="0"
                cy="0"
                r={isNight ? 7.5 : 5.5}
                fill={color}
                opacity={bulbHaloOpacity}
                filter="url(#warm-glow)"
                className={bulbClass}
                style={{ animationDelay: `${idx * 0.1}s` }}
              />
              <circle
                cx="0"
                cy="0"
                r="3.2"
                fill={color}
                stroke="#FFFDF5"
                strokeWidth="0.9"
                className={bulbClass}
                style={{ animationDelay: `${idx * 0.1}s` }}
              />
            </g>
          );
        })}
      </g>

      {/* ===== Festive Scalloped Red-Tile & Icing-Snow Hipped Roof ===== */}
      <g>
        <g clipPath="url(#bbq-roof-clip)">
          {/* Rich candy-red hipped roof base */}
          <rect
            x="965"
            y="328"
            width="440"
            height="96"
            fill="url(#candy-red)"
          />
          {/* Side hip planes for crisp 3D roof dimension */}
          <polygon
            points="972,418 1068,332 1084,418"
            fill="#FFF0D8"
            opacity="0.16"
          />
          <polygon
            points="1398,418 1302,332 1286,418"
            fill="#4A0A0A"
            opacity="0.24"
          />

          {/* Scalloped royal-icing roof shingle courses */}
          {[348, 366, 384, 402].map((ry, rowIdx) => (
            <path
              key={`bbq-shingle-${ry}`}
              d={Array.from({ length: 18 }, (_, i) => {
                const sx = 966 + i * 24 + (rowIdx % 2) * 12;
                return `M ${sx} ${ry} Q ${sx + 12} ${ry + 11} ${sx + 24} ${ry}`;
              }).join(' ')}
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.72"
            />
          ))}
        </g>

        {/* Whipped royal-icing snow ridges along top crest & hip edges */}
        <path
          d="M972 418 L1068 332 L1302 332 L1398 418"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />
        <path
          d="M1068 332 L1084 416 M1302 332 L1286 416"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.78"
        />

        {/* Scalloped icing-snow drips along front roof eave */}
        <path
          d="M968 416 Q982 426 996 417 Q1010 427 1024 417 Q1038 426 1052 417 Q1066 427 1080 417 Q1094 425 1108 417 Q1122 426 1136 417 Q1150 425 1164 417 Q1178 427 1192 417 Q1206 426 1220 417 Q1234 426 1248 417 Q1262 426 1276 417 Q1290 426 1304 417 Q1318 427 1332 417 Q1346 426 1360 417 Q1374 427 1388 417 L1402 417 L1398 411 L972 411 Z"
          fill="url(#icing-cream)"
          filter="url(#icing-shadow)"
        />

        {/* Festive Holly & Crimson Berry Crown atop the Roof Ridge */}
        <g transform="translate(1185, 330)">
          <ellipse cx="-16" cy="2" rx="12" ry="5.5" transform="rotate(-18 -16 2)" fill="#2F5940" />
          <ellipse cx="16" cy="2" rx="12" ry="5.5" transform="rotate(18 16 2)" fill="#2F5940" />
          <ellipse cx="-9" cy="-4" rx="10" ry="5" transform="rotate(-34 -9 -4)" fill="#4A7C59" />
          <ellipse cx="9" cy="-4" rx="10" ry="5" transform="rotate(34 9 -4)" fill="#4A7C59" />
          <circle cx="-5.5" cy="1" r="4.2" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.9" />
          <circle cx="5.5" cy="1" r="4.2" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.9" />
          <circle cx="0" cy="-3.5" r="4.5" fill="#FF4D5E" stroke="#FFF8EE" strokeWidth="0.9" />
          <circle cx="-1.2" cy="-5" r="1.3" fill="#FFFDF5" opacity="0.85" />
        </g>
      </g>

      {/* ===== Gingerbread Gable Signboard: "Christmas BBQ" ===== */}
      <g transform="translate(1082, 344)">
        {/* Drop shadow */}
        <path
          d="M12 28 Q103 -8 194 28 L194 64 Q103 74 12 64 Z"
          fill="#3B1F0E"
          opacity="0.3"
          transform="translate(0, 4)"
        />
        {/* Baked gingerbread outer frame */}
        <path
          d="M8 28 Q103 -10 198 28 L198 66 Q103 77 8 66 Z"
          fill="url(#gingerbread-base)"
          stroke="#6B3516"
          strokeWidth="2.2"
          filter="url(#biscuit-grain)"
        />
        {/* Frosted piped royal-icing signboard plaque */}
        <path
          d="M15 30 Q103 -2 191 30 L191 61 Q103 70 15 61 Z"
          fill="url(#bbq-sign-face)"
          stroke="#FFF8EE"
          strokeWidth="3.6"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />
        {/* Inner biscuit dot-stitch border */}
        <path
          d="M21 32 Q103 4 185 32 L185 57 Q103 65 21 57 Z"
          fill="none"
          stroke="#C9843B"
          strokeWidth="1.2"
          strokeDasharray="3.5 3.5"
          opacity="0.6"
        />

        {/* Left Holly Sprig & Berries on signboard */}
        <g transform="translate(36, 44)">
          <ellipse cx="-6" cy="-5" rx="8" ry="4" transform="rotate(-35 -6 -5)" fill="#4A7C59" />
          <ellipse cx="4" cy="4" rx="8" ry="4" transform="rotate(24 4 4)" fill="#2F5940" />
          <ellipse cx="-7" cy="4" rx="7" ry="3.5" transform="rotate(18 -7 4)" fill="#589469" />
          <circle cx="-1" cy="0" r="3" fill="#D63333" />
          <circle cx="4" cy="-2" r="2.7" fill="#FF4D5E" />
          <circle cx="1.5" cy="4.5" r="2.6" fill="#D63333" />
        </g>

        {/* Right Toasted Gingerbread BBQ Spatula Icon */}
        <g transform="translate(169, 43) rotate(32)">
          {/* Handle */}
          <rect
            x="-2.2"
            y="1"
            width="4.4"
            height="14"
            rx="2"
            fill="#5A2D12"
            stroke="#FFF8EE"
            strokeWidth="0.9"
          />
          {/* Slotted spatula flipper head */}
          <rect
            x="-6.5"
            y="-12"
            width="13"
            height="13.5"
            rx="2.5"
            fill="#8E4A1F"
            stroke="#3B1F0E"
            strokeWidth="1.2"
          />
          <line x1="-3" y1="-9" x2="-3" y2="-2" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="0" y1="-9" x2="0" y2="-2" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="3" y1="-9" x2="3" y2="-2" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Crisp Fraunces Signboard Typography */}
        <text
          x="103"
          y="33"
          textAnchor="middle"
          fill="#3B1F0E"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="19"
          letterSpacing="-0.01em"
        >
          Christmas
        </text>
        <text
          x="103"
          y="56"
          textAnchor="middle"
          fill="#8E241C"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.04em"
        >
          BBQ
        </text>
      </g>

      {/* ===== Subtle Gold-Icing Discovered Star Badge ===== */}
      {isDiscovered && (
        <g transform="translate(1018, 344)" pointerEvents="none">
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

      {/* Non-interactive grill steam & sizzle bursts kept outside #landmark-barbie for stable bbox */}
      <g id="bbq-steam-layer" pointerEvents="none">
        <g transform="translate(1078, 476)">
          <path
            d="M0 0 Q-5 -9 1 -18 Q6 -26 0 -34"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.72"
            className="bbq-steam-idle"
          />
        </g>
        <g transform="translate(1097, 474)">
          <path
            d="M0 0 Q5 -10 -1 -20 Q-6 -29 2 -38"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.76"
            className="bbq-steam-idle"
            style={{ animationDelay: '0.9s' }}
          />
        </g>
        <g transform="translate(1115, 476)">
          <path
            d="M0 0 Q-4 -8 2 -17 Q6 -25 -1 -33"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.68"
            className="bbq-steam-idle"
            style={{ animationDelay: '1.75s' }}
          />
        </g>

        {isBursting && (
          <g key={`bbq-burst-steam-${actionPulse}`}>
            <g transform="translate(1086, 472)">
              <path
                d="M0 0 Q-10 -12 2 -24 Q10 -34 -3 -46"
                fill="none"
                stroke="#FFFBF0"
                strokeWidth="3.6"
                strokeLinecap="round"
                className="bbq-steam-burst"
              />
            </g>
            <g transform="translate(1105, 472)">
              <path
                d="M0 0 Q10 -13 -2 -26 Q-10 -36 4 -48"
                fill="none"
                stroke="#FFE699"
                strokeWidth="3.2"
                strokeLinecap="round"
                className="bbq-steam-burst"
                style={{ animationDelay: '0.18s' }}
              />
            </g>
            <g transform="translate(1096, 474)">
              <circle cx="-14" cy="-6" r="2.6" fill="#FFD166" className="bbq-steam-burst" />
              <circle
                cx="14"
                cy="-10"
                r="2.2"
                fill="#FFF8EE"
                className="bbq-steam-burst"
                style={{ animationDelay: '0.12s' }}
              />
            </g>
          </g>
        )}
      </g>
    </g>
  );
};
