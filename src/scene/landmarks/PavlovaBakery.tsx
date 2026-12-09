import React, { useEffect, useState } from 'react';
import type { LandmarkComponentProps, LightPattern } from '../../types/village';
import './beachfront.css';

const BAKERY_BULBS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 544, y: 398 },
  { x: 568, y: 403 },
  { x: 592, y: 416 },
  { x: 616, y: 424 },
  { x: 642, y: 425 },
  { x: 668, y: 425 },
  { x: 694, y: 425 },
  { x: 720, y: 425 },
  { x: 746, y: 425 },
  { x: 772, y: 425 },
  { x: 798, y: 425 },
  { x: 824, y: 424 },
  { x: 848, y: 416 },
  { x: 872, y: 403 },
  { x: 896, y: 398 },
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

const AWNING_STRIPES = Array.from({ length: 11 }, (_, i) => i);

/**
 * Layer 3 — Pavlova & Lamington Bakery (bounds x: 525..915, y: 265..580; grounded ~y: 560).
 * Owned by Beachfront Landmarks Builder (TASK-3).
 */
export const PavlovaBakery: React.FC<LandmarkComponentProps> = ({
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
      onSelect('bakery');
    }
  };

  const windowGlowOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.94 : 0.78;
  const hearthSpillOpacity =
    timeOfDay === 'night' ? 0.68 : timeOfDay === 'twilight' ? 0.42 : 0.14;
  const fairyOpacity =
    timeOfDay === 'night' ? 1 : timeOfDay === 'twilight' ? 0.92 : 0.42;
  const nightShadeOpacity =
    timeOfDay === 'night' ? 0.22 : timeOfDay === 'twilight' ? 0.07 : 0;

  const pulseVariant = actionPulse % 2 === 0 ? 'a' : 'b';
  const heroPavClass = isPulsing ? `pb-pav-pulse-${pulseVariant}` : '';

  return (
    <g data-spot-wrapper="bakery">
      <defs>
        <linearGradient id="pb-meringue-toast" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#FFF5E6" />
          <stop offset="84%" stopColor="#F3D4A8" />
          <stop offset="100%" stopColor="#DCA86D" />
        </linearGradient>

        <linearGradient id="pb-meringue-ridge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6A962" stopOpacity="0.48" />
          <stop offset="50%" stopColor="#FFF8EE" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#C9843B" stopOpacity="0.42" />
        </linearGradient>

        <radialGradient id="pb-strawberry" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF7575" />
          <stop offset="48%" stopColor="#D62828" />
          <stop offset="100%" stopColor="#8C1414" />
        </radialGradient>

        <radialGradient id="pb-kiwi" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#EEFFB8" />
          <stop offset="32%" stopColor="#B8E858" />
          <stop offset="80%" stopColor="#58A438" />
          <stop offset="100%" stopColor="#3B6E24" />
        </radialGradient>

        <linearGradient id="pb-lamington" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6B341C" />
          <stop offset="55%" stopColor="#4A2110" />
          <stop offset="100%" stopColor="#321409" />
        </linearGradient>

        <radialGradient id="pb-hearth-spill" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFD166" stopOpacity="0.78" />
          <stop offset="55%" stopColor="#F5A63B" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F5A63B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="pb-steam-cloud" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#FFF5E6" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFF5E6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Non-interactive chimney steam kept outside #landmark-bakery so bounding box stays 100% stable */}
      <g id="pb-chimney-steam-layer" pointerEvents="none">
        {/* Ambient slow vanilla steam wisps */}
        <g transform="translate(866, 272)">
          <path
            className="pb-steam-ambient"
            d="M0 0 C-8 -10 8 -18 0 -28"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            className="pb-steam-ambient"
            style={{ animationDelay: '2.1s' }}
            d="M6 2 C14 -9 -4 -17 4 -29"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.38"
          />
        </g>

        {/* ActionPulse swirling vanilla meringue steam clouds from chimney */}
        {isPulsing && (
          <g key={`pb-chimney-steam-${actionPulse}`} transform="translate(866, 276)">
            {[
              { dx: '-10px', dy: '-58px', r: 16, delay: '0s' },
              { dx: '18px', dy: '-72px', r: 19, delay: '0.18s' },
              { dx: '-4px', dy: '-84px', r: 14, delay: '0.36s' },
              { dx: '26px', dy: '-54px', r: 12, delay: '0.52s' },
            ].map((puff, i) => (
              <g
                key={i}
                className="pb-steam-billow"
                style={
                  {
                    '--dx': puff.dx,
                    '--dy': puff.dy,
                    animationDelay: puff.delay,
                  } as React.CSSProperties
                }
              >
                <circle cx="0" cy="0" r={puff.r} fill="url(#pb-steam-cloud)" />
                <circle cx={puff.r * 0.65} cy={-4} r={puff.r * 0.72} fill="url(#pb-steam-cloud)" />
                <circle cx={-puff.r * 0.55} cy={-3} r={puff.r * 0.65} fill="url(#pb-steam-cloud)" />
              </g>
            ))}
          </g>
        )}
      </g>

      <g
        id="landmark-bakery"
        className={`village-spot ${isSelected ? 'is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Pavlova & Lamington Bakery${isDiscovered ? ' (discovered)' : ''}`}
        aria-pressed={isSelected}
        data-time-of-day={timeOfDay}
        data-light-pattern={lightPattern}
        data-action-pulse={actionPulse}
        onClick={() => onSelect('bakery')}
        onKeyDown={handleKeyDown}
      >

      {/* ==================== GROUND CONTACT SHADOW & SELECTED AURA ==================== */}
      <ellipse
        cx="722"
        cy="562"
        rx="184"
        ry="16"
        fill="#4A240E"
        opacity={timeOfDay === 'night' ? 0.56 : 0.34}
        filter="url(#soft-shadow)"
      />
      <ellipse
        cx="574"
        cy="565"
        rx="32"
        ry="7"
        fill="#4A240E"
        opacity="0.34"
        filter="url(#soft-shadow)"
      />
      {isSelected && (
        <ellipse
          className="bf-selected-aura"
          cx="722"
          cy="561"
          rx="190"
          ry="20"
          fill="none"
          stroke="#FFD166"
          strokeWidth="4"
          filter="url(#warm-glow)"
        />
      )}

      {/* Warm golden bakery glow spilling onto sand in twilight/night */}
      {hearthSpillOpacity > 0 && (
        <ellipse
          cx="721"
          cy="558"
          rx="124"
          ry="17"
          fill="url(#pb-hearth-spill)"
          opacity={hearthSpillOpacity}
          pointerEvents="none"
        />
      )}

      {/* ==================== LAMINGTON-BRICK CHIMNEY ==================== */}
      <g id="pb-lamington-chimney">
        {/* Stacked chocolate-coconut lamington chimney body */}
        <rect
          x="844"
          y="282"
          width="44"
          height="74"
          rx="5"
          fill="url(#pb-lamington)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          filter="url(#icing-shadow)"
        />
        {/* Lamington brick mortar lines */}
        <path
          d="M844 298 H888 M844 314 H888 M844 330 H888 M866 282 V298 M856 298 V314 M876 298 V314 M866 314 V330 M856 330 V346"
          stroke="#D48C4F"
          strokeWidth="1.5"
          opacity="0.72"
        />
        {/* Snowy shredded coconut flecks across lamington bricks */}
        {[
          [851, 290],
          [860, 293],
          [874, 289],
          [881, 294],
          [849, 306],
          [864, 305],
          [882, 308],
          [853, 321],
          [871, 322],
          [879, 319],
          [860, 338],
          [876, 336],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.4" fill="#FFF8EE" opacity="0.88" />
        ))}
        {/* Scalloped royal-icing snow chimney cap */}
        <path
          d="M838 282 Q844 274 854 276 Q866 271 878 276 Q888 274 894 282 Q890 291 881 287 Q873 292 866 287 Q859 292 851 287 Q842 291 838 282 Z"
          fill="url(#icing-cream)"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          filter="url(#icing-shadow)"
        />
      </g>

      {/* ==================== MAIN GINGERBREAD WALLS & PIPED PILLARS ==================== */}
      <g id="pb-walls">
        {/* Main baked gingerbread body */}
        <rect
          x="558"
          y="392"
          width="326"
          height="168"
          rx="10"
          fill="url(#gingerbread-base)"
          stroke="#5A2D12"
          strokeWidth="2.4"
          filter="url(#biscuit-grain)"
        />
        {nightShadeOpacity > 0 && (
          <rect
            x="558"
            y="392"
            width="326"
            height="168"
            rx="10"
            fill="#131A3A"
            opacity={nightShadeOpacity}
          />
        )}

        {/* Left & Right Gingerbread Pillars with Ornate Royal-Icing Scrollwork */}
        {[558, 842].map((px) => (
          <g key={px}>
            <rect
              x={px}
              y="396"
              width="42"
              height="164"
              rx="6"
              fill="url(#gingerbread-dark)"
              stroke="#FFF8EE"
              strokeWidth="3.2"
              filter="url(#biscuit-grain)"
            />
            {/* Inner golden gingerbread panel */}
            <rect
              x={px + 6}
              y="404"
              width="30"
              height="148"
              rx="4"
              fill="url(#gingerbread-base)"
            />
            {/* Piped royal-icing diamond lattice & pearl dots */}
            <path
              d={`M${px + 10} 414 L${px + 32} 436 L${px + 10} 458 L${px + 32} 480 L${px + 10} 502 L${px + 32} 524 L${px + 10} 546
                  M${px + 32} 414 L${px + 10} 436 L${px + 32} 458 L${px + 10} 480 L${px + 32} 502 L${px + 10} 524 L${px + 32} 546`}
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
            />
            {[425, 447, 469, 491, 513, 535].map((dy) => (
              <circle key={dy} cx={px + 21} cy={dy} r="2.2" fill="#FFF8EE" />
            ))}
          </g>
        ))}

        {/* Coastal gum-leaf & berry tufts at base corners */}
        {[
          { x: 544, flip: 1 },
          { x: 896, flip: -1 },
        ].map((tuft, idx) => (
          <g key={idx} transform={`translate(${tuft.x}, 552) scale(${tuft.flip}, 1)`}>
            <path
              d="M-14 6 Q-18 -14 -4 -8 Q-2 -22 10 -10 Q18 -16 16 6 Z"
              fill="url(#gum-leaf-grad)"
              stroke="#244732"
              strokeWidth="1.2"
            />
            <circle cx="-3" cy="-2" r="2.6" fill="#D63333" />
            <circle cx="6" cy="-5" r="2.4" fill="#D63333" />
            <circle cx="1" cy="2" r="2.2" fill="#FFD166" />
          </g>
        ))}
      </g>

      {/* ==================== WIDE GLOWING BAKERY DISPLAY WINDOW ==================== */}
      <g id="pb-display-window">
        {/* Deep toasted interior framing */}
        <rect
          x="602"
          y="446"
          width="238"
          height="74"
          rx="6"
          fill="#632E11"
          stroke="#FFF8EE"
          strokeWidth="3.6"
          filter="url(#icing-shadow)"
        />
        {/* Warm golden glowing bakery interior */}
        <rect
          x="607"
          y="450"
          width="228"
          height="66"
          rx="3"
          fill="url(#window-warm-glow)"
          opacity={windowGlowOpacity}
          filter={timeOfDay !== 'arvo' ? 'url(#warm-glow)' : undefined}
        />
        {/* Cozy interior back shelf & hearth arch */}
        <path
          d="M686 516 V474 Q720 454 754 474 V516 Z"
          fill="#F5A63B"
          opacity="0.34"
        />
        <line x1="607" y1="478" x2="835" y2="478" stroke="#A35824" strokeWidth="2" opacity="0.4" />
        {/* Bakery interior table surface */}
        <rect x="607" y="508" width="228" height="8" fill="#8E4A1F" opacity="0.72" />

        {/* --- Left Display Stand: Berry & Kiwi Mini Pavlova --- */}
        <g transform="translate(648, 508)">
          {/* Scalloped cake stand */}
          <path d="M-12 0 H12 L6 -6 H-6 Z" fill="#D48C4F" stroke="#5A2D12" strokeWidth="1" />
          <rect x="-24" y="-9" width="48" height="4" rx="2" fill="#FFF8EE" stroke="#8E4A1F" strokeWidth="1" />
          {/* Whipped pavlova meringue base */}
          <path
            d="M-20 -9 C-22 -24 -12 -30 0 -29 C12 -30 22 -24 20 -9 Z"
            fill="url(#meringue-swirl)"
            stroke="#DCA86D"
            strokeWidth="1.2"
          />
          <path
            d="M-15 -14 Q-7 -20 0 -15 Q7 -20 15 -14"
            fill="none"
            stroke="#E9C89B"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Kiwi & ruby berries on top */}
          <circle cx="-8" cy="-26" r="4.5" fill="url(#pb-kiwi)" />
          <circle cx="8" cy="-26" r="4.5" fill="url(#pb-kiwi)" />
          <path d="M-4 -29 Q0 -37 4 -29 Q0 -24 -4 -29 Z" fill="url(#pb-strawberry)" />
          <circle cx="-13" cy="-23" r="2.6" fill="#D63333" />
          <circle cx="13" cy="-23" r="2.6" fill="#D63333" />
          <ellipse cx="0" cy="-34" rx="4" ry="2" fill="#4A7C59" />
        </g>

        {/* --- Center Display Stand: HERO Freshly-Piped Pavlova (Pops on ActionPulse!) --- */}
        <g transform="translate(720, 508)">
          {/* Ornate pedestal */}
          <path d="M-14 0 H14 L7 -7 H-7 Z" fill="#C9843B" stroke="#5A2D12" strokeWidth="1.1" />
          <rect x="-28" y="-10" width="56" height="4.5" rx="2" fill="#FFF8EE" stroke="#8E4A1F" strokeWidth="1.1" />

          {/* Hero Pavlova animated group */}
          <g className={heroPavClass}>
            {isPulsing && (
              <circle
                cx="0"
                cy="-24"
                r="26"
                fill="#FFD166"
                opacity="0.45"
                filter="url(#warm-glow)"
              />
            )}
            {/* Sculpted piped meringue nest */}
            <path
              d="M-24 -10 C-27 -27 -16 -35 0 -34 C16 -35 27 -27 24 -10 Z"
              fill="url(#pb-meringue-toast)"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            {/* Piped rosette flutes */}
            <path
              d="M-19 -14 Q-12 -24 -6 -14 Q0 -25 6 -14 Q12 -24 19 -14"
              fill="none"
              stroke="#E6B882"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Whipped cream crown */}
            <path
              d="M-14 -31 Q-6 -41 0 -35 Q6 -41 14 -31 Z"
              fill="#FFFFFF"
            />
            {/* Strawberries, kiwi, and mint leaves */}
            <circle cx="-11" cy="-31" r="5" fill="url(#pb-kiwi)" />
            <circle cx="11" cy="-31" r="5" fill="url(#pb-kiwi)" />
            <path d="M-5 -34 Q0 -44 5 -34 Q0 -28 -5 -34 Z" fill="url(#pb-strawberry)" />
            <path d="M-16 -27 Q-12 -34 -8 -27 Q-12 -23 -16 -27 Z" fill="url(#pb-strawberry)" />
            <path d="M8 -27 Q12 -34 16 -27 Q12 -23 8 -27 Z" fill="url(#pb-strawberry)" />
            <ellipse cx="-5" cy="-38" rx="4.5" ry="2.2" fill="#4A7C59" transform="rotate(-24 -5 -38)" />
            <ellipse cx="5" cy="-38" rx="4.5" ry="2.2" fill="#4A7C59" transform="rotate(24 5 -38)" />
            {/* Passionfruit gold seeds */}
            <circle cx="-2" cy="-26" r="1.4" fill="#F5C43B" />
            <circle cx="4" cy="-25" r="1.4" fill="#F5C43B" />
          </g>

        </g>

        {/* --- Right Display: Pyramid Stack of Chocolate-Coconut Lamingtons --- */}
        <g transform="translate(796, 508)">
          {/* Serving tray */}
          <rect x="-32" y="-4" width="64" height="4" rx="2" fill="#FFF8EE" stroke="#8E4A1F" strokeWidth="1" />
          {/* Bottom row of 3 square lamingtons + top row of 2 */}
          {[
            { x: -28, y: -22 },
            { x: -9, y: -22 },
            { x: 10, y: -22 },
            { x: -18, y: -39 },
            { x: 1, y: -39 },
          ].map((lam, idx) => (
            <g key={idx} transform={`translate(${lam.x}, ${lam.y})`}>
              {/* Dark chocolate lamington cube */}
              <rect
                x="0"
                y="0"
                width="17"
                height="17"
                rx="2.5"
                fill="url(#pb-lamington)"
                stroke="#FFF8EE"
                strokeWidth="1.1"
              />
              {/* Raspberry jam & cream middle peek line */}
              <line x1="1.5" y1="8.5" x2="15.5" y2="8.5" stroke="#D63333" strokeWidth="1.6" opacity="0.85" />
              {/* Snowy coconut dusting speckles */}
              <circle cx="4" cy="4" r="1.1" fill="#FFF8EE" />
              <circle cx="9" cy="3.5" r="1" fill="#FFF8EE" />
              <circle cx="13" cy="5" r="1.1" fill="#FFF8EE" />
              <circle cx="5" cy="13" r="1.1" fill="#FFF8EE" />
              <circle cx="11" cy="12.5" r="1" fill="#FFF8EE" />
              <circle cx="14" cy="14" r="0.9" fill="#FFF8EE" />
            </g>
          ))}
        </g>

        {/* Subtle window glass reflection streaks */}
        <path
          d="M618 504 L646 456 M634 504 L654 470 M788 504 L816 456"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.22"
          pointerEvents="none"
        />
      </g>

      {/* ==================== RED-AND-WHITE STRIPED CANDY AWNING ==================== */}
      <g id="pb-candy-awning" filter="url(#icing-shadow)">
        {AWNING_STRIPES.map((i) => {
          const w = 244 / AWNING_STRIPES.length;
          const x0 = 599 + i * w;
          const isRed = i % 2 === 0;
          return (
            <g key={i}>
              {/* Awning sloped body + scalloped valance hem */}
              <path
                d={`M${x0} 423 L${x0 + w} 423 L${x0 + w} 449 Q${x0 + w * 0.5} 459 ${x0} 449 Z`}
                fill={isRed ? 'url(#candy-red)' : '#FFF8EE'}
                stroke="#8E4A1F"
                strokeWidth="0.7"
              />
              {/* Soft curved candy highlight */}
              <path
                d={`M${x0 + 3} 426 V446`}
                stroke="#FFFFFF"
                strokeWidth="1.6"
                opacity={isRed ? 0.34 : 0.72}
              />
            </g>
          );
        })}
        {/* Piped royal-icing upper awning trim */}
        <line
          x1="598"
          y1="423"
          x2="844"
          y2="423"
          stroke="#FFF8EE"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* ==================== GINGERBREAD BRICK COUNTER BASE ==================== */}
      <g id="pb-counter-base">
        {/* Counter ledge */}
        <rect
          x="596"
          y="516"
          width="250"
          height="10"
          rx="4"
          fill="url(#gingerbread-light)"
          stroke="#FFF8EE"
          strokeWidth="2.4"
          filter="url(#icing-shadow)"
        />
        {/* Gingerbread brick counter apron */}
        <rect
          x="602"
          y="526"
          width="238"
          height="34"
          rx="3"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          filter="url(#biscuit-grain)"
        />
        {/* Piped white royal-icing brick mortar lines */}
        <path
          d="M602 537 H840 M602 548 H840
             M636 526 V537 M670 526 V537 M704 526 V537 M738 526 V537 M772 526 V537 M806 526 V537
             M619 537 V548 M653 537 V548 M687 537 V548 M721 537 V548 M755 537 V548 M789 537 V548 M823 537 V548
             M636 548 V560 M670 548 V560 M704 548 V560 M738 548 V560 M772 548 V560 M806 548 V560"
          stroke="#FFF8EE"
          strokeWidth="1.9"
          opacity="0.88"
        />
        {/* Piped icing scallop trim right beneath counter lip */}
        <path
          d="M604 527 Q614 534 624 527 Q634 534 644 527 Q654 534 664 527 Q674 534 684 527 Q694 534 704 527 Q714 534 724 527 Q734 534 744 527 Q754 534 764 527 Q774 534 784 527 Q794 534 804 527 Q814 534 824 527 Q834 534 840 527"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* ==================== SWIRLED PIPED PAVLOVA MERINGUE ROOF ==================== */}
      <g id="pb-meringue-roof">
        {/* Lower meringue base billows */}
        <path
          d="M532 396
             C526 364 552 332 588 326
             C602 296 646 276 688 286
             C702 268 724 256 734 268
             C738 274 734 282 746 286
             C790 278 838 296 854 326
             C890 332 914 364 908 396
             Q896 410 882 398
             Q866 412 850 398
             Q834 412 818 398
             Q800 412 784 398
             Q766 412 750 398
             Q736 412 720 398
             Q704 412 690 398
             Q672 412 656 398
             Q640 412 624 398
             Q606 412 590 398
             Q574 412 558 398
             Q544 410 532 396 Z"
          fill="url(#pb-meringue-toast)"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinejoin="round"
          filter="url(#icing-shadow)"
        />

        {/* Sculpted piped meringue swirl flutes & golden-toasted peaks */}
        <path
          d="M552 376 C566 340 608 332 640 344 C662 308 712 292 732 272 C734 294 762 316 798 342 C832 330 874 342 888 376"
          fill="none"
          stroke="url(#pb-meringue-ridge)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Crisp white piped swirl highlights */}
        <path
          d="M558 378 C578 350 618 340 648 348
             M636 336 C666 306 706 296 728 272
             M718 296 C754 302 786 322 814 346
             M798 344 C832 336 864 348 882 376"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Warm toasted caramel contour shading inside swirls */}
        <path
          d="M570 388 C594 362 634 354 668 358
             M664 338 C692 314 726 304 756 318
             M772 352 C806 348 844 356 870 384"
          fill="none"
          stroke="#DCA86D"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Top iconic whipped-cream swirl tip curl */}
        <path
          d="M718 286 C704 274 714 256 732 262 C724 268 726 278 738 282"
          fill="url(#icing-cream)"
          stroke="#E6B882"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* --- Glossy Kiwi Slices tucked into meringue roof --- */}
        {[
          { cx: 616, cy: 332, r: 15, rot: -16 },
          { cx: 828, cy: 338, r: 14, rot: 22 },
          { cx: 760, cy: 318, r: 12, rot: 8 },
        ].map((kiwi, idx) => (
          <g key={idx} transform={`translate(${kiwi.cx}, ${kiwi.cy}) rotate(${kiwi.rot})`}>
            <circle cx="0" cy="0" r={kiwi.r} fill="url(#pb-kiwi)" stroke="#FFF8EE" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx={kiwi.r * 0.36} ry={kiwi.r * 0.28} fill="#F4FFD1" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy={-kiwi.r * 0.56}
                rx="1.1"
                ry="2.2"
                fill="#2E1B0E"
                transform={`rotate(${a})`}
              />
            ))}
          </g>
        ))}

        {/* --- Spearmint Leaves framing the berries --- */}
        {[
          { x: 636, y: 310, rot: -42 },
          { x: 668, y: 314, rot: 26 },
          { x: 780, y: 316, rot: -22 },
          { x: 814, y: 320, rot: 46 },
          { x: 582, y: 348, rot: -55 },
        ].map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot})`}>
            <path
              d="M0 0 C-7 -9 -5 -22 0 -28 C5 -22 7 -9 0 0 Z"
              fill="url(#gum-leaf-grad)"
              stroke="#244732"
              strokeWidth="1.2"
            />
            <line x1="0" y1="-2" x2="0" y2="-23" stroke="#9ED4A7" strokeWidth="1.1" />
          </g>
        ))}

        {/* --- Glossy Ruby Strawberries crowning the pavlova roof --- */}
        {[
          { x: 654, y: 306, s: 1.15, rot: -16 },
          { x: 794, y: 314, s: 1.1, rot: 20 },
          { x: 594, y: 342, s: 0.92, rot: -26 },
        ].map((berry, idx) => (
          <g
            key={idx}
            transform={`translate(${berry.x}, ${berry.y}) rotate(${berry.rot}) scale(${berry.s})`}
            filter="url(#icing-shadow)"
          >
            {/* Strawberry heart berry body */}
            <path
              d="M0 -18 C11 -18 16 -8 12 4 C8 14 3 18 0 19 C-3 18 -8 14 -12 4 C-16 -8 -11 -18 0 -18 Z"
              fill="url(#pb-strawberry)"
              stroke="#781010"
              strokeWidth="1.1"
            />
            {/* Glossy shine */}
            <path
              d="M-6 -11 Q-9 -3 -6 4"
              fill="none"
              stroke="#FFD6D6"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Golden strawberry seeds */}
            {[
              [-5, -5],
              [2, -8],
              [6, -2],
              [-2, 3],
              [4, 7],
              [-5, 8],
              [0, 12],
            ].map(([sx, sy], j) => (
              <ellipse key={j} cx={sx} cy={sy} rx="1" ry="1.6" fill="#FFE694" />
            ))}
            {/* Leafy green calyx cap */}
            <path
              d="M-11 -15 Q-5 -11 0 -17 Q5 -11 11 -15 Q6 -21 0 -18 Q-6 -21 -11 -15 Z"
              fill="#3F7A4D"
              stroke="#244732"
              strokeWidth="0.9"
            />
          </g>
        ))}

        {/* Scattered icing sugar pearls & passionfruit gold dots on meringue */}
        {[
          [566, 368],
          [694, 326],
          [742, 318],
          [852, 358],
          [876, 376],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.6" fill={i % 2 === 0 ? '#FFD166' : '#FFF8EE'} />
        ))}
      </g>

      {/* ==================== GINGERBREAD SIGNBOARD WITH PAVLOVA & LAMINGTON ICONS ==================== */}
      <g id="pb-signboard" filter="url(#icing-shadow)">
        {/* Arched gingerbread biscuit plaque */}
        <path
          d="M584 414
             V374
             Q584 360 600 360
             Q656 340 721 340
             Q786 340 842 360
             Q858 360 858 374
             V414
             Q858 424 844 424
             H598
             Q584 424 584 414 Z"
          fill="url(#gingerbread-base)"
          stroke="#FFF8EE"
          strokeWidth="4"
        />
        {/* Cream frosted inner plaque face */}
        <path
          d="M592 411
             V376
             Q592 366 604 366
             Q658 348 721 348
             Q784 348 838 366
             Q850 366 850 376
             V411
             Q850 417 840 417
             H602
             Q592 417 592 411 Z"
          fill="#FFF8EE"
          stroke="#D48C4F"
          strokeWidth="1.6"
        />
        {/* Piped decorative icing dots around signboard border */}
        {[616, 650, 686, 721, 756, 792, 826].map((dx) => (
          <circle key={dx} cx={dx} cy="345" r="2.2" fill="#FFF8EE" />
        ))}

        {/* Left Mini Illustrated Pavlova Icon on Signboard */}
        <g transform="translate(618, 404)">
          <ellipse cx="0" cy="2" rx="18" ry="4" fill="#D48C4F" />
          <path
            d="M-15 1 C-16 -10 -9 -15 0 -14 C9 -15 16 -10 15 1 Z"
            fill="#FFF5E6"
            stroke="#C9843B"
            strokeWidth="1.2"
          />
          <circle cx="-5" cy="-13" r="3" fill="#D63333" />
          <circle cx="5" cy="-13" r="3" fill="#D63333" />
          <circle cx="0" cy="-16" r="3.4" fill="#F25252" />
          <ellipse cx="-8" cy="-15" rx="3.2" ry="1.6" fill="#4A7C59" transform="rotate(-24 -8 -15)" />
          <ellipse cx="8" cy="-15" rx="3.2" ry="1.6" fill="#4A7C59" transform="rotate(24 8 -15)" />
        </g>

        {/* Right Mini Illustrated Square Chocolate-Coconut Lamington Icon on Signboard */}
        <g transform="translate(822, 392)">
          {/* 3D isometric lamington cube */}
          <polygon points="-14,-6 0,-13 14,-6 0,1" fill="#6B341C" stroke="#FFF8EE" strokeWidth="1" />
          <polygon points="-14,-6 0,1 0,15 -14,8" fill="#4A2110" stroke="#FFF8EE" strokeWidth="1" />
          <polygon points="0,1 14,-6 14,8 0,15" fill="#3B1A0C" stroke="#FFF8EE" strokeWidth="1" />
          {/* Tiny snowy coconut speckles */}
          {[
            [-6, -6],
            [2, -8],
            [6, -5],
            [-9, 2],
            [-4, 7],
            [5, 4],
            [9, 1],
            [4, 10],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.1" fill="#FFF8EE" />
          ))}
        </g>

        {/* Signboard Fraunces Typography */}
        <text
          x="721"
          y="372"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="17"
          fill="#3B1F0E"
        >
          Pavlova &amp;
        </text>
        <text
          x="721"
          y="391"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="16.5"
          fill="#3B1F0E"
        >
          Lamington
        </text>
        <text
          x="721"
          y="409"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="16.5"
          fill="#8E4A1F"
        >
          Bakery
        </text>
      </g>

      {/* ==================== DRAPED FAIRY LIGHTS ALONG BAKERY EAVES ==================== */}
      <g id="pb-eave-lights" opacity={fairyOpacity}>
        {BAKERY_BULBS.map((bulb, idx) => {
          const color = getBulbColor(lightPattern, idx);
          const delay = `${(idx * 0.13).toFixed(2)}s`;
          return (
            <g key={idx} transform={`translate(${bulb.x}, ${bulb.y})`}>
              {timeOfDay !== 'arvo' && (
                <circle
                  r="7"
                  fill={color}
                  opacity={timeOfDay === 'night' ? 0.44 : 0.28}
                  filter="url(#warm-glow)"
                />
              )}
              <circle
                className={`bf-bulb bf-bulb--${lightPattern}`}
                style={{ animationDelay: delay }}
                r="3.2"
                fill={color}
                stroke="#FFF8EE"
                strokeWidth="0.9"
              />
            </g>
          );
        })}
      </g>

      {/* ==================== WOODEN A-FRAME CHALKBOARD MENU SIGN ON SAND ==================== */}
      <g id="pb-chalkboard-sign" transform="translate(548, 498)" filter="url(#icing-shadow)">
        {/* Back A-frame easel prop leg */}
        <path
          d="M12 4 L0 64 L6 66 L18 6 Z"
          fill="url(#gingerbread-dark)"
          stroke="#5A2D12"
          strokeWidth="1.2"
        />
        {/* Front wooden cinnamon easel frame */}
        <path
          d="M10 4 L48 4 L56 68 L49 69 L47 58 L13 58 L11 69 L4 68 Z"
          fill="url(#wood-cinnamon)"
          stroke="#FFF8EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Slate-espresso chalkboard panel */}
        <polygon
          points="13,9 45,9 50,53 10,53"
          fill="#2D1D16"
          stroke="#D48C4F"
          strokeWidth="1.4"
        />
        {/* Hand-drawn chalk border */}
        <polygon
          points="16,12 42,12 46,50 14,50"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1"
          strokeDasharray="3 2"
          opacity="0.72"
        />
        {/* Chalk Pavlova Swirl Doodle */}
        <path
          d="M21 29 C20 22 25 21 29 21 C33 21 38 22 37 29 Z"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M24 21 C25 16 30 14 31 18 C32 16 35 19 34 21"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="29" cy="17" r="1.5" fill="#FF7575" />
        {/* Tiny chalk divider & mini lamington cube doodle */}
        <line x1="20" y1="33" x2="39" y2="33" stroke="#FFD166" strokeWidth="1.1" strokeDasharray="2 2" />
        <polygon
          points="23,40 30,36 37,40 30,44"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.3"
        />
        <polygon
          points="23,40 30,44 30,48 23,45"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.3"
        />
        <polygon
          points="30,44 37,40 37,45 30,48"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.3"
        />
      </g>

      {/* ==================== ACTIONPULSE FLOATING VANILLA STEAM & BERRY SPARKLES (ABOVE AWNING) ==================== */}
      {isPulsing && (
        <g
          key={`pb-window-pop-${actionPulse}`}
          transform="translate(720, 470)"
          pointerEvents="none"
        >
          {[
            { dx: '-24px', dy: '-54px', r: 12, delay: '0.02s' },
            { dx: '20px', dy: '-60px', r: 13, delay: '0.16s' },
            { dx: '0px', dy: '-68px', r: 11, delay: '0.28s' },
          ].map((st, i) => (
            <circle
              key={`st-${i}`}
              className="pb-steam-billow"
              style={
                {
                  '--dx': st.dx,
                  '--dy': st.dy,
                  animationDelay: st.delay,
                } as React.CSSProperties
              }
              cx="0"
              cy="0"
              r={st.r}
              fill="url(#pb-steam-cloud)"
            />
          ))}
          {[
            { px: '-30px', delay: '0.04s', color: '#FFD166', kind: 'star' },
            { px: '28px', delay: '0.12s', color: '#FF5D73', kind: 'berry' },
            { px: '-14px', delay: '0.22s', color: '#FFF8EE', kind: 'star' },
            { px: '16px', delay: '0.28s', color: '#FFD166', kind: 'star' },
            { px: '-2px', delay: '0.08s', color: '#63D471', kind: 'berry' },
          ].map((sp, i) => (
            <g key={`sp-${i}`} transform="translate(0, 0)">
              {sp.kind === 'star' ? (
                <path
                  className="pb-sugar-sparkle"
                  style={{ '--px': sp.px, animationDelay: sp.delay } as React.CSSProperties}
                  d="M0 -6.5 L1.9 -1.9 L6.5 0 L1.9 1.9 L0 6.5 L-1.9 1.9 L-6.5 0 L-1.9 -1.9 Z"
                  fill={sp.color}
                />
              ) : (
                <circle
                  className="pb-sugar-sparkle"
                  style={{ '--px': sp.px, animationDelay: sp.delay } as React.CSSProperties}
                  r="4"
                  fill={sp.color}
                  stroke="#FFF8EE"
                  strokeWidth="1"
                />
              )}
            </g>
          ))}
        </g>
      )}

      {/* ==================== DISCOVERED GOLD-ICING STAR BADGE ==================== */}
      {isDiscovered && (
        <g transform="translate(856, 360)" pointerEvents="none">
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
    </g>
  );
};
