import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './beachfront.css';

const EAVE_BULBS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 210, y: 382 },
  { x: 235, y: 362 },
  { x: 260, y: 342 },
  { x: 285, y: 322 },
  { x: 310, y: 302 },
  { x: 335, y: 282 },
  { x: 360, y: 266 },
  { x: 385, y: 282 },
  { x: 410, y: 302 },
  { x: 435, y: 322 },
  { x: 460, y: 342 },
  { x: 485, y: 362 },
  { x: 510, y: 382 },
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

/**
 * Layer 3 — Biscuit Bay Surf Life Saving Club (bounds x: 115..545, y: 255..565; flagpole y: 228..538).
 * Owned by Beachfront Landmarks Builder (TASK-3).
 */
export const SurfClub: React.FC<LandmarkComponentProps> = ({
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
      onSelect('surfclub');
    }
  };

  const windowGlowOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.92 : 0.72;
  const hearthSpillOpacity =
    timeOfDay === 'night' ? 0.62 : timeOfDay === 'twilight' ? 0.36 : 0.1;
  const fairyOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.92 : 0.42;
  const nightShadeOpacity =
    timeOfDay === 'night' ? 0.24 : timeOfDay === 'twilight' ? 0.08 : 0;

  const pulseVariant = actionPulse % 2 === 0 ? 'a' : 'b';
  const bellAnimClass = isPulsing ? `sc-bell-pulse-${pulseVariant}` : '';
  const flagAnimClass = isPulsing
    ? `sc-flag-pulse-${pulseVariant}`
    : 'sc-flag-ambient';

  return (
    <g
      id="landmark-surfclub"
      className={`village-spot ${isSelected ? 'is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Biscuit Bay Surf Life Saving Club${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('surfclub')}
      onKeyDown={handleKeyDown}
    >
      <defs>
        <linearGradient id="sc-wall-shade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5A2D12" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#5A2D12" stopOpacity="0" />
          <stop offset="100%" stopColor="#3B1F0E" stopOpacity="0.24" />
        </linearGradient>

        <linearGradient id="sc-side-shade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B1F0E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#3B1F0E" stopOpacity="0.14" />
        </linearGradient>

        <linearGradient id="sc-roof-shingle" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C4743A" />
          <stop offset="55%" stopColor="#9B5021" />
          <stop offset="100%" stopColor="#6D3413" />
        </linearGradient>

        <linearGradient id="sc-brass-bell" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="38%" stopColor="#F5C43B" />
          <stop offset="80%" stopColor="#C88212" />
          <stop offset="100%" stopColor="#8A5208" />
        </linearGradient>

        <linearGradient id="sc-surfboard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE675" />
          <stop offset="55%" stopColor="#F5C43B" />
          <stop offset="100%" stopColor="#D68E17" />
        </linearGradient>

        <radialGradient id="sc-hearth-spill" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFD166" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#F5A63B" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#F5A63B" stopOpacity="0" />
        </radialGradient>

        <clipPath id="sc-main-gable-clip">
          <path d="M210 542 L210 386 L360 268 L510 386 L510 542 Z" />
        </clipPath>

        <clipPath id="sc-flag-clip">
          <path d="M0 0 Q20 -6 38 1 Q56 8 72 -1 L70 46 Q52 53 35 46 Q18 39 0 45 Z" />
        </clipPath>
      </defs>

      {/* ==================== GROUND CONTACT SHADOW & SELECTED AURA ==================== */}
      <ellipse
        cx="332"
        cy="548"
        rx="206"
        ry="18"
        fill="#4A240E"
        opacity={timeOfDay === 'night' ? 0.56 : 0.34}
        filter="url(#soft-shadow)"
      />
      <ellipse
        cx="202"
        cy="540"
        rx="20"
        ry="6"
        fill="#4A240E"
        opacity="0.32"
        filter="url(#soft-shadow)"
      />
      {isSelected && (
        <ellipse
          className="bf-selected-aura"
          cx="332"
          cy="547"
          rx="212"
          ry="21"
          fill="none"
          stroke="#FFD166"
          strokeWidth="4"
          filter="url(#warm-glow)"
        />
      )}

      {/* Warm hearth light spilling onto brown-sugar sand in twilight/night */}
      {hearthSpillOpacity > 0 && (
        <g pointerEvents="none" opacity={hearthSpillOpacity}>
          <ellipse cx="270" cy="544" rx="68" ry="15" fill="url(#sc-hearth-spill)" />
          <ellipse cx="458" cy="542" rx="46" ry="12" fill="url(#sc-hearth-spill)" />
        </g>
      )}

      {/* ==================== LEFT RECESSED SIDE WING ==================== */}
      <g id="sc-side-wing">
        {/* Striped side wall */}
        <path
          d="M140 538 L140 398 L210 382 L210 540 Z"
          fill="url(#candy-stripe-patrol)"
        />
        <path
          d="M140 538 L140 398 L210 382 L210 540 Z"
          fill="url(#sc-side-shade)"
        />
        {/* Side roof slope with shingled biscuit texture */}
        <path
          d="M124 402 L212 378 L272 320 L184 344 Z"
          fill="url(#sc-roof-shingle)"
          stroke="#5A2D12"
          strokeWidth="2"
          filter="url(#biscuit-grain)"
        />
        {/* Side roof shingle ridge lines */}
        <path
          d="M148 386 L228 362 M168 368 L248 344"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="8 7"
          opacity="0.72"
        />
        {/* Dripping royal-icing snow along side eave */}
        <path
          d="M122 401 Q136 413 148 400 Q160 412 174 397 Q188 408 202 393 L210 382 L126 394 Z"
          fill="url(#icing-cream)"
          filter="url(#icing-shadow)"
        />
        {/* Small glowing side window */}
        <rect
          x="154"
          y="428"
          width="34"
          height="42"
          rx="4"
          fill="url(#window-warm-glow)"
          opacity={windowGlowOpacity}
          stroke="#FFF8EE"
          strokeWidth="3"
        />
        <path
          d="M171 428 V470 M154 449 H188"
          stroke="#FFF8EE"
          strokeWidth="2.4"
        />
        {/* Left verandah biscuit deck & white iced picket railing */}
        <path
          d="M128 534 L210 534 L210 544 L128 542 Z"
          fill="url(#gingerbread-dark)"
        />
        <g stroke="#FFF8EE" strokeLinecap="round" filter="url(#icing-shadow)">
          <line x1="130" y1="498" x2="208" y2="498" strokeWidth="4.2" />
          <line x1="130" y1="528" x2="208" y2="528" strokeWidth="3.2" />
          {[136, 150, 164, 178, 192, 204].map((px) => (
            <line key={px} x1={px} y1="496" x2={px} y2="534" strokeWidth="4" />
          ))}
        </g>
        {/* Left corner biscuit post */}
        <rect
          x="132"
          y="398"
          width="10"
          height="140"
          rx="3"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="1.6"
        />
      </g>

      {/* ==================== MAIN FRONT GABLE WALLS ==================== */}
      <g id="sc-main-facade">
        {/* Iconic Red & Patrol-Gold vertical candy-cane stripes */}
        <g clipPath="url(#sc-main-gable-clip)">
          <rect
            x="208"
            y="265"
            width="304"
            height="280"
            fill="url(#candy-stripe-patrol)"
          />
          <rect
            x="208"
            y="265"
            width="304"
            height="280"
            fill="url(#gingerbread-base)"
            opacity="0.14"
            filter="url(#biscuit-grain)"
          />
          <rect
            x="208"
            y="265"
            width="304"
            height="280"
            fill="url(#sc-wall-shade)"
          />
          {nightShadeOpacity > 0 && (
            <rect
              x="208"
              y="265"
              width="304"
              height="280"
              fill="#131A3A"
              opacity={nightShadeOpacity}
            />
          )}
        </g>

        {/* Gingerbread biscuit outer framing pilasters & horizontal trim beam */}
        <rect
          x="206"
          y="386"
          width="14"
          height="156"
          rx="4"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          filter="url(#biscuit-grain)"
        />
        <rect
          x="500"
          y="386"
          width="14"
          height="156"
          rx="4"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          filter="url(#biscuit-grain)"
        />
        {/* Foundation baseboard */}
        <rect
          x="204"
          y="530"
          width="312"
          height="16"
          rx="4"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="2"
        />
        {/* Horizontal biscuit fascia divider with piped icing bead dots */}
        <rect
          x="204"
          y="385"
          width="312"
          height="14"
          rx="4"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
        />
        {[220, 240, 260, 280, 300, 320, 340, 360, 380, 400, 420, 440, 460, 480, 500].map(
          (dotX) => (
            <circle key={dotX} cx={dotX} cy="392" r="2.2" fill="#FFF8EE" />
          ),
        )}
      </g>

      {/* ==================== OPEN EQUIPMENT BAY & LEANING SURFBOARD ==================== */}
      <g id="sc-equipment-bay">
        {/* Warm interior bay opening */}
        <rect
          x="226"
          y="412"
          width="90"
          height="122"
          rx="6"
          fill="#6B3414"
          stroke="#5A2D12"
          strokeWidth="2.5"
        />
        <rect
          x="230"
          y="416"
          width="82"
          height="116"
          rx="4"
          fill="url(#window-warm-glow)"
          opacity={windowGlowOpacity}
          filter={timeOfDay !== 'arvo' ? 'url(#warm-glow)' : undefined}
        />
        {/* Interior timber ceiling & shelf beams */}
        <rect x="230" y="446" width="82" height="5" fill="#8E4A1F" opacity="0.82" />
        <rect x="230" y="494" width="82" height="6" fill="#7C3F19" opacity="0.88" />
        {/* Interior bench floor */}
        <path d="M230 518 L312 518 L312 532 L230 532 Z" fill="#8E4A1F" />
        <line x1="230" y1="523" x2="312" y2="523" stroke="#5A2D12" strokeWidth="1.5" />

        {/* Miniature stacked rescue boards inside back of bay */}
        <path
          d="M282 436 Q290 420 298 436 L297 518 L283 518 Z"
          fill="#FFF8EE"
          stroke="#D63333"
          strokeWidth="2"
        />
        <line x1="290" y1="428" x2="290" y2="516" stroke="#1BA8B8" strokeWidth="2.5" />

        {/* Two hanging red-and-gold life jackets / patrol vests */}
        {[244, 265].map((vx) => (
          <g key={vx} transform={`translate(${vx}, 456)`}>
            <rect
              x="-8"
              y="0"
              width="16"
              height="24"
              rx="4"
              fill="url(#candy-red)"
              stroke="#5A2D12"
              strokeWidth="1.3"
            />
            <rect x="-5" y="3" width="10" height="7" rx="1.5" fill="url(#patrol-gold)" />
            <line x1="0" y1="0" x2="0" y2="24" stroke="#5A2D12" strokeWidth="1.4" />
            <line x1="-8" y1="15" x2="8" y2="15" stroke="#FFF8EE" strokeWidth="1.8" />
          </g>
        ))}

        {/* Rolled rescue tube on top shelf */}
        <rect
          x="238"
          y="434"
          width="34"
          height="10"
          rx="5"
          fill="#D63333"
          stroke="#FFF8EE"
          strokeWidth="1.5"
        />
        <line x1="248" y1="434" x2="248" y2="444" stroke="#F5C43B" strokeWidth="3" />
        <line x1="262" y1="434" x2="262" y2="444" stroke="#F5C43B" strokeWidth="3" />

        {/* Piped white royal-icing outer bay surround */}
        <path
          d="M225 534 V414 Q225 410 229 410 H313 Q317 410 317 414 V534"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />
        {/* Piped scallop accents along bay top */}
        <path
          d="M232 414 Q242 422 252 414 Q262 422 272 414 Q282 422 292 414 Q302 422 311 414"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Leaning Yellow Patrol Surfboard against right verandah post */}
        <g transform="translate(310, 496) rotate(13)">
          {/* Soft board shadow */}
          <ellipse cx="4" cy="4" rx="12" ry="48" fill="#3B1F0E" opacity="0.28" />
          {/* Surfboard silhouette */}
          <path
            d="M0 -50 C12 -34 15 -4 11 42 Q0 50 -11 42 C-15 -4 -12 -34 0 -50 Z"
            fill="url(#sc-surfboard)"
            stroke="#FFF8EE"
            strokeWidth="2.8"
            filter="url(#icing-shadow)"
          />
          {/* Crimson racing center stripe */}
          <path
            d="M0 -46 C4 -22 4 14 0 44 C-4 14 -4 -22 0 -46 Z"
            fill="#D63333"
          />
          {/* Glossy icing highlight */}
          <path
            d="M-6 -26 Q-9 -2 -6 22"
            fill="none"
            stroke="#FFFBE0"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Little turquoise coastal wave decal */}
          <path
            d="M-8 14 Q0 8 8 14"
            fill="none"
            stroke="#1BA8B8"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* ==================== CENTRAL GINGERBREAD DOOR, WREATH & STEPS ==================== */}
      <g id="sc-door-and-steps">
        {/* Recessed doorframe */}
        <rect
          x="345"
          y="420"
          width="54"
          height="108"
          rx="5"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="4"
          filter="url(#icing-shadow)"
        />
        {/* Door slab */}
        <rect
          x="350"
          y="425"
          width="44"
          height="99"
          rx="3"
          fill="url(#gingerbread-base)"
          filter="url(#biscuit-grain)"
        />
        {/* Glowing divided upper door window */}
        <rect
          x="356"
          y="431"
          width="32"
          height="32"
          rx="2"
          fill="url(#window-warm-glow)"
          opacity={windowGlowOpacity}
          stroke="#FFF8EE"
          strokeWidth="2.2"
        />
        <path d="M372 431 V463 M356 447 H388" stroke="#FFF8EE" strokeWidth="2" />
        {/* Lower door panels */}
        <rect
          x="357"
          y="472"
          width="12"
          height="42"
          rx="2"
          fill="url(#gingerbread-dark)"
          stroke="#EAB076"
          strokeWidth="1.2"
        />
        <rect
          x="375"
          y="472"
          width="12"
          height="42"
          rx="2"
          fill="url(#gingerbread-dark)"
          stroke="#EAB076"
          strokeWidth="1.2"
        />
        {/* Brass doorknob */}
        <circle cx="389" cy="482" r="3.2" fill="url(#patrol-gold)" stroke="#5A2D12" strokeWidth="1" />

        {/* Lush Christmas Holly Wreath with Red Bow on the door */}
        <g id="sc-door-wreath" transform="translate(372, 456)">
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="none"
            stroke="#2F5940"
            strokeWidth="8.5"
            filter="url(#icing-shadow)"
          />
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="none"
            stroke="url(#gum-leaf-grad)"
            strokeWidth="6.5"
            strokeDasharray="6 4"
          />
          {/* Leaf spikes around wreath */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-17"
              rx="4"
              ry="7"
              fill="url(#gum-leaf-grad)"
              stroke="#244732"
              strokeWidth="0.9"
              transform={`rotate(${deg})`}
            />
          ))}
          {/* Holly berries */}
          {[
            { bx: -14, by: 7 },
            { bx: -11, by: 11 },
            { bx: 14, by: 7 },
            { bx: 11, by: 11 },
            { bx: 0, by: 17 },
          ].map((b, i) => (
            <circle key={i} cx={b.bx} cy={b.by} r="2.6" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.7" />
          ))}
          {/* Festive crimson bow at top */}
          <path
            d="M0 -15 C-14 -26 -20 -10 -4 -10 Z M0 -15 C14 -26 20 -10 4 -10 Z"
            fill="url(#candy-red)"
            stroke="#FFF8EE"
            strokeWidth="1.1"
          />
          <path
            d="M-3 -12 L-10 3 L-4 0 Z M3 -12 L10 3 L4 0 Z"
            fill="#B62424"
          />
          <circle cx="0" cy="-13" r="3.4" fill="#F25252" stroke="#FFF8EE" strokeWidth="1" />
        </g>

        {/* Wooden Gingerbread Porch Steps leading down onto brown-sugar sand */}
        <g id="sc-steps">
          {[0, 1, 2, 3].map((step) => {
            const y = 524 + step * 8.5;
            const halfW = 28 + step * 3.2;
            return (
              <g key={step}>
                {/* Step riser */}
                <rect
                  x={372 - halfW}
                  y={y + 3}
                  width={halfW * 2}
                  height={6}
                  rx="2"
                  fill="url(#gingerbread-dark)"
                />
                {/* Step tread */}
                <rect
                  x={372 - halfW - 2}
                  y={y}
                  width={halfW * 2 + 4}
                  height={5.2}
                  rx="2.2"
                  fill="url(#gingerbread-light)"
                  stroke="#FFF8EE"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          {/* Sloped White-Iced Step Handrails */}
          <g stroke="#FFF8EE" strokeLinecap="round" strokeLinejoin="round" filter="url(#icing-shadow)">
            {/* Left rail */}
            <line x1="344" y1="494" x2="334" y2="526" strokeWidth="4.6" />
            <line x1="344" y1="494" x2="344" y2="532" strokeWidth="4.4" />
            <line x1="334" y1="526" x2="334" y2="558" strokeWidth="4.4" />
            <line x1="339" y1="510" x2="339" y2="544" strokeWidth="3.2" />
            {/* Right rail */}
            <line x1="400" y1="494" x2="410" y2="526" strokeWidth="4.6" />
            <line x1="400" y1="494" x2="400" y2="532" strokeWidth="4.4" />
            <line x1="410" y1="526" x2="410" y2="558" strokeWidth="4.4" />
            <line x1="405" y1="510" x2="405" y2="544" strokeWidth="3.2" />
          </g>
          {/* Peppermint finial dots atop handrails */}
          {[
            { cx: 344, cy: 492 },
            { cx: 400, cy: 492 },
            { cx: 334, cy: 525 },
            { cx: 410, cy: 525 },
          ].map((fin, i) => (
            <circle key={i} cx={fin.cx} cy={fin.cy} r="4.2" fill="#FFF8EE" stroke="#D63333" strokeWidth="1.6" />
          ))}
        </g>
      </g>

      {/* ==================== RIGHT PANED WINDOW & PICKET RAILING ==================== */}
      <g id="sc-right-window-porch">
        {/* Outer biscuit window frame */}
        <rect
          x="427"
          y="424"
          width="62"
          height="58"
          rx="6"
          fill="url(#gingerbread-dark)"
          stroke="#FFF8EE"
          strokeWidth="3.8"
          filter="url(#icing-shadow)"
        />
        {/* Cozy glowing glass */}
        <rect
          x="432"
          y="429"
          width="52"
          height="48"
          rx="3"
          fill="url(#window-warm-glow)"
          opacity={windowGlowOpacity}
          filter={timeOfDay !== 'arvo' ? 'url(#warm-glow)' : undefined}
        />
        {/* Soft scalloped interior curtain corners */}
        <path
          d="M432 429 H448 Q442 444 432 452 Z M484 429 H468 Q474 444 484 452 Z"
          fill="#D63333"
          opacity="0.34"
        />
        {/* Window glare & piped muntins */}
        <path d="M436 468 L452 434" stroke="#FFFFFF" strokeWidth="3" opacity="0.36" strokeLinecap="round" />
        <path d="M458 429 V477 M432 453 H484" stroke="#FFF8EE" strokeWidth="3.2" />
        {/* Gingerbread windowsill */}
        <rect
          x="422"
          y="479"
          width="72"
          height="8"
          rx="3"
          fill="url(#gingerbread-light)"
          stroke="#FFF8EE"
          strokeWidth="2"
        />

        {/* White Iced Picket Porch Railing on the right */}
        <g stroke="#FFF8EE" strokeLinecap="round" filter="url(#icing-shadow)">
          <line x1="406" y1="498" x2="512" y2="498" strokeWidth="4.4" />
          <line x1="406" y1="528" x2="512" y2="528" strokeWidth="3.4" />
          {[418, 432, 446, 460, 474, 488, 502].map((px) => (
            <line key={px} x1={px} y1="495" x2={px} y2="536" strokeWidth="4.2" />
          ))}
        </g>

        {/* Little coastal gum-leaf & holly planter tuft at front-right corner */}
        <g transform="translate(508, 536)">
          <ellipse cx="4" cy="4" rx="18" ry="8" fill="#2F5940" />
          <path
            d="M-12 4 Q-16 -12 -4 -8 Q-2 -20 8 -10 Q18 -16 18 2 Z"
            fill="url(#gum-leaf-grad)"
            stroke="#244732"
            strokeWidth="1.2"
          />
          <circle cx="-4" cy="-3" r="2.6" fill="#D63333" />
          <circle cx="8" cy="-5" r="2.6" fill="#D63333" />
          <circle cx="2" cy="1" r="2.2" fill="#FFD166" />
        </g>
      </g>

      {/* ==================== PITCHED GABLE ROOF, ICING DRIPS & FAIRY EAVES ==================== */}
      <g id="sc-gable-roof">
        {/* Deep toasted gingerbread overhang fascia */}
        <path
          d="M188 398 L360 256 L532 398 L516 408 L360 278 L204 408 Z"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Golden baked inner bargeboard highlight */}
        <path
          d="M198 398 L360 266 L522 398"
          fill="none"
          stroke="url(#gingerbread-light)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Lush Scalloped & Dripping Piped Royal-Icing Snow Trim */}
        <path
          d="M182 394
             L354 252
             Q360 247 366 252
             L538 394
             Q542 404 531 407
             Q521 410 515 399
             Q506 406 497 393
             Q486 398 478 383
             Q466 385 458 369
             Q446 370 438 353
             Q424 353 416 336
             Q402 335 394 318
             Q380 315 372 298
             Q360 292 348 298
             Q340 315 326 318
             Q318 335 304 336
             Q296 353 282 353
             Q274 370 262 369
             Q254 385 242 383
             Q234 398 223 393
             Q214 406 205 399
             Q199 410 189 407
             Q178 404 182 394 Z"
          fill="url(#icing-cream)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />
        {/* Piped icing ridge swirl dots along both roof slopes */}
        {[0, 1, 2, 3, 4, 5, 6].map((step) => {
          const lx = 206 + step * 24;
          const ly = 382 - step * 19.5;
          const rx = 514 - step * 24;
          const ry = 382 - step * 19.5;
          return (
            <g key={step}>
              <circle cx={lx} cy={ly} r="3.4" fill="#F2DFC2" stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx={rx} cy={ry} r="3.4" fill="#F2DFC2" stroke="#FFFFFF" strokeWidth="1.2" />
            </g>
          );
        })}
        {/* Festive apex holly-and-berry finial */}
        <g transform="translate(360, 260)">
          <ellipse cx="-8" cy="2" rx="8" ry="4" fill="url(#gum-leaf-grad)" transform="rotate(-24 -8 2)" />
          <ellipse cx="8" cy="2" rx="8" ry="4" fill="url(#gum-leaf-grad)" transform="rotate(24 8 2)" />
          <circle cx="-3" cy="2" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.8" />
          <circle cx="3" cy="2" r="3" fill="#D63333" stroke="#FFF8EE" strokeWidth="0.8" />
          <circle cx="0" cy="-2" r="3.2" fill="#F25252" stroke="#FFF8EE" strokeWidth="0.8" />
        </g>

        {/* Draped Fairy Lights tucked cleanly under the gable eaves */}
        <g id="sc-eave-lights" opacity={fairyOpacity}>
          <path
            d="M210 382 Q285 328 360 266 Q435 328 510 382"
            fill="none"
            stroke="#5A2D12"
            strokeWidth="1.6"
            opacity="0.7"
          />
          {EAVE_BULBS.map((bulb, idx) => {
            const color = getBulbColor(lightPattern, idx);
            const delay = `${(idx * 0.14).toFixed(2)}s`;
            return (
              <g key={idx} transform={`translate(${bulb.x}, ${bulb.y})`}>
                {timeOfDay !== 'arvo' && (
                  <circle
                    r="7.5"
                    fill={color}
                    opacity={timeOfDay === 'night' ? 0.42 : 0.28}
                    filter="url(#warm-glow)"
                  />
                )}
                <circle
                  className={`bf-bulb bf-bulb--${lightPattern}`}
                  style={{ animationDelay: delay }}
                  r="3.4"
                  fill={color}
                  stroke="#FFF8EE"
                  strokeWidth="0.9"
                />
              </g>
            );
          })}
        </g>
      </g>

      {/* ==================== GABLE PEAK PEPPERMINT LIFE RING ==================== */}
      <g id="sc-life-ring" transform="translate(360, 314)" filter="url(#icing-shadow)">
        {/* Outer piped rope loops */}
        <circle cx="0" cy="0" r="26" fill="none" stroke="#FFF8EE" strokeWidth="2.4" strokeDasharray="7 5" />
        {/* Main white ring base */}
        <circle cx="0" cy="0" r="20" fill="none" stroke="#FFF8EE" strokeWidth="11" />
        {/* 4 glossy crimson peppermint segments */}
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M-7 -18.5 A20 20 0 0 1 7 -18.5"
            fill="none"
            stroke="url(#candy-red)"
            strokeWidth="11"
            transform={`rotate(${angle})`}
          />
        ))}
        {/* Crisp inner & outer gingerbread edge shadows */}
        <circle cx="0" cy="0" r="25.2" fill="none" stroke="#8E4A1F" strokeWidth="1.3" opacity="0.55" />
        <circle cx="0" cy="0" r="14.5" fill="none" stroke="#5A2D12" strokeWidth="1.4" opacity="0.55" />
        {/* 4 royal-icing rope lashings */}
        {[45, 135, 225, 315].map((angle) => (
          <rect
            key={angle}
            x="-2.4"
            y="-25.5"
            width="4.8"
            height="11.5"
            rx="2"
            fill="#F7E8D0"
            stroke="#8E4A1F"
            strokeWidth="0.8"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>

      {/* ==================== GINGERBREAD SIGNBOARD ==================== */}
      <g id="sc-signboard" filter="url(#icing-shadow)">
        {/* Baked gingerbread outer plaque */}
        <rect
          x="275"
          y="344"
          width="170"
          height="55"
          rx="14"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="3.8"
        />
        {/* Frosted royal-icing plaque face */}
        <rect
          x="282"
          y="350"
          width="156"
          height="43"
          rx="10"
          fill="#FFF8EE"
          stroke="#D48C4F"
          strokeWidth="1.6"
        />
        {/* Corner royal-icing studs */}
        {[
          [289, 357],
          [431, 357],
          [289, 386],
          [431, 386],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.2" fill="#D63333" />
        ))}
        {/* Signboard Fraunces Typography */}
        <text
          x="360"
          y="368"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="16.5"
          fill="#3B1F0E"
          letterSpacing="0.2"
        >
          Surf Life
        </text>
        <text
          x="360"
          y="386"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="16.5"
          fill="#3B1F0E"
          letterSpacing="0.2"
        >
          Saving Club
        </text>
      </g>

      {/* ==================== BRASS PATROL BELL & CHIME BURST ==================== */}
      <g id="sc-patrol-bell">
        {/* Scroll mounting bracket under verandah fascia */}
        <path
          d="M320 400 H338 M329 400 V408 Q329 413 322 413"
          fill="none"
          stroke="#5A2D12"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="329" cy="407" r="2.6" fill="#F5C43B" stroke="#5A2D12" strokeWidth="1" />

        {/* Swinging Bell Pivot Group at (329, 408) */}
        <g transform="translate(329, 408)">
          <g className={bellAnimClass}>
            {/* Bell brass body */}
            <path
              d="M0 1 C-7 1 -9 8 -11 16 L-13.5 21 H13.5 L11 16 C9 8 7 1 0 1 Z"
              fill="url(#sc-brass-bell)"
              stroke="#5A2D12"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Bell rim lip */}
            <ellipse cx="0" cy="21" rx="13.5" ry="3.4" fill="#C88212" stroke="#5A2D12" strokeWidth="1.2" />
            {/* Glossy specular streak */}
            <path d="M-4 5 Q-7 11 -8 17" fill="none" stroke="#FFFBE0" strokeWidth="2.2" strokeLinecap="round" />
            {/* Bronze clapper & braided red pull-cord */}
            <circle cx="0" cy="23.5" r="3" fill="#7C3F19" stroke="#F5C43B" strokeWidth="0.9" />
            <path d="M0 26 Q2 34 -1 40" fill="none" stroke="#D63333" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="-1" cy="41" r="2.6" fill="#FFF8EE" stroke="#D63333" strokeWidth="1.2" />
          </g>

          {/* ActionPulse Golden Chime Soundwave Rings & Sparkles */}
          {isPulsing && (
            <g key={`sc-chime-${actionPulse}`} pointerEvents="none">
              <circle
                className="sc-chime-ring sc-chime-ring--d1"
                cx="0"
                cy="14"
                r="16"
                fill="none"
                stroke="#FFD166"
                strokeWidth="3.2"
                filter="url(#warm-glow)"
              />
              <circle
                className="sc-chime-ring sc-chime-ring--d2"
                cx="0"
                cy="14"
                r="16"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="2.6"
              />
              <circle
                className="sc-chime-ring sc-chime-ring--d3"
                cx="0"
                cy="14"
                r="16"
                fill="none"
                stroke="#F5C43B"
                strokeWidth="2.2"
              />
              {/* Celebratory golden chime sparkle pips */}
              {[
                { sx: '-24px', sy: '-18px', delay: '0.04s', color: '#FFD166' },
                { sx: '24px', sy: '-16px', delay: '0.1s', color: '#FFF8EE' },
                { sx: '-28px', sy: '14px', delay: '0.18s', color: '#F5C43B' },
                { sx: '26px', sy: '18px', delay: '0.24s', color: '#FFD166' },
                { sx: '4px', sy: '-28px', delay: '0.14s', color: '#FF6B6B' },
              ].map((sp, i) => (
                <g key={i} transform="translate(0, 12)">
                  <path
                    className="sc-sparkle"
                    style={
                      {
                        '--sx': sp.sx,
                        '--sy': sp.sy,
                        animationDelay: sp.delay,
                      } as React.CSSProperties
                    }
                    d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8 Z"
                    fill={sp.color}
                  />
                </g>
              ))}
            </g>
          )}
        </g>
      </g>

      {/* ==================== CANDY-CANE PATROL FLAGPOLE & AUSSIE FLAG ==================== */}
      <g id="sc-patrol-flagpole">
        {/* Gingerbread & iced base collar planted in the sand */}
        <path
          d="M190 540 Q202 528 214 540 Z"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2"
        />
        {/* Tall candy-cane striped pole (x: 202, y: 228..538) */}
        <rect
          x="197.5"
          y="230"
          width="9"
          height="308"
          rx="4.5"
          fill="url(#candy-stripe-red-white)"
          stroke="#8E4A1F"
          strokeWidth="1.4"
          filter="url(#icing-shadow)"
        />
        {/* Subtle vertical shine on candy pole */}
        <line
          x1="200.5"
          y1="234"
          x2="200.5"
          y2="534"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          opacity="0.55"
        />
        {/* Halyard icing cord */}
        <line x1="208" y1="236" x2="208" y2="495" stroke="#FFF8EE" strokeWidth="1.3" opacity="0.85" />
        {/* Golden ball finial at peak (202, 228) */}
        <circle cx="202" cy="228" r="6.5" fill="url(#patrol-gold)" stroke="#FFF8EE" strokeWidth="1.6" />
        <circle cx="200" cy="226" r="2" fill="#FFFBE0" />

        {/* Iconic Red-and-Yellow Half-and-Half Aussie Surf Patrol Flag */}
        <g transform="translate(207, 238)">
          <g className={flagAnimClass}>
            {/* Flag hoist sleeve */}
            <rect x="-2" y="-1" width="5" height="48" rx="2" fill="#FFF8EE" />
            <g clipPath="url(#sc-flag-clip)" filter="url(#icing-shadow)">
              {/* Top half: Crimson Patrol Red */}
              <rect x="0" y="-8" width="76" height="31" fill="url(#candy-red)" />
              {/* Bottom half: Patrol Gold */}
              <rect x="0" y="23" width="76" height="32" fill="url(#patrol-gold)" />
              {/* Center subtle piped seam */}
              <line x1="0" y1="23" x2="74" y2="23" stroke="#FFF8EE" strokeWidth="1.2" opacity="0.5" />
              {/* Breezy fold highlight & shadow */}
              <path
                d="M18 -6 Q24 22 18 52 L32 52 Q38 22 32 -6 Z"
                fill="#FFFFFF"
                opacity="0.18"
              />
              <path
                d="M44 -6 Q50 22 44 52 L56 52 Q62 22 56 -6 Z"
                fill="#3B1F0E"
                opacity="0.12"
              />
            </g>
            {/* Outer piped flag border outline */}
            <path
              d="M0 0 Q20 -6 38 1 Q56 8 72 -1 L70 46 Q52 53 35 46 Q18 39 0 45 Z"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </g>

          {/* ActionPulse Celebratory Sparkle Pips off the Flag */}
          {isPulsing && (
            <g key={`sc-flag-sparks-${actionPulse}`} pointerEvents="none">
              {[
                { x: 64, y: 4, sx: '18px', sy: '-14px', delay: '0.08s', color: '#FFD166' },
                { x: 70, y: 24, sx: '24px', sy: '4px', delay: '0.2s', color: '#FFF8EE' },
                { x: 58, y: 40, sx: '18px', sy: '14px', delay: '0.32s', color: '#FF5D73' },
              ].map((sp, i) => (
                <g key={i} transform={`translate(${sp.x}, ${sp.y})`}>
                  <path
                    className="sc-sparkle"
                    style={
                      {
                        '--sx': sp.sx,
                        '--sy': sp.sy,
                        animationDelay: sp.delay,
                      } as React.CSSProperties
                    }
                    d="M0 -5.5 L1.6 -1.6 L5.5 0 L1.6 1.6 L0 5.5 L-1.6 1.6 L-5.5 0 L-1.6 -1.6 Z"
                    fill={sp.color}
                  />
                </g>
              ))}
            </g>
          )}
        </g>
      </g>

      {/* ==================== DISCOVERED GOLD-ICING STAR BADGE ==================== */}
      {isDiscovered && (
        <g transform="translate(444, 344)" pointerEvents="none">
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
