import React, { useEffect, useRef, useState } from 'react';
import { VILLAGE_SPOTS } from '../data/landmarks';
import type { AussieCharactersProps, CritterId } from '../types/village';
import './characters.css';

const CRITTER_ORDER: CritterId[] = ['santa', 'kangaroos', 'kookaburra', 'wombat'];
const BURST_DURATION_MS = 2500;

interface DiscoveredSparkleProps {
  cx: number;
  cy: number;
}

const DiscoveredSparkle: React.FC<DiscoveredSparkleProps> = ({ cx, cy }) => (
  <g className="discovered-badge-sparkle" pointerEvents="none" aria-hidden="true">
    <circle cx={cx} cy={cy} r="10.5" fill="#FFF8EE" stroke="#8E4A1F" strokeWidth="1.6" />
    <path
      d={`M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 7} ${cy} L${cx + 2} ${cy + 2} L${cx} ${cy + 7} L${cx - 2} ${cy + 2} L${cx - 7} ${cy} L${cx - 2} ${cy - 2} Z`}
      fill="#F5C43B"
      stroke="#8E4A1F"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
  </g>
);

/**
 * Layer 5 — Four interactive Australian Christmas gingerbread critters:
 * Surfing Gingerbread Santa, Six White Boomers (Kangaroos), Laughing Kookaburra,
 * and Christmas Wombat.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const AussieCharacters: React.FC<AussieCharactersProps> = ({
  timeOfDay,
  selectedId,
  discoveredIds,
  actionPulses,
  onSelect,
}) => {
  const [activeBursts, setActiveBursts] = useState<Record<CritterId, number>>({
    santa: 0,
    kangaroos: 0,
    kookaburra: 0,
    wombat: 0,
  });

  const prevPulsesRef = useRef<Record<CritterId, number>>({
    santa: actionPulses.santa,
    kangaroos: actionPulses.kangaroos,
    kookaburra: actionPulses.kookaburra,
    wombat: actionPulses.wombat,
  });

  const timersRef = useRef<Partial<Record<CritterId, number>>>({});

  useEffect(() => {
    for (const id of CRITTER_ORDER) {
      const nextVal = actionPulses[id];
      if (nextVal > prevPulsesRef.current[id]) {
        prevPulsesRef.current[id] = nextVal;
        setActiveBursts((prev) => ({ ...prev, [id]: nextVal }));

        const existingTimer = timersRef.current[id];
        if (existingTimer !== undefined) {
          window.clearTimeout(existingTimer);
        }
        timersRef.current[id] = window.setTimeout(() => {
          setActiveBursts((prev) =>
            prev[id] === nextVal ? { ...prev, [id]: 0 } : prev,
          );
          delete timersRef.current[id];
        }, BURST_DURATION_MS);
      }
    }
  }, [
    actionPulses.santa,
    actionPulses.kangaroos,
    actionPulses.kookaburra,
    actionPulses.wombat,
  ]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of CRITTER_ORDER) {
        const t = timers[id];
        if (t !== undefined) {
          window.clearTimeout(t);
        }
      }
    };
  }, []);

  const handleKeyDown = (id: CritterId) => (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };

  const isNight = timeOfDay === 'night';
  const isTwilight = timeOfDay === 'twilight';
  const ambientRimOpacity = isNight ? 0.55 : isTwilight ? 0.35 : 0.16;

  return (
    <g id="layer-aussie-characters" data-time-of-day={timeOfDay}>
      {/* Character-specific gradients (prefixed char-* to prevent SVG ID collisions) */}
      <defs>
        <linearGradient id="char-santa-boardies" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#26C2CE" />
          <stop offset="55%" stopColor="#1290A2" />
          <stop offset="100%" stopColor="#0A6475" />
        </linearGradient>

        <linearGradient id="char-sunnies-lens" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#422B1F" />
          <stop offset="50%" stopColor="#1C100A" />
          <stop offset="100%" stopColor="#0E0806" />
        </linearGradient>

        <linearGradient id="char-kooka-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A66031" />
          <stop offset="52%" stopColor="#773D1A" />
          <stop offset="100%" stopColor="#4D240D" />
        </linearGradient>

        <linearGradient id="char-kooka-beak" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5D3319" />
          <stop offset="60%" stopColor="#9B5B2D" />
          <stop offset="100%" stopColor="#DDA05E" />
        </linearGradient>

        <radialGradient id="char-wombat-body" cx="45%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#C97E43" />
          <stop offset="58%" stopColor="#9C5525" />
          <stop offset="100%" stopColor="#6E3513" />
        </radialGradient>

        <linearGradient id="char-surfboard-stripe" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF8EE" />
          <stop offset="100%" stopColor="#F5DFC2" />
        </linearGradient>

        <clipPath id="char-surfboard-clip">
          <path d="M168 812 C192 786, 266 770, 336 768 C362 767, 384 771, 390 778 C382 794, 348 812, 286 822 C232 830, 186 827, 168 812 Z" />
        </clipPath>
      </defs>

      {/* =================================================================== */}
      {/* 1. SURFING GINGERBREAD SANTA (bounds x: 145..395, y: 590..835)       */}
      {/* =================================================================== */}
      <g
        id="critter-santa"
        className={`village-spot critter-spot${selectedId === 'santa' ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${VILLAGE_SPOTS.santa.name}${discoveredIds.has('santa') ? ' (discovered)' : ''}`}
        aria-pressed={selectedId === 'santa'}
        data-action-pulse={actionPulses.santa}
        onClick={() => onSelect('santa')}
        onKeyDown={handleKeyDown('santa')}
      >
        {/* Generous stable hit target strictly enclosing idle motion & filters */}
        <rect x="134" y="592" width="276" height="260" rx="28" fill="transparent" />

        <g className="critter-santa-idle">
          <g
            key={activeBursts.santa ? `santa-burst-${activeBursts.santa}` : 'santa-rest'}
            className={activeBursts.santa ? 'santa-carve-burst' : undefined}
          >
            {/* Wave shadow under surfboard */}
            <ellipse
              cx="276"
              cy="816"
              rx="104"
              ry="14"
              fill="#0A4F61"
              opacity="0.34"
              filter="url(#soft-shadow)"
            />

            {/* Red-and-white candy-cane surfboard */}
            <g filter="url(#icing-shadow)">
              <path
                d="M168 812 C192 786, 266 770, 336 768 C362 767, 384 771, 390 778 C382 794, 348 812, 286 822 C232 830, 186 827, 168 812 Z"
                fill="url(#char-surfboard-stripe)"
              />
              <g clipPath="url(#char-surfboard-clip)">
                {/* Crisp candy-cane diagonal stripes */}
                <path d="M180 835 L220 760 L242 760 L202 835 Z" fill="url(#candy-red)" />
                <path d="M226 835 L266 760 L288 760 L248 835 Z" fill="url(#candy-red)" />
                <path d="M272 835 L312 760 L334 760 L294 835 Z" fill="url(#candy-red)" />
                <path d="M318 835 L358 760 L380 760 L340 835 Z" fill="url(#candy-red)" />
                {/* Glossy rail highlight */}
                <path
                  d="M186 804 C228 784, 304 774, 376 776"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                {/* Shaded board rail underside */}
                <path
                  d="M174 816 C224 826, 316 816, 386 781"
                  fill="none"
                  stroke="#8E4A1F"
                  strokeWidth="4"
                  opacity="0.32"
                />
              </g>
              {/* Piped royal-icing surfboard outline */}
              <path
                d="M168 812 C192 786, 266 770, 336 768 C362 767, 384 771, 390 778 C382 794, 348 812, 286 822 C232 830, 186 827, 168 812 Z"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
            </g>

            {/* Gingerbread Santa legs planted in surf stance */}
            <g filter="url(#biscuit-grain)">
              {/* Left (back) leg */}
              <path
                d="M236 742 L214 786 C210 794, 217 802, 227 800 L244 795 L259 752 Z"
                fill="url(#gingerbread-base)"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
              {/* Right (front) leg */}
              <path
                d="M276 742 L288 784 C291 793, 302 796, 310 790 C316 785, 314 776, 308 770 L297 738 Z"
                fill="url(#gingerbread-base)"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
            </g>
            {/* Piped royal-icing leg outline & ankle trim */}
            <path
              d="M235 745 L214 786 C210 794, 217 802, 227 800 L243 794 L257 755"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M277 744 L288 784 C291 793, 302 796, 310 790 C315 785, 313 777, 307 771 L297 742"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Gingerbread Santa torso & outstretched balancing arms */}
            <g filter="url(#biscuit-grain)">
              <path
                d="M236 694 C216 692, 188 682, 174 676 C163 672, 155 681, 161 691 C166 700, 198 710, 232 713 L233 746 L296 746 L298 714 C320 718, 344 726, 355 724 C366 722, 368 709, 358 703 C344 695, 320 692, 296 692 Z"
                fill="url(#gingerbread-base)"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
            </g>
            {/* Piped royal-icing torso & arm outlines */}
            <path
              d="M236 694 C216 692, 188 682, 174 676 C163 672, 155 681, 161 691 C166 700, 198 710, 232 713 L233 746 M296 746 L298 714 C320 718, 344 726, 355 724 C366 722, 368 709, 358 703 C344 695, 320 692, 296 692"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#icing-shadow)"
            />
            {/* Royal-icing gingerbread cuff squiggles on wrists */}
            <path
              d="M179 681 C177 688, 175 693, 174 697"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M343 701 C341 708, 340 714, 339 719"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Warm gingerbread belly highlight */}
            <ellipse cx="265" cy="721" rx="16" ry="8" fill="#EAB076" opacity="0.4" />

            {/* Teal Hibiscus Boardshorts */}
            <g filter="url(#icing-shadow)">
              <path
                d="M231 731 C250 726, 281 726, 300 731 L308 765 C295 771, 280 770, 268 762 L265 752 L260 763 C247 770, 232 770, 221 763 Z"
                fill="url(#char-santa-boardies)"
                stroke="#FFF8EE"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              {/* Waistband & piped drawstring */}
              <path
                d="M232 735 C252 730, 280 730, 299 735"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M265 733 C261 741, 259 745, 257 748 M265 733 C269 741, 271 745, 273 748"
                fill="none"
                stroke="#FFF8EE"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Hibiscus flower 1 (left leg) */}
              <g transform="translate(244 753)">
                <circle cx="0" cy="-4.2" r="3.4" fill="#FFF8EE" />
                <circle cx="4" cy="-1.2" r="3.4" fill="#FFF8EE" />
                <circle cx="2.5" cy="3.4" r="3.4" fill="#FFF8EE" />
                <circle cx="-2.5" cy="3.4" r="3.4" fill="#FFF8EE" />
                <circle cx="-4" cy="-1.2" r="3.4" fill="#FFF8EE" />
                <circle cx="0" cy="0" r="2.3" fill="#FFD166" />
              </g>
              {/* Hibiscus flower 2 (right leg) */}
              <g transform="translate(287 752)">
                <circle cx="0" cy="-4" r="3.2" fill="#FFF8EE" />
                <circle cx="3.8" cy="-1.2" r="3.2" fill="#FFF8EE" />
                <circle cx="2.3" cy="3.2" r="3.2" fill="#FFF8EE" />
                <circle cx="-2.3" cy="3.2" r="3.2" fill="#FFF8EE" />
                <circle cx="-3.8" cy="-1.2" r="3.2" fill="#FFF8EE" />
                <circle cx="0" cy="0" r="2.1" fill="#F27D63" />
              </g>
            </g>

            {/* Gingerbread Santa Head */}
            <g filter="url(#biscuit-grain)">
              <circle
                cx="266"
                cy="668"
                r="31"
                fill="url(#gingerbread-light)"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
            </g>
            <circle
              cx="266"
              cy="668"
              r="31"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.6"
              filter="url(#icing-shadow)"
            />

            {/* Rosy baked cheeks */}
            <ellipse cx="246" cy="672" rx="6" ry="3.8" fill="#E36D5B" opacity="0.55" />
            <ellipse cx="288" cy="670" rx="6" ry="3.8" fill="#E36D5B" opacity="0.55" />

            {/* Fluffy piped royal-icing white Santa beard */}
            <g filter="url(#icing-shadow)">
              <path
                d="M236 672 C233 688, 241 704, 252 708 C256 714, 267 716, 275 712 C285 712, 294 703, 296 691 C301 684, 300 673, 294 667 C286 677, 277 678, 267 678 C256 678, 245 677, 236 672 Z"
                fill="url(#icing-cream)"
                stroke="#FFF8EE"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Soft meringue curl shadow lines */}
              <path
                d="M245 693 C251 700, 260 701, 266 697 C272 702, 282 700, 288 692"
                fill="none"
                stroke="#E5CFAF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Happy grin peeking beneath moustache */}
              <path
                d="M259 685 C264 691, 274 691, 278 685"
                fill="#7C251B"
                stroke="#5A1A12"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Piped curling moustache */}
              <path
                d="M268 677 C261 673, 249 676, 246 683 C253 686, 263 684, 268 680 C274 684, 284 686, 291 681 C287 674, 275 673, 268 677 Z"
                fill="#FFFFFF"
                stroke="#E8D4B7"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </g>

            {/* Cute gingerbread button nose */}
            <ellipse cx="268" cy="672" rx="5.5" ry="4.4" fill="#D48C4F" stroke="#8E4A1F" strokeWidth="1.2" />
            <ellipse cx="266.5" cy="670.8" rx="2" ry="1.2" fill="#FFE6C4" opacity="0.8" />

            {/* Cool Dark Beach Sunnies */}
            <g>
              {/* Frame & bridge */}
              <path
                d="M242 657 L294 655 L292 666 C291 671, 284 673, 277 671 C272 669, 270 665, 268 662 L265 662 C263 665, 261 669, 255 671 C248 673, 243 670, 242 665 Z"
                fill="#2E180C"
                stroke="#FFF8EE"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Left lens */}
              <path
                d="M245 659 L264 658 L262 666 C261 669, 256 670, 251 669 C247 668, 245 665, 245 662 Z"
                fill="url(#char-sunnies-lens)"
              />
              {/* Right lens */}
              <path
                d="M270 658 L291 657 L289 665 C288 669, 283 670, 278 669 C273 668, 271 665, 270 661 Z"
                fill="url(#char-sunnies-lens)"
              />
              {/* Sunnies glossy shine lines */}
              <path
                d="M249 665 L255 660 M275 665 L281 659"
                stroke="#FFF8EE"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.82"
              />
            </g>

            {/* Crimson & Royal-Icing Santa Hat */}
            <g filter="url(#icing-shadow)">
              <path
                d="M236 649 C239 625, 266 616, 289 629 C297 634, 297 643, 294 646 C276 643, 252 645, 236 649 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Floppy hat tail curving left */}
              <path
                d="M244 636 C230 630, 217 636, 213 649 C220 652, 231 649, 239 646 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Hat highlight */}
              <path
                d="M250 632 C262 626, 276 628, 284 634"
                fill="none"
                stroke="#FF8D8D"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.7"
              />
              {/* Fluffy scalloped icing brim */}
              <path
                d="M233 651 C234 643, 244 640, 251 643 C257 638, 269 638, 275 642 C283 639, 294 642, 297 649 C298 655, 291 658, 284 656 C275 654, 255 654, 241 657 C235 658, 232 655, 233 651 Z"
                fill="url(#icing-cream)"
                stroke="#FFF8EE"
                strokeWidth="1.6"
              />
              {/* Fluffy icing pom-pom */}
              <circle cx="211" cy="649" r="9.5" fill="url(#icing-cream)" stroke="#E5CFAF" strokeWidth="1.4" />
              <circle cx="209" cy="646" r="3" fill="#FFFFFF" opacity="0.85" />
            </g>

            {/* Whipped pavlova meringue foam curling around the surfboard */}
            <g opacity="0.96">
              <path
                d="M156 822 C164 804, 184 804, 194 816 C204 806, 224 812, 230 824 C210 831, 174 832, 156 822 Z"
                fill="url(#meringue-swirl)"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <circle cx="170" cy="796" r="4" fill="#FFFFFF" />
              <circle cx="158" cy="806" r="3" fill="#FFF8EE" />
              <circle cx="378" cy="794" r="3.6" fill="#FFFFFF" opacity="0.9" />
            </g>

            {/* Subtle twilight/night fairy rim highlight */}
            {ambientRimOpacity > 0.2 && (
              <path
                d="M238 648 C246 626, 274 620, 292 634"
                fill="none"
                stroke="#FFD166"
                strokeWidth="2"
                strokeLinecap="round"
                opacity={ambientRimOpacity}
              />
            )}
          </g>
        </g>

        {/* Action Pulse Burst: Whipped meringue splash + "G'day, Ho Ho Ho!" speech bubble */}
        {activeBursts.santa > 0 && (
          <g key={`santa-fx-${activeBursts.santa}`} pointerEvents="none" aria-hidden="true">
            <g className="santa-splash-burst">
              <circle cx="164" cy="784" r="6" fill="#FFFFFF" />
              <circle cx="152" cy="768" r="4.2" fill="#FFF8EE" />
              <circle cx="178" cy="762" r="3.8" fill="#FFD166" />
              <circle cx="374" cy="754" r="5" fill="#FFFFFF" />
              <circle cx="388" cy="766" r="3.8" fill="#FFD166" />
              <path
                d="M362 746 L364 751 L369 753 L364 755 L362 760 L360 755 L355 753 L360 751 Z"
                fill="#FFD166"
              />
            </g>

            <g className="critter-bubble-pop" filter="url(#icing-shadow)">
              <path
                d="M288 594 H386 C392 594, 396 598, 396 604 V626 C396 632, 392 636, 386 636 H316 L301 647 L305 636 H288 C282 636, 278 632, 278 626 V604 C278 598, 282 594, 288 594 Z"
                fill="#FFF8EE"
                stroke="#8E4A1F"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <text
                x="337"
                y="620"
                textAnchor="middle"
                fill="#3B1F0E"
                fontFamily="var(--font-display)"
                fontWeight="700"
                fontSize="13.5"
              >
                G&apos;day, Ho Ho Ho!
              </text>
            </g>
          </g>
        )}

        {discoveredIds.has('santa') && <DiscoveredSparkle cx={332} cy={656} />}
      </g>

      {/* =================================================================== */}
      {/* 2. GINGERBREAD KANGAROOS / SIX WHITE BOOMERS (x: 565..885, 540..700)*/}
      {/* =================================================================== */}
      <g
        id="critter-kangaroos"
        className={`village-spot critter-spot${selectedId === 'kangaroos' ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${VILLAGE_SPOTS.kangaroos.name}${discoveredIds.has('kangaroos') ? ' (discovered)' : ''}`}
        aria-pressed={selectedId === 'kangaroos'}
        data-action-pulse={actionPulses.kangaroos}
        onClick={() => onSelect('kangaroos')}
        onKeyDown={handleKeyDown('kangaroos')}
      >
        {/* Generous stable hit target strictly enclosing idle motion & filters */}
        <rect x="554" y="532" width="340" height="180" rx="26" fill="transparent" />

        {/* Contact shadows on brown-sugar sand */}
        <g
          key={activeBursts.kangaroos ? `roo-shadow-${activeBursts.kangaroos}` : 'roo-shadow-rest'}
          className={activeBursts.kangaroos ? 'roo-shadow-hop' : undefined}
        >
          <ellipse
            cx="672"
            cy="691"
            rx="54"
            ry="8.5"
            fill="#8E4A1F"
            opacity="0.34"
            filter="url(#soft-shadow)"
          />
          <ellipse
            cx="824"
            cy="690"
            rx="32"
            ry="6.5"
            fill="#8E4A1F"
            opacity="0.3"
            filter="url(#soft-shadow)"
          />
        </g>

        {/* ---- MOTHER GINGERBREAD KANGAROO ---- */}
        <g className="critter-roo-mum-idle">
          <g
            key={activeBursts.kangaroos ? `roo-mum-${activeBursts.kangaroos}` : 'roo-mum-rest'}
            className={activeBursts.kangaroos ? 'roo-mum-hop-burst' : undefined}
          >
            {/* Baked gingerbread silhouette */}
            <g filter="url(#biscuit-grain)">
              <path
                d="M572 612 C584 624, 608 632, 628 627 C642 624, 658 614, 678 604 C690 598, 697 586, 703 576 C705 568, 709 558, 715 556 C721 555, 725 562, 726 569 C734 570, 745 574, 748 581 C750 587, 744 593, 735 593 L723 593 C718 603, 718 612, 722 618 C730 618, 739 623, 739 630 C739 635, 732 637, 725 634 L715 630 C710 644, 698 656, 682 661 L668 677 L652 688 C646 691, 640 686, 643 680 L654 667 L663 656 C650 656, 639 652, 631 644 C612 648, 583 641, 571 620 C569 616, 570 611, 572 612 Z"
                fill="url(#gingerbread-base)"
                stroke="#8E4A1F"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Back ear peeking slightly behind */}
              <path
                d="M703 571 C699 558, 703 551, 708 553 C712 555, 713 563, 712 570 Z"
                fill="url(#gingerbread-dark)"
                stroke="#8E4A1F"
                strokeWidth="1.5"
              />
              {/* Far bounding hind leg */}
              <path
                d="M684 654 L696 673 L683 685 C678 688, 673 683, 677 678 L684 671 L675 656 Z"
                fill="url(#gingerbread-dark)"
                stroke="#8E4A1F"
                strokeWidth="1.6"
              />
            </g>

            {/* Crisp outer piped royal-icing cookie outline */}
            <path
              d="M572 612 C584 624, 608 632, 628 627 C642 624, 658 614, 678 604 C690 598, 697 586, 703 576 C705 568, 709 558, 715 556 C721 555, 725 562, 726 569 C734 570, 745 574, 748 581 C750 587, 744 593, 735 593 L723 593 C718 603, 718 612, 722 618 C730 618, 739 623, 739 630 C739 635, 732 637, 725 634 L715 630 C710 644, 698 656, 682 661 L668 677 L652 688 C646 691, 640 686, 643 680 L654 667 L663 656 C650 656, 639 652, 631 644 C612 648, 583 641, 571 620 C569 616, 570 611, 572 612 Z"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#icing-shadow)"
            />

            {/* Delicate inner cookie-piping contour lines */}
            <path
              d="M586 626 C604 636, 626 637, 645 631 M660 648 C674 646, 689 639, 698 626"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.88"
            />
            {/* Inner pouch curve */}
            <path
              d="M686 635 C696 638, 705 634, 710 626"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            {/* Mother roo face: eye, smile, nose, cheek */}
            <circle cx="727" cy="579" r="2.8" fill="#3B1F0E" />
            <circle cx="728" cy="578" r="1" fill="#FFFFFF" />
            <ellipse cx="745.5" cy="581.5" rx="2.6" ry="2" fill="#3B1F0E" />
            <path
              d="M735 588 C738 590, 742 589, 744 587"
              fill="none"
              stroke="#5A2D12"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="723" cy="585" r="3.4" fill="#E36D5B" opacity="0.5" />

            {/* Festive red-and-white striped Christmas scarf fluttering back */}
            <g filter="url(#icing-shadow)">
              {/* Trailing scarf tails */}
              <path
                d="M695 601 C676 594, 654 592, 637 598 C640 604, 647 608, 656 607 C670 605, 682 606, 695 609 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M652 595 L655 606 M666 594 L668 605 M680 597 L681 607"
                stroke="#FFF8EE"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Scarf neck wrap */}
              <path
                d="M694 596 C704 599, 715 601, 724 598 C726 603, 725 609, 721 611 C710 613, 699 611, 691 606 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M703 600 L701 609 M714 600 L713 610" stroke="#FFF8EE" strokeWidth="2.4" />
            </g>

            {/* Jaunty Mini Santa Hat on Mother Roo */}
            <g filter="url(#icing-shadow)">
              <path
                d="M706 565 C707 550, 722 544, 733 552 C727 557, 725 562, 724 567 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M703 566 C710 562, 721 563, 727 568 C722 572, 709 571, 703 566 Z"
                fill="url(#icing-cream)"
              />
              <circle cx="735" cy="553" r="5" fill="#FFF8EE" stroke="#E5CFAF" strokeWidth="1" />
            </g>
          </g>
        </g>

        {/* ---- BOUNCING GINGERBREAD JOEY ---- */}
        <g className="critter-roo-joey-idle">
          <g
            key={activeBursts.kangaroos ? `roo-joey-${activeBursts.kangaroos}` : 'roo-joey-rest'}
            className={activeBursts.kangaroos ? 'roo-joey-hop-burst' : undefined}
          >
            <g filter="url(#biscuit-grain)">
              <path
                d="M768 646 C776 654, 790 658, 804 654 C814 651, 824 643, 834 635 C839 630, 842 622, 845 615 C847 609, 851 605, 855 606 C859 607, 860 613, 860 617 C866 618, 873 621, 875 626 C876 630, 871 634, 864 634 L856 634 C853 640, 853 646, 857 650 C863 651, 868 654, 867 659 C866 662, 861 663, 856 660 L850 657 C846 666, 838 673, 827 676 L817 686 C813 689, 808 686, 811 681 L819 672 C811 671, 804 669, 799 664 C786 666, 773 660, 767 650 C766 648, 766 645, 768 646 Z"
                fill="url(#gingerbread-light)"
                stroke="#8E4A1F"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
            {/* Piped royal-icing joey outline */}
            <path
              d="M768 646 C776 654, 790 658, 804 654 C814 651, 824 643, 834 635 C839 630, 842 622, 845 615 C847 609, 851 605, 855 606 C859 607, 860 613, 860 617 C866 618, 873 621, 875 626 C876 630, 871 634, 864 634 L856 634 C853 640, 853 646, 857 650 C863 651, 868 654, 867 659 C866 662, 861 663, 856 660 L850 657 C846 666, 838 673, 827 676 L817 686 C813 689, 808 686, 811 681 L819 672 C811 671, 804 669, 799 664 C786 666, 773 660, 767 650 C766 648, 766 645, 768 646 Z"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#icing-shadow)"
            />
            {/* Joey belly swirl + face */}
            <path
              d="M824 662 C832 661, 840 656, 845 648"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx="861" cy="624" r="2.2" fill="#3B1F0E" />
            <circle cx="861.8" cy="623.2" r="0.8" fill="#FFFFFF" />
            <circle cx="873" cy="626" r="1.8" fill="#3B1F0E" />
            <circle cx="857" cy="629" r="2.5" fill="#E36D5B" opacity="0.5" />

            {/* Joey's tiny Santa hat */}
            <g filter="url(#icing-shadow)">
              <path
                d="M843 613 C844 602, 856 597, 865 603 C860 607, 858 611, 857 615 Z"
                fill="url(#candy-red)"
                stroke="#FFF8EE"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M841 614 C847 611, 855 612, 860 615 C855 618, 846 618, 841 614 Z"
                fill="url(#icing-cream)"
              />
              <circle cx="866" cy="604" r="3.8" fill="#FFF8EE" stroke="#E5CFAF" strokeWidth="0.9" />
            </g>
          </g>
        </g>

        {/* Action Pulse Burst: Golden brown-sugar sand-crumb puffs & sparkles */}
        {activeBursts.kangaroos > 0 && (
          <g
            key={`roo-fx-${activeBursts.kangaroos}`}
            className="roo-crumbs-burst"
            pointerEvents="none"
            aria-hidden="true"
          >
            {/* Sand puffs under mother roo */}
            <circle cx="634" cy="686" r="5.5" fill="#F7D99C" opacity="0.9" />
            <circle cx="648" cy="679" r="4" fill="#FFF8EE" opacity="0.92" />
            <circle cx="622" cy="676" r="3.5" fill="#D48C4F" />
            <circle cx="688" cy="684" r="4.5" fill="#F7D99C" opacity="0.85" />
            {/* Sand puffs under joey */}
            <circle cx="802" cy="685" r="4.5" fill="#F7D99C" opacity="0.9" />
            <circle cx="792" cy="678" r="3" fill="#FFF8EE" />
            <circle cx="834" cy="682" r="3.5" fill="#D48C4F" />
            {/* Joyful golden sparkles */}
            <path
              d="M754 574 L756 579 L761 581 L756 583 L754 588 L752 583 L747 581 L752 579 Z"
              fill="#FFD166"
            />
            <path
              d="M876 592 L877.5 596 L881.5 597.5 L877.5 599 L876 603 L874.5 599 L870.5 597.5 L874.5 596 Z"
              fill="#FFF8EE"
            />
          </g>
        )}

        {discoveredIds.has('kangaroos') && <DiscoveredSparkle cx={764} cy={562} />}
      </g>

      {/* =================================================================== */}
      {/* 3. LAUGHING KOOKABURRA (bounds x: 1225..1355, y: 65..175)            */}
      {/* =================================================================== */}
      <g
        id="critter-kookaburra"
        className={`village-spot critter-spot${selectedId === 'kookaburra' ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${VILLAGE_SPOTS.kookaburra.name}${discoveredIds.has('kookaburra') ? ' (discovered)' : ''}`}
        aria-pressed={selectedId === 'kookaburra'}
        data-action-pulse={actionPulses.kookaburra}
        onClick={() => onSelect('kookaburra')}
        onKeyDown={handleKeyDown('kookaburra')}
      >
        {/* Generous stable hit target strictly enclosing idle motion & filters */}
        <rect x="1216" y="58" width="150" height="132" rx="22" fill="transparent" />

        <g className="critter-kooka-idle" transform="translate(0, 3)">
          {/* Subtle perch contact shadow directly onto the gum bough at (1285, 162) */}
          <ellipse cx="1288" cy="161" rx="18" ry="3.4" fill="#3B1F0E" opacity="0.26" />

          {/* Striped tail feathers sloping down-right */}
          <g filter="url(#icing-shadow)">
            <path
              d="M1310 138 L1347 162 C1351 165, 1348 172, 1341 171 L1303 149 Z"
              fill="url(#gingerbread-dark)"
              stroke="#FFF8EE"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Cinnamon-and-icing tail bars */}
            <path
              d="M1318 145 L1313 153 M1327 151 L1322 159 M1336 157 L1331 165"
              stroke="#F2DFC2"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="1344" cy="166" r="2.2" fill="#FFF8EE" />
          </g>

          {/* Sturdy gripping toes on branch near (1285, 160) */}
          <path
            d="M1279 149 L1277 160 M1283 150 L1284 161 M1294 148 L1293 159 M1298 149 L1300 160"
            stroke="#8E4A1F"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Plump cream-meringue breast & gingerbread belly */}
          <g filter="url(#icing-shadow)">
            <path
              d="M1271 104 C1260 117, 1261 138, 1274 148 C1287 156, 1308 151, 1317 137 C1323 127, 1320 113, 1308 105 Z"
              fill="url(#icing-cream)"
              stroke="#FFF8EE"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Soft biscuit breast shading */}
            <path
              d="M1269 124 C1271 138, 1284 147, 1300 145"
              fill="none"
              stroke="#DFC19C"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Folded gingerbread-brown wing with signature Australian sky-blue icing flecks */}
          <g filter="url(#biscuit-grain)">
            <path
              d="M1284 106 C1304 104, 1324 117, 1331 138 C1322 146, 1302 146, 1288 136 C1278 128, 1277 113, 1284 106 Z"
              fill="url(#char-kooka-wing)"
              stroke="#FFF8EE"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </g>
          {/* Scalloped wing feather piping & turquoise kookaburra flecks */}
          <path
            d="M1292 126 C1302 127, 1312 131, 1320 137 M1295 117 C1304 118, 1314 122, 1322 128"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.72"
          />
          <ellipse cx="1294" cy="117" rx="3.4" ry="2.2" fill="#4CD2DC" transform="rotate(-18 1294 117)" />
          <ellipse cx="1303" cy="121" rx="3.2" ry="2" fill="#1BA8B8" transform="rotate(-14 1303 121)" />
          <ellipse cx="1300" cy="129" rx="2.8" ry="1.8" fill="#63E1EB" transform="rotate(-10 1300 129)" />
          <ellipse cx="1312" cy="126" rx="2.8" ry="1.8" fill="#4CD2DC" transform="rotate(-12 1312 126)" />

          {/* Articulated Kookaburra Head & Beak (tilts back and laughs on action pulse!) */}
          <g
            key={activeBursts.kookaburra ? `kooka-head-${activeBursts.kookaburra}` : 'kooka-head-rest'}
            className={activeBursts.kookaburra ? 'kooka-laugh-head' : undefined}
          >
            {/* Lower beak mandible (chatters open during laugh!) */}
            <g className={activeBursts.kookaburra ? 'kooka-beak-jaw' : undefined}>
              <path
                d="M1264 101 L1237 104 C1243 109, 1255 110, 1266 107 Z"
                fill="#E5A95E"
                stroke="#6B3E21"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </g>

            {/* Upper sturdy caramel-almond beak */}
            <path
              d="M1266 93 C1252 93, 1238 97, 1230 102 C1240 103, 1254 103, 1266 101 Z"
              fill="url(#char-kooka-beak)"
              stroke="#FFF8EE"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Plump rounded cream head */}
            <path
              d="M1263 98 C1263 83, 1277 77, 1292 80 C1305 83, 1311 96, 1306 108 C1298 114, 1276 114, 1267 108 Z"
              fill="url(#icing-cream)"
              stroke="#FFF8EE"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Distinct warm gingerbread crown cap */}
            <path
              d="M1269 86 C1277 78, 1293 78, 1302 86 C1294 88, 1278 88, 1269 86 Z"
              fill="url(#gingerbread-base)"
            />

            {/* Iconic dark kookaburra eye stripe */}
            <path
              d="M1265 95 C1276 92, 1291 93, 1305 100 C1302 104, 1289 104, 1275 101 L1264 100 Z"
              fill="#6B3719"
            />

            {/* Bright toasted-berry eye with catchlight */}
            <circle cx="1276" cy="96" r="3.4" fill="#231007" stroke="#FFF8EE" strokeWidth="1" />
            <circle cx="1275" cy="94.8" r="1.2" fill="#FFFFFF" />

            {/* Jaunty mini holly sprig perched on crown */}
            <g transform="translate(1287 79)">
              <path
                d="M0 0 C-7 -6, -12 -3, -10 2 C-6 4, -2 2, 0 0 Z"
                fill="url(#gum-leaf-grad)"
                stroke="#FFF8EE"
                strokeWidth="1.1"
              />
              <path
                d="M0 0 C5 -7, 11 -5, 10 1 C6 4, 2 2, 0 0 Z"
                fill="url(#gum-leaf-grad)"
                stroke="#FFF8EE"
                strokeWidth="1.1"
              />
              <circle cx="0" cy="-1" r="2.6" fill="url(#candy-red)" />
              <circle cx="-3" cy="1.2" r="2.2" fill="url(#candy-red)" />
              <circle cx="3" cy="1" r="2.2" fill="url(#candy-red)" />
              <circle cx="-0.5" cy="-1.8" r="0.8" fill="#FFF8EE" />
            </g>
          </g>
        </g>

        {/* Action Pulse Burst: Musical note sparkles + "Koo-kaa-kaa!" ribbon */}
        {activeBursts.kookaburra > 0 && (
          <g key={`kooka-fx-${activeBursts.kookaburra}`} pointerEvents="none" aria-hidden="true">
            <g className="kooka-notes-burst">
              <text
                x="1238"
                y="95"
                fill="#FFD166"
                stroke="#3B1F0E"
                strokeWidth="0.7"
                fontSize="16"
                fontWeight="700"
              >
                ♪
              </text>
              <text
                x="1252"
                y="86"
                fill="#FFF8EE"
                stroke="#3B1F0E"
                strokeWidth="0.6"
                fontSize="14"
                fontWeight="700"
              >
                ♫
              </text>
              <path
                d="M1234 114 L1235.5 118 L1239.5 119.5 L1235.5 121 L1234 125 L1232.5 121 L1228.5 119.5 L1232.5 118 Z"
                fill="#FFD166"
              />
            </g>

            <g className="critter-bubble-pop" filter="url(#icing-shadow)">
              <rect
                x="1227"
                y="64"
                width="98"
                height="23"
                rx="11.5"
                fill="#FFF8EE"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
              <text
                x="1276"
                y="79.5"
                textAnchor="middle"
                fill="#3B1F0E"
                fontFamily="var(--font-display)"
                fontWeight="700"
                fontSize="11.5"
              >
                Koo-kaa-kaa!
              </text>
            </g>
          </g>
        )}

        {discoveredIds.has('kookaburra') && <DiscoveredSparkle cx={1330} cy={92} />}
      </g>

      {/* =================================================================== */}
      {/* 4. CHRISTMAS WOMBAT (bounds x: 1400..1535, y: 495..595)             */}
      {/* =================================================================== */}
      <g
        id="critter-wombat"
        className={`village-spot critter-spot${selectedId === 'wombat' ? ' is-selected' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${VILLAGE_SPOTS.wombat.name}${discoveredIds.has('wombat') ? ' (discovered)' : ''}`}
        aria-pressed={selectedId === 'wombat'}
        data-action-pulse={actionPulses.wombat}
        onClick={() => onSelect('wombat')}
        onKeyDown={handleKeyDown('wombat')}
      >
        {/* Generous stable hit target strictly enclosing idle motion & filters */}
        <rect x="1390" y="488" width="156" height="122" rx="22" fill="transparent" />

        {/* Grounding shadow & coastal foliage tufts around feet */}
        <ellipse
          cx="1468"
          cy="586"
          rx="52"
          ry="9"
          fill="#4A2510"
          opacity="0.34"
          filter="url(#soft-shadow)"
        />
        {/* Eucalyptus beach foliage leaves framing the wombat */}
        <g opacity="0.95">
          <path
            d="M1414 584 C1405 574, 1406 560, 1418 558 C1426 565, 1425 577, 1414 584 Z"
            fill="url(#gum-leaf-grad)"
            stroke="#FFF8EE"
            strokeWidth="1.6"
          />
          <path
            d="M1522 583 C1532 574, 1531 559, 1519 557 C1511 564, 1512 576, 1522 583 Z"
            fill="url(#gum-leaf-grad)"
            stroke="#FFF8EE"
            strokeWidth="1.6"
          />
          <circle cx="1413" cy="574" r="3" fill="url(#candy-red)" />
          <circle cx="1523" cy="573" r="3" fill="url(#candy-red)" />
        </g>

        <g className="critter-wombat-idle">
          <g
            key={activeBursts.wombat ? `wombat-body-${activeBursts.wombat}` : 'wombat-body-rest'}
            className={activeBursts.wombat ? 'wombat-wiggle-burst' : undefined}
          >
            {/* Rounded ears */}
            <g filter="url(#biscuit-grain)">
              <ellipse cx="1439" cy="517" rx="10" ry="11" fill="url(#gingerbread-dark)" stroke="#FFF8EE" strokeWidth="2.8" />
              <ellipse cx="1439" cy="518" rx="5" ry="6" fill="#E39D68" />
              <ellipse cx="1497" cy="517" rx="10" ry="11" fill="url(#gingerbread-dark)" stroke="#FFF8EE" strokeWidth="2.8" />
              <ellipse cx="1497" cy="518" rx="5" ry="6" fill="#E39D68" />
            </g>

            {/* Plump chubby baked-gingerbread wombat body */}
            <g filter="url(#biscuit-grain)">
              <path
                d="M1422 558 C1420 532, 1437 510, 1468 510 C1499 510, 1516 532, 1514 558 C1513 578, 1498 588, 1468 588 C1438 588, 1423 578, 1422 558 Z"
                fill="url(#char-wombat-body)"
                stroke="#6E3513"
                strokeWidth="2"
              />
            </g>
            {/* Piped royal-icing cookie outline */}
            <path
              d="M1422 558 C1420 532, 1437 510, 1468 510 C1499 510, 1516 532, 1514 558 C1513 578, 1498 588, 1468 588 C1438 588, 1423 578, 1422 558 Z"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="3.8"
              strokeLinejoin="round"
              filter="url(#icing-shadow)"
            />

            {/* Soft golden-biscuit belly patch & subtle icing fur tufts */}
            <ellipse cx="1468" cy="563" rx="28" ry="20" fill="#D48C4F" opacity="0.58" />
            <path
              d="M1434 548 C1436 551, 1439 551, 1441 548 M1495 548 C1497 551, 1500 551, 1502 548"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Stubby wombat feet peeking at base */}
            <ellipse cx="1445" cy="584" rx="11" ry="6" fill="url(#gingerbread-dark)" stroke="#FFF8EE" strokeWidth="2.2" />
            <ellipse cx="1491" cy="584" rx="11" ry="6" fill="url(#gingerbread-dark)" stroke="#FFF8EE" strokeWidth="2.2" />

            {/* Adorable wombat face */}
            {/* Bright dark-berry eyes */}
            <circle cx="1452" cy="534" r="4.2" fill="#231007" />
            <circle cx="1450.8" cy="532.6" r="1.4" fill="#FFFFFF" />
            <circle cx="1484" cy="534" r="4.2" fill="#231007" />
            <circle cx="1482.8" cy="532.6" r="1.4" fill="#FFFFFF" />
            {/* Rosy biscuit cheeks */}
            <ellipse cx="1440" cy="542" rx="5.5" ry="3.4" fill="#E36D5B" opacity="0.52" />
            <ellipse cx="1496" cy="542" rx="5.5" ry="3.4" fill="#E36D5B" opacity="0.52" />
            {/* Big shiny dark-chocolate wombat button nose */}
            <path
              d="M1460 539 C1460 534, 1476 534, 1476 539 C1476 544, 1472 547, 1468 547 C1464 547, 1460 544, 1460 539 Z"
              fill="#3B1F0E"
            />
            <ellipse cx="1465.5" cy="538" rx="2.8" ry="1.3" fill="#FFF8EE" opacity="0.6" />
            {/* Cheeky content grin */}
            <path
              d="M1461 549 C1464 553, 1472 553, 1475 549"
              fill="none"
              stroke="#3B1F0E"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Tiny festive green bow perched by its ear */}
            <g transform="translate(1485 513)" filter="url(#icing-shadow)">
              <path
                d="M0 0 C-7 -7, -15 -4, -12 3 C-9 8, -3 5, 0 2 Z"
                fill="url(#gum-leaf-grad)"
                stroke="#FFF8EE"
                strokeWidth="1.4"
              />
              <path
                d="M0 0 C7 -7, 15 -4, 12 3 C9 8, 3 5, 0 2 Z"
                fill="url(#gum-leaf-grad)"
                stroke="#FFF8EE"
                strokeWidth="1.4"
              />
              <circle cx="0" cy="1" r="3.4" fill="url(#candy-red)" stroke="#FFF8EE" strokeWidth="1" />
            </g>

            {/* Proudly clutched stolen iced gingerbread star cookie */}
            <g
              key={activeBursts.wombat ? `wombat-star-${activeBursts.wombat}` : 'wombat-star-rest'}
              className={activeBursts.wombat ? 'wombat-star-lift' : undefined}
              filter="url(#icing-shadow)"
            >
              <path
                d="M1468 548 L1473.5 559 L1485.5 560.5 L1476.5 568.5 L1478.8 580 L1468 574.2 L1457.2 580 L1459.5 568.5 L1450.5 560.5 L1462.5 559 Z"
                fill="url(#patrol-gold)"
                stroke="#FFF8EE"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Festive sprinkles on the stolen gingerbread star */}
              <circle cx="1468" cy="563" r="2" fill="#D63333" />
              <circle cx="1463" cy="567" r="1.6" fill="#1BA8B8" />
              <circle cx="1473" cy="567" r="1.6" fill="#2F5940" />
            </g>

            {/* Chubby gingerbread paws hugging the star */}
            <ellipse
              cx="1450"
              cy="564"
              rx="8.5"
              ry="6.2"
              fill="url(#gingerbread-base)"
              stroke="#FFF8EE"
              strokeWidth="2.2"
              transform="rotate(-20 1450 564)"
            />
            <ellipse
              cx="1486"
              cy="564"
              rx="8.5"
              ry="6.2"
              fill="url(#gingerbread-base)"
              stroke="#FFF8EE"
              strokeWidth="2.2"
              transform="rotate(20 1486 564)"
            />
          </g>
        </g>

        {/* Action Pulse Burst: Gleaming star sparkles, festive crumbs & "Crunch!" pop */}
        {activeBursts.wombat > 0 && (
          <g key={`wombat-fx-${activeBursts.wombat}`} pointerEvents="none" aria-hidden="true">
            <g className="wombat-crumbs-burst">
              <circle cx="1442" cy="548" r="3" fill="#FFD166" />
              <circle cx="1496" cy="546" r="3.2" fill="#FFF8EE" />
              <circle cx="1456" cy="534" r="2.4" fill="#D48C4F" />
              <circle cx="1483" cy="536" r="2.4" fill="#F5C43B" />
              <path
                d="M1426 518 L1428 523 L1433 525 L1428 527 L1426 532 L1424 527 L1419 525 L1424 523 Z"
                fill="#FFD166"
              />
              <path
                d="M1512 518 L1513.5 522 L1517.5 523.5 L1513.5 525 L1512 529 L1510.5 525 L1506.5 523.5 L1510.5 522 Z"
                fill="#FFF8EE"
              />
            </g>

            <g className="critter-bubble-pop" filter="url(#icing-shadow)">
              <rect
                x="1434"
                y="495"
                width="68"
                height="21"
                rx="10.5"
                fill="#FFF8EE"
                stroke="#8E4A1F"
                strokeWidth="2"
              />
              <text
                x="1468"
                y="509.5"
                textAnchor="middle"
                fill="#3B1F0E"
                fontFamily="var(--font-display)"
                fontWeight="700"
                fontSize="11.5"
              >
                Crunch!
              </text>
            </g>
          </g>
        )}

        {discoveredIds.has('wombat') && <DiscoveredSparkle cx={1514} cy={514} />}
      </g>
    </g>
  );
};
