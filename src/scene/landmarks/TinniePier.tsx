import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './beachfront.css';

interface PilingSpec {
  id: string;
  x: number;
  topY: number;
  bottomY: number;
  width: number;
  inWater: boolean;
  hasLantern?: boolean;
  hasHolly?: boolean;
  ropeY?: number;
}

const BACK_PILINGS: ReadonlyArray<PilingSpec> = [
  { id: 'bp1', x: 948, topY: 576, bottomY: 668, width: 22, inWater: false, hasLantern: true, ropeY: 612 },
  { id: 'bp2', x: 1106, topY: 594, bottomY: 696, width: 22, inWater: true, hasLantern: true, ropeY: 632 },
  { id: 'bp3', x: 1272, topY: 612, bottomY: 722, width: 23, inWater: true, hasLantern: true, ropeY: 650 },
  { id: 'bp4', x: 1446, topY: 632, bottomY: 748, width: 24, inWater: true, hasLantern: true, ropeY: 670 },
];

const FRONT_PILINGS: ReadonlyArray<PilingSpec> = [
  { id: 'fp1', x: 924, topY: 604, bottomY: 714, width: 25, inWater: false, hasHolly: true, ropeY: 648 },
  { id: 'fp2', x: 1086, topY: 622, bottomY: 738, width: 26, inWater: true, ropeY: 682 },
  { id: 'fp3', x: 1262, topY: 644, bottomY: 764, width: 26, inWater: true, ropeY: 702 },
  { id: 'fp4', x: 1456, topY: 666, bottomY: 794, width: 28, inWater: true, hasHolly: true, ropeY: 728 },
];

const JETTY_GARLAND_BULBS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 974, y: 606 },
  { x: 1004, y: 615 },
  { x: 1036, y: 618 },
  { x: 1068, y: 615 },
  { x: 1138, y: 624 },
  { x: 1172, y: 634 },
  { x: 1206, y: 636 },
  { x: 1240, y: 632 },
  { x: 1308, y: 644 },
  { x: 1344, y: 654 },
  { x: 1380, y: 656 },
  { x: 1414, y: 652 },
];

const LOLLY_COLORS = ['#FF5D73', '#FFD166', '#3AD6C8', '#FFF8EE', '#FF9847'];

function getBulbColor(pattern: LightPattern, index: number): string {
  if (pattern === 'lolly') {
    return LOLLY_COLORS[index % LOLLY_COLORS.length];
  }
  if (pattern === 'chase') {
    return index % 2 === 0 ? '#FFD166' : '#FFF4C4';
  }
  return index % 3 === 0 ? '#FFE694' : '#FFD166';
}

interface PlankSpec {
  idx: number;
  xBack: number;
  yBack: number;
  xFront: number;
  yFront: number;
  frosted: boolean;
}

const DECK_PLANKS: ReadonlyArray<PlankSpec> = Array.from({ length: 24 }, (_, i) => {
  const t = i / 23;
  return {
    idx: i,
    xBack: 942 + t * 576,
    yBack: 632 + t * 60,
    xFront: 904 + t * 572,
    yFront: 668 + t * 74,
    frosted: i % 4 === 0 || i === 23,
  };
});

/**
 * Layer 3 — Candy-Cane Jetty & Gingerbread Tinnie (bounds x: 895..1545, y: 550..815).
 * Owned by Beachfront Landmarks Builder (TASK-3).
 */
