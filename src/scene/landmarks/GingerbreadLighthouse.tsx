import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './headland.css';

const LOLLY_COLORS = ['#FF4D5E', '#3CE0EC', '#FFD166', '#5AE082'];

const GALLERY_BULBS = [
  { x: 811, y: 112 },
  { x: 823, y: 115 },
  { x: 837, y: 117 },
  { x: 853, y: 117 },
  { x: 867, y: 115 },
  { x: 879, y: 112 },
];

function getBulbColor(pattern: LightPattern, idx: number): string {
  if (pattern === 'lolly') {
    return LOLLY_COLORS[idx % LOLLY_COLORS.length];
  }
  return idx % 2 === 0 ? '#FFD166' : '#FFF4C2';
}

/**
 * Layer 2 — Cape Cinnamon Lighthouse (bounds x: 745..955, y: 12..285; signboard x: 888..1016).
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const GingerbreadLighthouse: React.FC<LandmarkComponentProps> = ({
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
      onSelect('lighthouse');
    }
  };

  const isNight = timeOfDay === 'night';
  const isTwilight = timeOfDay === 'twilight';

  const beamBaseOpacity = isBursting
    ? 0.98
    : isNight
      ? 0.95
      : isTwilight
        ? 0.76
        : 0.24;

  const glowIntensity = isNight ? 1 : isTwilight ? 0.84 : 0.36;
  const lanternHaloOpacity = isBursting
    ? 1
    : isNight
      ? 0.92
      : isTwilight
        ? 0.68
        : 0.22;

  const bulbClass =
    lightPattern === 'chase'
      ? 'hl-bulb--chase'
      : lightPattern === 'lolly'
        ? 'hl-bulb--lolly'
        : 'hl-bulb--warm';

  return (
    <g data-spot-wrapper="lighthouse">
      <defs>
        {/* Tapered cylindrical lighthouse body clip */}
        <clipPath id="lh-tower-clip">
          <path d="M800 264 Q845 274 890 264 L874 114 Q845 120 816 114 Z" />
        </clipPath>

        {/* Cylindrical 3D gingerbread shading across tower */}
        <linearGradient id="lh-cylinder-shade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF4D6" stopOpacity="0.34" />
          <stop offset="22%" stopColor="#FFF4D6" stopOpacity="0.14" />
          <stop offset="56%" stopColor="#5A2D12" stopOpacity="0.02" />
          <stop offset="84%" stopColor="#4A210B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#3B1A08" stopOpacity="0.52" />
        </linearGradient>

        {/* Spherical shading over crimson cupola */}
        <radialGradient id="lh-cupola-shine" cx="34%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FF9E9E" stopOpacity="0.55" />
          <stop offset="48%" stopColor="#D63333" stopOpacity="0" />
          <stop offset="100%" stopColor="#5A0E0E" stopOpacity="0.48" />
        </radialGradient>

        {/* Warm golden lantern halo */}
        <radialGradient id="lh-lantern-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE6" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#FFD166" stopOpacity="0.62" />
          <stop offset="65%" stopColor="#F5A623" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>

        {/* Luminous narrow core inside the sweeping golden beam */}
        <linearGradient id="lh-beam-core" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.94" />
          <stop offset="30%" stopColor="#FFE699" stopOpacity="0.54" />
          <stop offset="72%" stopColor="#FFD166" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </linearGradient>

        {/* Signboard frosted royal-icing fill */}
        <linearGradient id="lh-sign-face" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBF4" />
          <stop offset="65%" stopColor="#FBF0DC" />
          <stop offset="100%" stopColor="#EED6B3" />
        </linearGradient>
      </defs>

      {/* ===== Selection Golden Aura ===== */}
      {isSelected && (
        <ellipse
          cx="855"
          cy="168"
          rx="118"
          ry="136"
          fill="url(#lh-lantern-halo)"
          opacity="0.42"
          className="hl-selected-aura"
          pointerEvents="none"
        />
      )}

      {/* ===== Sweeping Golden Light Beam (non-blocking) ===== */}
      <g
        transform="translate(845, 72)"
        pointerEvents="none"
        opacity={beamBaseOpacity}
      >
        <g
          key={isBursting ? `lh-beam-burst-${actionPulse}` : 'lh-beam-idle'}
          className={isBursting ? 'lh-beam-burst' : 'lh-beam-idle'}
        >
          {/* Wide atmospheric amber cone */}
          <path
            d="M 4 -14 L 285 -68 Q 302 -6 285 48 L 4 14 Z"
            fill="url(#lighthouse-beam)"
          />
          {/* Crisp luminous golden-white inner ray */}
          <path
            d="M 2 -7 L 252 -32 Q 262 -4 252 22 L 2 7 Z"
            fill="url(#lh-beam-core)"
          />
          {/* Delicate starlight motes floating inside the beam */}
          <circle cx="88" cy="-8" r="2.2" fill="#FFFDF0" opacity="0.8" />
          <circle cx="144" cy="4" r="1.8" fill="#FFE699" opacity="0.65" />
          <circle cx="198" cy="-16" r="2.1" fill="#FFFDF0" opacity="0.52" />
          <circle cx="225" cy="11" r="1.5" fill="#FFD166" opacity="0.4" />
        </g>
      </g>

      <g
        id="landmark-lighthouse"
        className={`village-spot${isSelected ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Cape Cinnamon Lighthouse${isDiscovered ? ' (discovered)' : ''}`}
        aria-pressed={isSelected}
        data-time-of-day={timeOfDay}
        data-light-pattern={lightPattern}
        data-action-pulse={actionPulse}
        onClick={() => onSelect('lighthouse')}
        onKeyDown={handleKeyDown}
      >
      {/* Full lighthouse + signboard hit target so clicking between tower and sign selects it cleanly */}
      <rect x="785" y="18" width="232" height="252" fill="transparent" />

      {/* ===== Ambient & Burst Lantern Room Halo (non-blocking) ===== */}
      <g transform="translate(845, 72)" pointerEvents="none">
        <circle
          key={isBursting ? `lh-halo-${actionPulse}` : 'lh-halo-idle'}
          cx="0"
          cy="0"
          r={isNight ? 78 : 66}
          fill="url(#lh-lantern-halo)"
          opacity={lanternHaloOpacity}
          className={isBursting ? 'lh-lantern-burst' : 'lh-lantern-pulse'}
        />
      </g>

      {/* ===== Foghorn Acoustic Pulse Rings on actionPulse (non-blocking) ===== */}
      {isBursting && (
        <g
          key={`lh-foghorn-${actionPulse}`}
          transform="translate(845, 58)"
          pointerEvents="none"
        >
          <circle
            cx="0"
            cy="0"
            r="34"
            fill="none"
            stroke="#FFF4C2"
            strokeWidth="3.5"
            strokeDasharray="10 6"
            className="lh-foghorn-ring"
          />
          <circle
            cx="0"
            cy="0"
            r="34"
            fill="none"
            stroke="#FFD166"
            strokeWidth="2.8"
            className="lh-foghorn-ring"
            style={{ animationDelay: '0.28s' }}
          />
          <circle
            cx="0"
            cy="0"
            r="34"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.2"
            strokeDasharray="6 8"
            className="lh-foghorn-ring"
            style={{ animationDelay: '0.56s' }}
          />
        </g>
      )}

      {/* ===== Headland Grounding Shadows & Biscuit Foothill Rocks ===== */}
      <ellipse
        cx="848"
        cy="272"
        rx="108"
        ry="18"
        fill="#3B1F0E"
        opacity="0.38"
        filter="url(#soft-shadow)"
      />

      {/* Miniature frosted coastal shrubs tucked behind fence & signboard */}
      <g>
        {/* Left headland holly-gum bush */}
        <path
          d="M744 252 Q756 226 774 234 Q788 220 802 238 Q812 246 806 262 L746 264 Z"
          fill="url(#gum-leaf-grad)"
          stroke="#2F5940"
          strokeWidth="1.5"
        />
        <path
          d="M752 240 Q766 230 780 237 Q792 230 800 242"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="764" cy="245" r="3" fill="#E63946" />
        <circle cx="782" cy="236" r="2.8" fill="#FF6B6B" />
        <circle cx="792" cy="246" r="2.6" fill="#D63333" />

        {/* Right hillside flowering gum crest behind signboard */}
        <path
          d="M926 178 Q946 146 972 158 Q992 150 1004 176 Q1022 184 1018 214 L924 210 Z"
          fill="url(#gum-leaf-grad)"
          stroke="#2F5940"
          strokeWidth="1.6"
        />
        <path
          d="M940 164 Q958 152 975 162 Q990 158 1001 174"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="954" cy="166" r="3.4" fill="#FF5A65" />
        <circle cx="966" cy="158" r="2.8" fill="#FFD166" />
        <circle cx="984" cy="170" r="3.2" fill="#E63946" />
        <circle cx="998" cy="182" r="2.8" fill="#FF7B89" />
      </g>

      {/* ===== Caramel Biscuit Foothill Stones & Snow Tufts grounding tower ===== */}
      <g>
        <ellipse
          cx="786"
          cy="269"
          rx="16"
          ry="8"
          fill="url(#gingerbread-base)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        <path
          d="M773 266 Q786 260 799 266"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <ellipse
          cx="902"
          cy="270"
          rx="14"
          ry="7"
          fill="url(#gingerbread-base)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        <path
          d="M891 267 Q902 262 913 267"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* ===== Baked Gingerbread Foundation Plinth ===== */}
      <g filter="url(#biscuit-grain)">
        <path
          d="M792 260 Q845 270 898 260 L902 273 Q845 284 788 273 Z"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="1.5"
        />
        {/* Piped snow bank along tower base */}
        <path
          d="M788 262 Q806 256 822 265 Q845 272 868 265 Q884 257 902 263 Q888 272 845 275 Q804 273 788 262 Z"
          fill="url(#icing-cream)"
          filter="url(#icing-shadow)"
        />
      </g>

      {/* ===== Main Tapered Candy-Cane Gingerbread Tower ===== */}
      <g>
        <g clipPath="url(#lh-tower-clip)">
          {/* Warm baked biscuit base */}
          <rect
            x="795"
            y="110"
            width="100"
            height="170"
            fill="url(#gingerbread-base)"
            filter="url(#biscuit-grain)"
          />

          {/* Bold spiraled diagonal crimson candy-cane & royal-icing stripes */}
          {/* Cream icing diagonal wraps */}
          <path
            d="M792 246 Q845 224 898 196 L898 220 Q845 248 792 270 Z"
            fill="url(#icing-cream)"
          />
          <path
            d="M792 194 Q845 172 898 144 L898 168 Q845 196 792 218 Z"
            fill="url(#icing-cream)"
          />
          <path
            d="M792 142 Q845 122 898 98 L898 120 Q845 144 792 164 Z"
            fill="url(#icing-cream)"
          />

          {/* Glossy crimson candy-cane diagonal bands */}
          <path
            d="M792 221 Q845 199 898 171 L898 195 Q845 223 792 245 Z"
            fill="url(#candy-red)"
          />
          <path
            d="M792 169 Q845 147 898 119 L898 143 Q845 171 792 193 Z"
            fill="url(#candy-red)"
          />
          <path
            d="M792 118 Q845 100 898 76 L898 99 Q845 123 792 141 Z"
            fill="url(#candy-red)"
          />

          {/* Fine piped royal-icing seam beads between candy stripes */}
          <path
            d="M794 221 Q845 199 896 171 M794 194 Q845 172 896 144 M794 169 Q845 147 896 119 M794 142 Q845 122 896 98"
            fill="none"
            stroke="#FFFDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />

          {/* Subtle golden specular shine along red stripes */}
          <path
            d="M812 222 Q832 213 848 205 M815 168 Q834 160 850 152"
            fill="none"
            stroke="#FF9E9E"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Cylindrical 3D curvature shading */}
          <rect
            x="795"
            y="110"
            width="100"
            height="170"
            fill="url(#lh-cylinder-shade)"
          />

          {/* Extra twilight/night warm downward light cast from gallery */}
          {(isTwilight || isNight) && (
            <ellipse
              cx="845"
              cy="126"
              rx="34"
              ry="16"
              fill="#FFD166"
              opacity={isNight ? 0.28 : 0.16}
            />
          )}
        </g>

        {/* Crisp piped royal-icing silhouette outline on tower edges */}
        <path
          d="M800 264 L816 114 M890 264 L874 114"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#icing-shadow)"
        />
      </g>

      {/* ===== Spiraling Cozy Gingerbread Tower Windows ===== */}
      {/* Lower-left arched tower window */}
      <g>
        <path
          d="M818 193 L818 178 A7.5 7.5 0 0 1 833 178 L833 193 Z"
          fill="#5A2D12"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M820 191 L820 179 A5.5 5.5 0 0 1 831 179 L831 191 Z"
          fill="url(#window-warm-glow)"
          opacity={0.48 + glowIntensity * 0.52}
          filter={isNight || isTwilight ? 'url(#warm-glow)' : undefined}
        />
        <path
          d="M825.5 173 L825.5 191 M820 183 L831 183"
          stroke="#8E4A1F"
          strokeWidth="1.2"
        />
        <line
          x1="816"
          y1="194"
          x2="835"
          y2="194"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* Upper-right arched tower window */}
      <g>
        <path
          d="M852 152 L852 139 A6.5 6.5 0 0 1 865 139 L865 152 Z"
          fill="#5A2D12"
          stroke="#FFF8EE"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M854 150 L854 140 A4.5 4.5 0 0 1 863 140 L863 150 Z"
          fill="url(#window-warm-glow)"
          opacity={0.48 + glowIntensity * 0.52}
          filter={isNight || isTwilight ? 'url(#warm-glow)' : undefined}
        />
        <path
          d="M858.5 135 L858.5 150 M854 143 L863 143"
          stroke="#8E4A1F"
          strokeWidth="1.1"
        />
        <line
          x1="850"
          y1="153"
          x2="867"
          y2="153"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* ===== Baked Gingerbread Doorway & Tiny Holly Wreath ===== */}
      <g>
        {/* Recessed biscuit doorframe */}
        <path
          d="M829 266 L829 228 A16 16 0 0 1 861 228 L861 266 Z"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />
        {/* Inner gingerbread plank door */}
        <path
          d="M833 265 L833 230 A12 12 0 0 1 857 230 L857 265 Z"
          fill="url(#gingerbread-base)"
          filter="url(#biscuit-grain)"
        />
        {/* Vertical plank scores */}
        <path
          d="M840 220 L840 264 M845 218 L845 264 M850 220 L850 264"
          stroke="#6B3516"
          strokeWidth="1"
          opacity="0.65"
        />
        {/* Warm glowing little porthole window inside door */}
        <circle
          cx="845"
          cy="238"
          r="5"
          fill="url(#window-warm-glow)"
          stroke="#FFF8EE"
          strokeWidth="1.4"
          opacity={0.55 + glowIntensity * 0.45}
        />
        {/* Golden sugar-pearl doorknob */}
        <circle cx="853" cy="249" r="2.1" fill="#FFE169" stroke="#5A2D12" strokeWidth="0.7" />
        {/* Piped snow step */}
        <rect
          x="825"
          y="263"
          width="40"
          height="6"
          rx="3"
          fill="url(#icing-cream)"
          stroke="#8E4A1F"
          strokeWidth="1"
        />

        {/* Tiny Holly Wreath & Crimson Bow above doorway */}
        <g transform="translate(845, 217)">
          <circle
            cx="0"
            cy="0"
            r="8.5"
            fill="none"
            stroke="#2F5940"
            strokeWidth="4.5"
          />
          <circle
            cx="0"
            cy="0"
            r="8.5"
            fill="none"
            stroke="#589469"
            strokeWidth="2.4"
            strokeDasharray="3.5 3"
          />
          {/* Crimson bow */}
          <path
            d="M-5 -7 Q0 -11 5 -7 L2 -4 L-2 -4 Z"
            fill="#D63333"
          />
          <circle cx="-6" cy="2" r="1.7" fill="#FF4D5E" />
          <circle cx="6" cy="2" r="1.7" fill="#FF4D5E" />
          <circle cx="0" cy="8.5" r="1.8" fill="#D63333" />
          <circle cx="0" cy="-6.5" r="2" fill="#FFE169" />
        </g>
      </g>

      {/* ===== Corbeled Gallery Deck & Piped Royal-Icing Railing ===== */}
      <g>
        {/* Under-deck toasted biscuit corbel */}
        <path
          d="M806 112 Q845 121 884 112 L877 123 Q845 130 813 123 Z"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        {/* Gallery floor rim with scalloped royal-icing drips */}
        <path
          d="M802 106 Q845 114 888 106 L888 113 Q876 119 866 114 Q856 121 845 115 Q834 121 824 114 Q814 119 802 113 Z"
          fill="url(#icing-cream)"
          filter="url(#icing-shadow)"
        />
        {/* Delicate draped fairy bulbs tucked under the gallery deck */}
        <path
          d="M808 112 Q845 121 882 112"
          fill="none"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        {GALLERY_BULBS.map((bulb, idx) => {
          const color = getBulbColor(lightPattern, idx);
          return (
            <g key={`lh-bulb-${idx}`} transform={`translate(${bulb.x}, ${bulb.y})`}>
              <circle
                cx="0"
                cy="0"
                r={isNight ? 4.8 : 3.6}
                fill={color}
                opacity={isNight ? 0.42 : isTwilight ? 0.3 : 0.12}
                filter="url(#warm-glow)"
                className={bulbClass}
                style={{ animationDelay: `${idx * 0.16}s` }}
              />
              <circle
                cx="0"
                cy="0"
                r="2.2"
                fill={color}
                stroke="#FFFDF5"
                strokeWidth="0.6"
                className={bulbClass}
                style={{ animationDelay: `${idx * 0.16}s` }}
              />
            </g>
          );
        })}

        {/* Gallery balustrade posts */}
        {[808, 819, 831, 845, 859, 871, 882].map((rx) => (
          <line
            key={`lh-rail-${rx}`}
            x1={rx}
            y1="95"
            x2={rx}
            y2="109"
            stroke="#FFF8EE"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ))}
        {/* Top royal-icing gallery handrail */}
        <path
          d="M804 95 Q845 102 886 95"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3.6"
          strokeLinecap="round"
          filter="url(#icing-shadow)"
        />
        {/* Warm crimson accent collar under lantern room */}
        <path
          d="M815 92 Q845 98 875 92 L875 99 Q845 105 815 99 Z"
          fill="url(#candy-red)"
          stroke="#FFF8EE"
          strokeWidth="1.5"
        />
      </g>

      {/* ===== Glowing Lantern Room ===== */}
      <g>
        {/* Warm glowing lantern chamber glass */}
        <rect
          x="819"
          y="53"
          width="52"
          height="40"
          rx="4"
          fill="url(#window-warm-glow)"
          filter={isNight || isTwilight || isBursting ? 'url(#warm-glow)' : undefined}
        />
        {/* Central bright Fresnel lens filament core */}
        <ellipse
          cx="845"
          cy="72"
          rx={isBursting ? 18 : 13}
          ry={isBursting ? 16 : 12}
          fill="#FFFDF2"
          opacity={isBursting ? 1 : 0.72 + glowIntensity * 0.25}
        />
        {/* Horizontal glass Fresnel prism lines */}
        <path
          d="M821 64 Q845 68 869 64 M821 76 Q845 80 869 76"
          fill="none"
          stroke="#FFFDF2"
          strokeWidth="1.3"
          opacity="0.72"
        />
        {/* Crisp crimson-and-icing vertical lantern mullions */}
        {[819, 832, 845, 858, 871].map((mx) => (
          <line
            key={`lh-mullion-${mx}`}
            x1={mx}
            y1="52"
            x2={mx}
            y2="93"
            stroke="#9E1D1D"
            strokeWidth={mx === 819 || mx === 871 ? 3 : 2.1}
          />
        ))}
        {/* Fine icing highlight on mullions */}
        {[819, 832, 845, 858, 871].map((mx) => (
          <line
            key={`lh-mullion-hi-${mx}`}
            x1={mx - 0.6}
            y1="53"
            x2={mx - 0.6}
            y2="92"
            stroke="#FFF8EE"
            strokeWidth="0.9"
            opacity="0.85"
          />
        ))}

        {/* Radiant burst star rays inside lantern during actionPulse */}
        {isBursting && (
          <g
            key={`lh-flare-${actionPulse}`}
            transform="translate(845, 72)"
            pointerEvents="none"
          >
            <path
              d="M0 -24 L3 -5 L24 0 L3 5 L0 24 L-3 5 L-24 0 L-3 -5 Z"
              fill="#FFFDF5"
              opacity="0.92"
              className="lh-lantern-burst"
            />
          </g>
        )}
      </g>

      {/* ===== Domed Crimson & Royal-Icing Cupola ===== */}
      <g>
        {/* Scalloped whipped-icing roof eave over lantern */}
        <path
          d="M812 52 Q845 58 878 52 L877 57 Q867 61 858 56 Q845 63 832 56 Q822 61 813 57 Z"
          fill="url(#icing-cream)"
          filter="url(#icing-shadow)"
        />
        {/* Crimson domed cupola */}
        <path
          d="M815 52 C815 26 875 26 875 52 Z"
          fill="url(#candy-red)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
        />
        <path d="M815 52 C815 26 875 26 875 52 Z" fill="url(#lh-cupola-shine)" />
        {/* Piped royal-icing ribs curving up the dome */}
        <path
          d="M830 52 C831 35 838 28 845 27 M860 52 C859 35 852 28 845 27 M845 53 L845 27"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Frosted finial collar, ball & peppermint spire */}
        <ellipse cx="845" cy="27" rx="8" ry="3.2" fill="url(#icing-cream)" />
        <line
          x1="845"
          y1="25"
          x2="845"
          y2="13"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle
          cx="845"
          cy="20"
          r="5"
          fill="url(#candy-red)"
          stroke="#FFF8EE"
          strokeWidth="1.8"
        />
        <circle cx="845" cy="13" r="2.2" fill="#FFE169" />
      </g>

      {/* ===== Curved Gingerbread Signboard: "Cape Cinnamon Lighthouse" ===== */}
      <g transform="translate(888, 172)">
        {/* Two sturdy cinnamon-stick posts anchoring plaque into headland */}
        <rect
          x="26"
          y="56"
          width="8"
          height="20"
          rx="3"
          fill="url(#wood-cinnamon)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        <rect
          x="90"
          y="58"
          width="8"
          height="22"
          rx="3"
          fill="url(#wood-cinnamon)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />

        {/* Soft drop shadow behind plaque */}
        <path
          d="M6 26 Q62 -4 118 26 L118 62 Q62 70 6 62 Z"
          fill="#3B1F0E"
          opacity="0.28"
          transform="translate(2, 4)"
        />

        {/* Baked gingerbread biscuit outer plaque */}
        <path
          d="M4 26 Q62 -6 120 26 L120 62 Q62 71 4 62 Z"
          fill="url(#gingerbread-base)"
          stroke="#7C3F19"
          strokeWidth="2"
          filter="url(#biscuit-grain)"
        />

        {/* Piped royal-icing arched face */}
        <path
          d="M10 28 Q62 2 114 28 L114 58 Q62 65 10 58 Z"
          fill="url(#lh-sign-face)"
          stroke="#FFF8EE"
          strokeWidth="3.2"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />

        {/* Delicate decorative inner biscuit stitch */}
        <path
          d="M14 30 Q62 7 110 30 L110 54 Q62 60 14 54 Z"
          fill="none"
          stroke="#C9843B"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          opacity="0.65"
        />

        {/* Warm Fraunces signboard lettering */}
        <text
          x="62"
          y="27"
          textAnchor="middle"
          fill="#3B1F0E"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="12.8"
          letterSpacing="0.01em"
        >
          Cape
        </text>
        <text
          x="62"
          y="41.5"
          textAnchor="middle"
          fill="#3B1F0E"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="12.8"
          letterSpacing="0.01em"
        >
          Cinnamon
        </text>
        <text
          x="62"
          y="55.5"
          textAnchor="middle"
          fill="#6B3E21"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="12"
          letterSpacing="0.01em"
        >
          Lighthouse
        </text>

        {/* Tiny holly leaves & crimson berries crowning the top arch */}
        <g transform="translate(62, 6)">
          <ellipse cx="-7" cy="1" rx="6" ry="3" transform="rotate(-22 -7 1)" fill="#4A7C59" />
          <ellipse cx="7" cy="1" rx="6" ry="3" transform="rotate(22 7 1)" fill="#4A7C59" />
          <circle cx="-2.4" cy="2" r="2.2" fill="#D63333" />
          <circle cx="2.4" cy="2" r="2.2" fill="#D63333" />
          <circle cx="0" cy="-0.6" r="2.2" fill="#FF5252" />
        </g>
      </g>

      {/* ===== Subtle Gold-Icing Discovered Star Badge ===== */}
      {isDiscovered && (
        <g transform="translate(778, 66)" pointerEvents="none">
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
    </g>
  );
};