export const TinniePier: React.FC<LandmarkComponentProps> = ({
  timeOfDay,
  lightPattern,
  isSelected,
  isDiscovered,
  actionPulse,
  onSelect,
}) => {
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (actionPulse <= 0) return;
    setIsPulsing(true);
    const timer = window.setTimeout(() => setIsPulsing(false), 2250);
    return () => window.clearTimeout(timer);
  }, [actionPulse]);

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect('jetty');
    }
  };

  const lanternGlowOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.88 : 0.34;
  const fairyOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.92 : 0.44;
  const waterGlowOpacity =
    timeOfDay === 'night' ? 0.56 : timeOfDay === 'twilight' ? 0.34 : 0.1;

  const pulseVariant = actionPulse % 2 === 0 ? 'a' : 'b';
  const tinnieAnimClass = isPulsing
    ? `tp-tinnie-pulse-${pulseVariant}`
    : 'tp-tinnie-ambient';
  const buoyAnimClass = isPulsing
    ? `tp-buoy-pulse-${pulseVariant}`
    : 'tp-buoy-ambient';

  const renderPiling = (p: PilingSpec) => {
    const halfW = p.width / 2;
    const height = p.bottomY - p.topY;
    return (
      <g key={p.id}>
        {/* Submerged water reflection & waterline ripple for bay pilings */}
        {p.inWater && (
          <g pointerEvents="none">
            <rect
              x={p.x - halfW + 2}
              y={p.bottomY - 2}
              width={p.width - 4}
              height="24"
              rx="6"
              fill="#074457"
              opacity={timeOfDay === 'night' ? 0.55 : 0.34}
              filter="url(#soft-shadow)"
            />
            {waterGlowOpacity > 0 && p.hasLantern && (
              <ellipse
                cx={p.x}
                cy={p.bottomY + 12}
                rx="18"
                ry="5.5"
                fill="#FFD166"
                opacity={waterGlowOpacity * 0.62}
                filter="url(#warm-glow)"
              />
            )}
            <ellipse
              className="tp-water-shimmer"
              cx={p.x}
              cy={p.bottomY}
              rx={halfW + 10}
              ry="4.2"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="1.6"
              opacity="0.72"
            />
            <ellipse
              cx={p.x}
              cy={p.bottomY + 4}
              rx={halfW + 16}
              ry="5"
              fill="none"
              stroke="#7EE8F2"
              strokeWidth="1.3"
              opacity="0.48"
            />
          </g>
        )}

        {/* Sand contact shadow for shore pilings */}
        {!p.inWater && (
          <ellipse
            cx={p.x}
            cy={p.bottomY + 2}
            rx={halfW + 8}
            ry="5"
            fill="#4A240E"
            opacity="0.34"
            filter="url(#soft-shadow)"
          />
        )}

        {/* Cylindrical cinnamon-stick / baked-gingerbread piling */}
        <rect
          x={p.x - halfW}
          y={p.topY}
          width={p.width}
          height={height}
          rx={halfW * 0.42}
          fill="url(#wood-cinnamon)"
          stroke="#5A2D12"
          strokeWidth="1.6"
          filter="url(#biscuit-grain)"
        />
        {/* Vertical cinnamon bark highlight & groove */}
        <line
          x1={p.x - halfW * 0.35}
          y1={p.topY + 8}
          x2={p.x - halfW * 0.35}
          y2={p.bottomY - 6}
          stroke="#EAB076"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.45"
        />
        <line
          x1={p.x + halfW * 0.25}
          y1={p.topY + 12}
          x2={p.x + halfW * 0.25}
          y2={p.bottomY - 8}
          stroke="#4A210D"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.52"
        />

        {/* Piped White Royal-Icing Rope Coils wrapped around piling */}
        {p.ropeY && (
          <g filter="url(#icing-shadow)">
            <path
              d={`M${p.x - halfW - 2} ${p.ropeY - 4} Q${p.x} ${p.ropeY + 2} ${p.x + halfW + 2} ${p.ropeY - 4}`}
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d={`M${p.x - halfW - 2} ${p.ropeY + 3} Q${p.x} ${p.ropeY + 9} ${p.x + halfW + 2} ${p.ropeY + 3}`}
              fill="none"
              stroke="#F7E8D0"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={`M${p.x - halfW - 1} ${p.ropeY + 10} Q${p.x} ${p.ropeY + 15} ${p.x + halfW + 1} ${p.ropeY + 10}`}
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Snowy Piped Royal-Icing Cap atop Bollard */}
        <path
          d={`M${p.x - halfW - 3} ${p.topY + 3}
              Q${p.x - halfW * 0.5} ${p.topY - 8} ${p.x} ${p.topY - 6}
              Q${p.x + halfW * 0.5} ${p.topY - 8} ${p.x + halfW + 3} ${p.topY + 3}
              Q${p.x + halfW * 0.6} ${p.topY + 12} ${p.x + 3} ${p.topY + 8}
              Q${p.x - 4} ${p.topY + 13} ${p.x - halfW - 3} ${p.topY + 3} Z`}
          fill="url(#icing-cream)"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          filter="url(#icing-shadow)"
        />

        {/* Glowing Miniature Post Lantern atop Back Pilings */}
        {p.hasLantern && (
          <g transform={`translate(${p.x}, ${p.topY - 8})`}>
            {/* Lantern brass base */}
            <rect x="-6" y="-2" width="12" height="3.5" rx="1.5" fill="#7C3F19" />
            {/* Ambient warm lantern halo in twilight/night */}
            {timeOfDay !== 'arvo' && (
              <circle
                cx="0"
                cy="-9"
                r="15"
                fill="#FFD166"
                opacity={timeOfDay === 'night' ? 0.55 : 0.34}
                filter="url(#warm-glow)"
              />
            )}
            {/* Glowing lantern glass */}
            <rect
              x="-5"
              y="-15"
              width="10"
              height="13"
              rx="2.5"
              fill="url(#window-warm-glow)"
              opacity={0.42 + lanternGlowOpacity * 0.58}
              stroke="#5A2D12"
              strokeWidth="1.4"
            />
            <line x1="0" y1="-15" x2="0" y2="-2" stroke="#5A2D12" strokeWidth="1" />
            {/* Gingerbread lantern cap roof */}
            <path d="M-8 -15 L0 -22 L8 -15 Z" fill="url(#gingerbread-dark)" stroke="#FFF8EE" strokeWidth="1.2" />
            <circle cx="0" cy="-23" r="2" fill="#F5C43B" />
          </g>
        )}

        {/* Festive Holly-and-Berry Garland on Front Shore & Outer End Bollards */}
        {p.hasHolly && (
          <g transform={`translate(${p.x}, ${p.topY + 26})`} filter="url(#icing-shadow)">
            <ellipse cx="-11" cy="2" rx="9" ry="4.5" fill="url(#gum-leaf-grad)" stroke="#244732" strokeWidth="1" transform="rotate(-28 -11 2)" />
            <ellipse cx="11" cy="2" rx="9" ry="4.5" fill="url(#gum-leaf-grad)" stroke="#244732" strokeWidth="1" transform="rotate(28 11 2)" />
            <ellipse cx="-8" cy="11" rx="8" ry="4" fill="#2F5940" transform="rotate(20 -8 11)" />
            <ellipse cx="8" cy="11" rx="8" ry="4" fill="#2F5940" transform="rotate(-20 8 11)" />
            {/* Crimson bow & berries */}
            <path
              d="M0 3 C-9 -5 -13 4 -3 5 Z M0 3 C9 -5 13 4 3 5 Z"
              fill="url(#candy-red)"
              stroke="#FFF8EE"
              strokeWidth="0.9"
            />
            <circle cx="-4" cy="7" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.8" />
            <circle cx="4" cy="7" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.8" />
            <circle cx="0" cy="3" r="3.2" fill="#F25252" stroke="#FFF8EE" strokeWidth="0.8" />
          </g>
        )}
      </g>
    );
  };

  return (
    <g
      id="landmark-jetty"
      className={`village-spot ${isSelected ? 'is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Candy-Cane Jetty & Gingerbread Tinnie${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('jetty')}
      onKeyDown={handleKeyDown}
    >
      <defs>
        <linearGradient id="tp-plank-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DF9B5D" />
          <stop offset="48%" stopColor="#B86B35" />
          <stop offset="100%" stopColor="#7C3F19" />
        </linearGradient>

        <linearGradient id="tp-hull-shade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E69E5E" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#8E4A1F" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4A210D" stopOpacity="0.52" />
        </linearGradient>

        <radialGradient id="tp-buoy-shade" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#3B1F0E" stopOpacity="0.38" />
        </radialGradient>

        <clipPath id="tp-buoy-clip">
          <circle cx="0" cy="0" r="16.5" />
        </clipPath>

        <clipPath id="tp-hull-lower-clip">
          <path d="M-104 -10 Q0 4 98 -8 L84 28 Q-6 44 -86 24 Z" />
        </clipPath>
      </defs>

      {/* ==================== SELECTED GOLDEN WATER AURA ==================== */}
      {isSelected && (
        <ellipse
          className="bf-selected-aura"
          cx="1235"
          cy="742"
          rx="276"
          ry="58"
          fill="none"
          stroke="#FFD166"
          strokeWidth="4"
          filter="url(#warm-glow)"
        />
      )}

      {/* ==================== BACK ROW PILINGS & DRAPED FAIRY LIGHTS ==================== */}
      <g id="tp-back-pilings">
        {BACK_PILINGS.map(renderPiling)}

        {/* Draped fairy-light strand spanning the back jetty bollards */}
        <g id="tp-jetty-garland" opacity={fairyOpacity}>
          <path
            d="M948 594 Q1027 632 1106 610 Q1189 650 1272 628 Q1359 670 1446 648"
            fill="none"
            stroke="#5A2D12"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {JETTY_GARLAND_BULBS.map((bulb, idx) => {
            const color = getBulbColor(lightPattern, idx);
            const delay = `${(idx * 0.14).toFixed(2)}s`;
            return (
              <g key={idx} transform={`translate(${bulb.x}, ${bulb.y})`}>
                {timeOfDay !== 'arvo' && (
                  <circle
                    r="6"
                    fill={color}
                    opacity={timeOfDay === 'night' ? 0.4 : 0.24}
                    filter="url(#warm-glow)"
                  />
                )}
                <circle
                  className={`bf-bulb bf-bulb--${lightPattern}`}
                  style={{ animationDelay: delay }}
                  r="2.6"
                  fill={color}
                  stroke="#FFF8EE"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}
        </g>
      </g>

      {/* ==================== CINNAMON-STICK TIMBER JETTY DECKING ==================== */}
      <g id="tp-jetty-deck">
        {/* Dark water shadow cast underneath jetty deck */}
        <polygon
          points="940,674 1502,746 1468,772 908,698"
          fill="#063F52"
          opacity={timeOfDay === 'night' ? 0.45 : 0.24}
          filter="url(#soft-shadow)"
        />

        {/* Underneath toasted-biscuit side stringer beams */}
        <polygon
          points="904,672 1476,746 1476,758 904,684"
          fill="url(#gingerbread-dark)"
          stroke="#4A210D"
          strokeWidth="1.6"
        />
        <polygon
          points="942,638 1518,698 1518,708 942,648"
          fill="#5A2D12"
        />

        {/* Individual perspective cinnamon-stick planks */}
        {DECK_PLANKS.map((plank) => {
          const dx = plank.xFront - plank.xBack;
          const dy = plank.yFront - plank.yBack;
          const midX = (plank.xBack + plank.xFront) / 2;
          const midY = (plank.yBack + plank.yFront) / 2;
          const len = Math.hypot(dx, dy);
          const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          return (
            <g
              key={plank.idx}
              transform={`translate(${midX.toFixed(1)}, ${midY.toFixed(1)}) rotate(${angle.toFixed(1)})`}
            >
              {/* Rounded cinnamon stick plank */}
              <rect
                x={-len / 2 - 4}
                y="-8.5"
                width={len + 8}
                height="16.5"
                rx="7.5"
                fill="url(#tp-plank-grad)"
                stroke="#5A2D12"
                strokeWidth="1.5"
              />
              {/* Warm sunlit top bevel */}
              <line
                x1={-len / 2 + 2}
                y1="-3.5"
                x2={len / 2 - 3}
                y2="-3.5"
                stroke="#F2C08A"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.58"
              />
              {/* Subtle icing-sugar dusting along edges of select planks */}
              {plank.frosted && (
                <path
                  d={`M${-len / 2 + 6} -6 Q0 -9 ${len / 2 - 8} -5`}
                  fill="none"
                  stroke="#FFF8EE"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              )}
              {/* Curled cinnamon-quill front end cap */}
              <ellipse
                cx={len / 2 + 2}
                cy="0"
                rx="4.6"
                ry="7"
                fill="#7C3F19"
                stroke="#4A210D"
                strokeWidth="1.2"
              />
              <ellipse
                cx={len / 2 + 2}
                cy="0"
                rx="2.2"
                ry="3.8"
                fill="none"
                stroke="#EAB076"
                strokeWidth="1.1"
              />
            </g>
          );
        })}

        {/* Story Easter Egg: Miniature Icing-Sugar Bait Bucket & Handline on Deck */}
        <g transform="translate(1214, 672)" filter="url(#icing-shadow)">
          <path
            d="M-9 -12 L9 -12 L7 4 Q0 7 -7 4 Z"
            fill="url(#candy-red)"
            stroke="#FFF8EE"
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="-12" rx="9" ry="3.2" fill="#FFF8EE" stroke="#8E4A1F" strokeWidth="1" />
          <path d="M-9 -12 Q0 -23 9 -12" fill="none" stroke="#F5C43B" strokeWidth="1.6" />
          {/* Coiled white icing fishing handline beside bucket */}
          <ellipse cx="17" cy="4" rx="8" ry="3.5" fill="none" stroke="#FFF8EE" strokeWidth="2.2" />
          <ellipse cx="17" cy="4" rx="4.5" ry="1.8" fill="none" stroke="#1BA8B8" strokeWidth="1.4" />
        </g>
      </g>

      {/* ==================== FRONT ROW PILINGS & HOLLY BOLLARDS ==================== */}
      <g id="tp-front-pilings">{FRONT_PILINGS.map(renderPiling)}</g>

      {/* ==================== ICING MOORING ROPE (BOLLARD -> TINNIE BOW) ==================== */}
      <g id="tp-mooring-rope">
        {/* Rope shadow */}
        <path
          d="M1086 694 Q1098 730 1134 745"
          fill="none"
          stroke="#4A240E"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.28"
        />
        {/* Piped white royal-icing mooring line */}
        <path
          d="M1086 692 Q1098 728 1134 742"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="4.2"
          strokeLinecap="round"
          filter="url(#icing-shadow)"
        />
        <path
          d="M1086 692 Q1098 728 1134 742"
          fill="none"
          stroke="#E9C89B"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
      </g>

      {/* ==================== BOBBING PEPPERMINT BUOY (x: 1090, y: 748) ==================== */}
      <g id="tp-peppermint-buoy" transform="translate(1090, 748)">
        {/* Buoy waterline ripples */}
        <ellipse
          className="tp-water-shimmer"
          cx="0"
          cy="14"
          rx="26"
          ry="6"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.8"
          opacity="0.78"
        />
        <ellipse
          cx="0"
          cy="16"
          rx="34"
          ry="7.5"
          fill="none"
          stroke="#7EE8F2"
          strokeWidth="1.4"
          opacity="0.48"
        />

        {/* Expanding pulse ripple rings under buoy */}
        {isPulsing && (
          <g key={`tp-buoy-ripples-${actionPulse}`} pointerEvents="none">
            <ellipse
              className="tp-ripple-expand"
              cx="0"
              cy="14"
              rx="26"
              ry="7"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.6"
            />
            <ellipse
              className="tp-ripple-expand"
              style={{ animationDelay: '0.28s' }}
              cx="0"
              cy="14"
              rx="28"
              ry="7.5"
              fill="none"
              stroke="#7EE8F2"
              strokeWidth="2.2"
            />
          </g>
        )}

        {/* Buoy Animated Body */}
        <g className={buoyAnimClass}>
          {/* Subtle water reflection under buoy */}
          <ellipse cx="0" cy="18" rx="14" ry="4.5" fill="#D63333" opacity="0.28" />
          {/* Top icing mooring eyelet */}
          <circle cx="0" cy="-18" r="4.5" fill="none" stroke="#FFF8EE" strokeWidth="2.6" />
          {/* Striped peppermint sphere */}
          <g clipPath="url(#tp-buoy-clip)" filter="url(#icing-shadow)">
            <rect x="-18" y="-18" width="36" height="36" fill="url(#candy-stripe-red-white)" />
            {/* Equatorial white icing band */}
            <path d="M-18 1 Q0 7 18 1 L18 7 Q0 13 -18 7 Z" fill="#FFF8EE" />
            <circle cx="0" cy="0" r="16.5" fill="url(#tp-buoy-shade)" />
          </g>
          <circle cx="0" cy="0" r="16.5" fill="none" stroke="#FFF8EE" strokeWidth="2" />
          {/* Glossy candy specular highlight */}
          <ellipse cx="-6" cy="-6" rx="4.5" ry="2.6" fill="#FFFFFF" opacity="0.72" transform="rotate(-32 -6 -6)" />
        </g>
      </g>

      {/* ==================== GINGERBREAD AUSTRALIAN TINNIE BOAT (x: 1120..1365, y: 695..810) ==================== */}
      <g id="tp-gingerbread-tinnie" transform="translate(1240, 758)">
        {/* Shimmering hull water reflection & calm ambient waterline ripples */}
        <g pointerEvents="none">
          <ellipse
            cx="-4"
            cy="36"
            rx="106"
            ry="15"
            fill="#074457"
            opacity={timeOfDay === 'night' ? 0.56 : 0.34}
            filter="url(#soft-shadow)"
          />
          <ellipse
            cx="-4"
            cy="38"
            rx="84"
            ry="8"
            fill="#B86B35"
            opacity="0.22"
          />
          <ellipse
            className="tp-water-shimmer"
            cx="-4"
            cy="33"
            rx="116"
            ry="14"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.2"
            opacity="0.76"
          />
          <ellipse
            className="tp-water-shimmer"
            style={{ animationDelay: '1.6s' }}
            cx="-4"
            cy="37"
            rx="132"
            ry="17"
            fill="none"
            stroke="#7EE8F2"
            strokeWidth="1.6"
            opacity="0.48"
          />
        </g>

        {/* ActionPulse Expanding Water Ripples & Bow Sea-Spray Sparkles */}
        {isPulsing && (
          <g key={`tp-tinnie-splash-${actionPulse}`} pointerEvents="none">
            <ellipse
              className="tp-ripple-expand"
              cx="-4"
              cy="34"
              rx="108"
              ry="15"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.2"
            />
            <ellipse
              className="tp-ripple-expand"
              style={{ animationDelay: '0.24s' }}
              cx="-4"
              cy="35"
              rx="112"
              ry="16"
              fill="none"
              stroke="#4CD2DC"
              strokeWidth="2.8"
            />
            <ellipse
              className="tp-ripple-expand"
              style={{ animationDelay: '0.52s' }}
              cx="-4"
              cy="36"
              rx="116"
              ry="17"
              fill="none"
              stroke="#FFD166"
              strokeWidth="2"
            />

            {/* Festive arching sea-spray & icing-sugar sparkles off the bow */}
            {[
              { x: -102, y: 12, tx: '-26px', ty: '-30px', delay: '0.02s', color: '#FFF8EE', star: false },
              { x: -96, y: 8, tx: '-16px', ty: '-38px', delay: '0.1s', color: '#7EE8F2', star: false },
              { x: -106, y: 16, tx: '-34px', ty: '-18px', delay: '0.16s', color: '#FFD166', star: true },
              { x: -88, y: 12, tx: '-8px', ty: '-32px', delay: '0.22s', color: '#FFF8EE', star: true },
              { x: 98, y: 14, tx: '24px', ty: '-22px', delay: '0.14s', color: '#FFF8EE', star: false },
              { x: 104, y: 18, tx: '30px', ty: '-14px', delay: '0.26s', color: '#7EE8F2', star: false },
            ].map((drop, i) => (
              <g key={i} transform={`translate(${drop.x}, ${drop.y})`}>
                {drop.star ? (
                  <path
                    className="tp-spray-drop"
                    style={
                      {
                        '--tx': drop.tx,
                        '--ty': drop.ty,
                        animationDelay: drop.delay,
                      } as React.CSSProperties
                    }
                    d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8 Z"
                    fill={drop.color}
                  />
                ) : (
                  <circle
                    className="tp-spray-drop"
                    style={
                      {
                        '--tx': drop.tx,
                        '--ty': drop.ty,
                        animationDelay: drop.delay,
                      } as React.CSSProperties
                    }
                    r="4.2"
                    fill={drop.color}
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                )}
              </g>
            ))}
          </g>
        )}

        {/* Animated Tinnie Boat Group */}
        <g className={tinnieAnimClass}>
          {/* Far gunwale inner silhouette */}
          <path
            d="M-112 -22 Q-20 -36 102 -24 L98 -6 L-104 -6 Z"
            fill="url(#gingerbread-dark)"
            stroke="#FFF8EE"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Interior wooden gingerbread bench seats (thwarts) */}
          <polygon
            points="-64,-24 -28,-27 -24,-10 -66,-8"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="1.8"
          />
          <polygon
            points="10,-26 52,-25 48,-8 6,-9"
            fill="url(#gingerbread-light)"
            stroke="#FFF8EE"
            strokeWidth="1.8"
          />

          {/* Miniature candy-cane fishing rod resting over the bow */}
          <line
            x1="-44"
            y1="-14"
            x2="-104"
            y2="-46"
            stroke="url(#candy-stripe-red-white)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M-104 -46 Q-114 -30 -116 -10"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="1.1"
            strokeDasharray="2 2"
            opacity="0.78"
          />

          {/* Main Baked Gingerbread Tinnie Outer Hull */}
          <path
            d="M-114 -20
               Q-14 -2 104 -16
               L90 26
               Q-8 46 -90 24
               Z"
            fill="url(#gingerbread-base)"
            stroke="#5A2D12"
            strokeWidth="2.2"
            strokeLinejoin="round"
            filter="url(#biscuit-grain)"
          />
          {/* Hull curved biscuit shading */}
          <path
            d="M-114 -20
               Q-14 -2 104 -16
               L90 26
               Q-8 46 -90 24
               Z"
            fill="url(#tp-hull-shade)"
          />

          {/* Delicate Piped Royal-Icing Cross-Hatching along lower hull panels */}
          <g clipPath="url(#tp-hull-lower-clip)" opacity="0.52">
            {[-95, -75, -55, -35, -15, 5, 25, 45, 65, 85].map((hx) => (
              <g key={hx}>
                <line x1={hx} y1="-12" x2={hx + 28} y2="38" stroke="#FFF8EE" strokeWidth="1.5" />
                <line x1={hx + 28} y1="-12" x2={hx} y2="38" stroke="#FFF8EE" strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Iconic Piped White Royal-Icing Wavy Scrollwork along Hull Side */}
          <path
            d="M-98 -6
               Q-84 8 -70 -2
               Q-56 12 -42 2
               Q-28 16 -14 5
               Q0 18 14 6
               Q28 18 42 5
               Q56 16 70 2
               Q82 10 94 -4"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#icing-shadow)"
          />
          {/* Sugar-pearl icing dots nestled above the scrollwork crests */}
          {[-70, -42, -14, 14, 42, 70].map((dx) => (
            <circle key={dx} cx={dx} cy="15" r="2.2" fill="#FFF8EE" />
          ))}

          {/* Thick Piped Royal-Icing Gunwale Rim & Keel Highlight */}
          <path
            d="M-114 -20 Q-14 -2 104 -16"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="5.4"
            strokeLinecap="round"
            filter="url(#icing-shadow)"
          />
          <path
            d="M-90 24 Q-8 44 90 26"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.88"
          />

          {/* Bow brass mooring ring */}
          <circle cx="-106" cy="-16" r="4" fill="none" stroke="#F5C43B" strokeWidth="2.2" />

          {/* Cute Gingerbread Outboard Motor mounted on the Stern */}
          <g id="tp-outboard-motor" transform="translate(96, -24)" filter="url(#icing-shadow)">
            {/* Underwater drive shaft & little foaming prop wake */}
            <rect x="-2" y="10" width="9" height="44" rx="3" fill="#4A210D" stroke="#8E4A1F" strokeWidth="1.2" />
            <ellipse cx="11" cy="52" rx="10" ry="3.5" fill="#FFF8EE" opacity="0.72" />
            {/* Transom clamp */}
            <rect x="-8" y="4" width="12" height="12" rx="2" fill="url(#gingerbread-base)" stroke="#FFF8EE" strokeWidth="1.4" />
            {/* Tiller steering handle pointing into boat */}
            <path
              d="M-6 -2 L-28 -8"
              stroke="#4A210D"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M-24 -7 L-31 -9"
              stroke="#D63333"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Baked dark-gingerbread outboard motor hood piped in royal icing */}
            <path
              d="M-8 -18 Q-8 -28 6 -28 H18 Q26 -28 26 -18 V4 Q26 10 18 10 H-2 Q-8 10 -8 4 Z"
              fill="url(#gingerbread-dark)"
              stroke="#FFF8EE"
              strokeWidth="2.8"
            />
            {/* Festive crimson stripe & icing vent dots on motor cowling */}
            <rect x="-4" y="-14" width="26" height="5.5" rx="2.5" fill="url(#candy-red)" />
            <circle cx="4" cy="-21" r="1.8" fill="#FFF8EE" />
            <circle cx="10" cy="-21" r="1.8" fill="#FFF8EE" />
            <circle cx="16" cy="-21" r="1.8" fill="#FFF8EE" />
          </g>
        </g>
      </g>

      {/* ==================== DISCOVERED GOLD-ICING STAR BADGE ==================== */}
      {isDiscovered && (
        <g transform="translate(1456, 650)" pointerEvents="none">
          <g className="bf-discovered-badge" filter="url(#icing-shadow)">
            <circle cx="0" cy="0" r="13.5" fill="url(#gingerbread-base)" stroke="#FFF8EE" strokeWidth="2.6" />
            <path
              d="M0 -8 L2.3 -2.6 L8 -2.3 L3.6 1.5 L5 7.4 L0 4.2 L-5 7.4 L-3.6 1.5 L-8 -2.3 L-2.3 -2.6 Z"
              fill="url(#patrol-gold)"
              stroke="#FFF8EE"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}
    </g>
  );
};
