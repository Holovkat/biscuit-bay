import React, { useMemo } from 'react';
import type { FairyLightsProps, LightPattern } from '../types/village';
import './atmosphere.css';

interface Point {
  x: number;
  y: number;
}

interface CatenarySpan {
  id: string;
  p0: Point;
  cp: Point;
  p2: Point;
  bulbCount: number;
  scale?: number;
}

interface BulbPlacement {
  id: string;
  index: number;
  x: number;
  y: number;
  scale: number;
  strandIndex: number;
}

/**
 * Four festive catenary strands draped gracefully across Biscuit Bay,
 * tuned to dock cleanly onto landmark eaves & jetty rails without obscuring
 * the Surf Club lifebuoy, Bakery pavlova berries, or snoozing Koala:
 *  1. Surf Club right roof slope -> Bakery left meringue eave
 *  2. Bakery right eave -> Headland fence post -> BBQ Pavilion left roof
 *  3. BBQ Pavilion right roof -> Eucalyptus Treehouse left balcony rail
 *  4. Delicate foreground jetty railing strand looping along jetty posts
 */
const CATENARY_SPANS: CatenarySpan[] = [
  // String 1: Surf Club roof slope -> Bakery meringue eaves
  {
    id: 'strand-surf-bakery',
    p0: { x: 406, y: 300 },
    cp: { x: 492, y: 356 },
    p2: { x: 572, y: 332 },
    bulbCount: 10,
    scale: 0.96,
  },
  // String 2a: Bakery right eave -> Headland fence post
  {
    id: 'strand-bakery-fence',
    p0: { x: 874, y: 338 },
    cp: { x: 952, y: 378 },
    p2: { x: 1030, y: 314 },
    bulbCount: 8,
    scale: 0.92,
  },
  // String 2b: Headland fence post -> BBQ Pavilion left roof
  {
    id: 'strand-fence-barbie',
    p0: { x: 1030, y: 314 },
    cp: { x: 1058, y: 360 },
    p2: { x: 1094, y: 364 },
    bulbCount: 4,
    scale: 0.88,
  },
  // String 3: BBQ Pavilion right roof -> Eucalyptus Treehouse left balcony corner (clears Koala face!)
  {
    id: 'strand-barbie-treehouse',
    p0: { x: 1312, y: 352 },
    cp: { x: 1344, y: 348 },
    p2: { x: 1362, y: 304 },
    bulbCount: 6,
    scale: 0.86,
  },
  // String 4a: Foreground Jetty left -> center post
  {
    id: 'strand-jetty-left',
    p0: { x: 938, y: 626 },
    cp: { x: 1050, y: 670 },
    p2: { x: 1164, y: 636 },
    bulbCount: 9,
    scale: 0.72,
  },
  // String 4b: Foreground Jetty center -> right post
  {
    id: 'strand-jetty-right',
    p0: { x: 1164, y: 636 },
    cp: { x: 1272, y: 682 },
    p2: { x: 1382, y: 656 },
    bulbCount: 9,
    scale: 0.72,
  },
];

const WARM_PALETTE = ['#FFE699', '#FFD166', '#FFC454', '#FFF2BA'];
const CHASE_PALETTE = ['#FFF4C4', '#FFD86B', '#FFBE4F', '#FFE999'];
const LOLLY_PALETTE = [
  '#F03E3E', // Holly Crimson
  '#FFD43B', // Surf Patrol Gold
  '#4AE3B5', // Spearmint
  '#24C8DC', // Pacific Turquoise
  '#F06595', // Raspberry Lolly
];

function evalQuadBezier(p0: Point, cp: Point, p2: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * cp.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * cp.y + t * t * p2.y,
  };
}

function getBulbColor(pattern: LightPattern, index: number): string {
  if (pattern === 'lolly') {
    return LOLLY_PALETTE[index % LOLLY_PALETTE.length];
  }
  if (pattern === 'chase') {
    return CHASE_PALETTE[index % CHASE_PALETTE.length];
  }
  return WARM_PALETTE[index % WARM_PALETTE.length];
}

function getBulbAnimationClass(pattern: LightPattern): string {
  if (pattern === 'chase') return 'fl-bulb-chase';
  if (pattern === 'lolly') return 'fl-bulb-lolly';
  return 'fl-bulb-warm';
}

function getBulbDelay(pattern: LightPattern, index: number): string {
  if (pattern === 'chase') {
    return `${-((index % 14) * 0.13).toFixed(2)}s`;
  }
  if (pattern === 'lolly') {
    return `${-(((index * 7) % 11) * 0.21).toFixed(2)}s`;
  }
  return `${-(((index * 5) % 9) * 0.38).toFixed(2)}s`;
}

/**
 * Layer 4b — Draped festive catenary fairy-light garlands across Biscuit Bay.
 * Supports Warm Glow, Festive Chase, and Lolly Rainbow patterns, scaling from
 * delicate daylight glass bulbs in Arvo to radiantly glowing garlands in Twilight and Night.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const FairyLights: React.FC<FairyLightsProps> = ({
  timeOfDay,
  lightPattern,
}) => {
  const isArvo = timeOfDay === 'arvo';
  const isTwilight = timeOfDay === 'twilight';
  const isNight = timeOfDay === 'night';

  const bulbs = useMemo<BulbPlacement[]>(() => {
    const items: BulbPlacement[] = [];
    let globalIndex = 0;

    CATENARY_SPANS.forEach((span, strandIndex) => {
      for (let i = 1; i <= span.bulbCount; i += 1) {
        const t = i / (span.bulbCount + 1);
        const pt = evalQuadBezier(span.p0, span.cp, span.p2, t);
        items.push({
          id: `${span.id}-b${i}`,
          index: globalIndex,
          x: Math.round(pt.x * 10) / 10,
          y: Math.round(pt.y * 10) / 10,
          scale: span.scale ?? 1,
          strandIndex,
        });
        globalIndex += 1;
      }
    });

    return items;
  }, []);

  const haloOpacity = isNight ? 0.56 : isTwilight ? 0.38 : 0.12;
  const haloRadius = isNight ? 10.5 : isTwilight ? 8.2 : 4.8;
  const cordColor = isNight ? '#35190B' : '#562B13';
  const animClass = getBulbAnimationClass(lightPattern);

  return (
    <g
      id="layer-fairy-lights"
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      pointerEvents="none"
    >
      <defs>
        {/* Soft feathered fairy-bulb aura filter (avoids hard flat circles) */}
        <filter id="fl-soft-aura" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation={isNight ? '4.8' : '3.4'} />
        </filter>
      </defs>

      {/* Draped dark-cinnamon fairy-light cords */}
      <g id="fairy-light-cords" fill="none" strokeLinecap="round">
        {CATENARY_SPANS.map((span, spanIdx) => {
          const d = `M ${span.p0.x} ${span.p0.y} Q ${span.cp.x} ${span.cp.y} ${span.p2.x} ${span.p2.y}`;
          return (
            <g key={span.id}>
              <path
                d={d}
                stroke="#2C1307"
                strokeWidth={spanIdx >= 4 ? 2.2 : 2.6}
                opacity={isNight ? 0.45 : 0.26}
                transform="translate(0, 1.2)"
              />
              <path
                d={d}
                stroke={cordColor}
                strokeWidth={spanIdx >= 4 ? 1.6 : 2.0}
              />
            </g>
          );
        })}
      </g>

      {/* Soft feathered glow halos (subtle in arvo, warm in twilight, radiant in night) */}
      <g
        id="fairy-light-halos"
        className="atmo-fade"
        filter={isArvo ? undefined : 'url(#fl-soft-aura)'}
        opacity={isArvo ? 0.32 : 1}
      >
        {bulbs.map((bulb) => {
          const color = getBulbColor(lightPattern, bulb.index);
          const delay = getBulbDelay(lightPattern, bulb.index);
          return (
            <circle
              key={`halo-${bulb.id}`}
              className={animClass}
              cx={bulb.x}
              cy={bulb.y + 5.2 * bulb.scale}
              r={haloRadius * bulb.scale}
              fill={color}
              opacity={haloOpacity}
              style={{ '--fl-delay': delay } as React.CSSProperties}
            />
          );
        })}
      </g>

      {/* Delicate physical fairy-light sockets & incandescent glass bulbs */}
      <g id="fairy-light-bulbs" filter={isNight ? 'url(#warm-glow)' : undefined}>
        {bulbs.map((bulb) => {
          const color = getBulbColor(lightPattern, bulb.index);
          const delay = getBulbDelay(lightPattern, bulb.index);
          const s = bulb.scale;
          return (
            <g key={bulb.id} transform={`translate(${bulb.x}, ${bulb.y})`}>
              {/* Tiny socket seated directly on the catenary wire */}
              <rect
                x={-1.6 * s}
                y={-0.4 * s}
                width={3.2 * s}
                height={2.8 * s}
                rx={0.9 * s}
                fill="#44210D"
              />
              {/* Animated luminous glass bulb */}
              <g
                className={animClass}
                style={{ '--fl-delay': delay } as React.CSSProperties}
              >
                <ellipse
                  cx={0}
                  cy={5.1 * s}
                  rx={3.0 * s}
                  ry={3.7 * s}
                  fill={color}
                  stroke={
                    isArvo
                      ? 'rgba(90, 45, 18, 0.35)'
                      : 'rgba(255, 250, 232, 0.72)'
                  }
                  strokeWidth={0.75 * s}
                />
                {/* Glowing warm filament heart */}
                <ellipse
                  cx={0}
                  cy={5.0 * s}
                  rx={1.5 * s}
                  ry={1.8 * s}
                  fill="#FFFDF2"
                  opacity={isArvo ? 0.52 : isTwilight ? 0.88 : 0.98}
                />
                {/* Glossy specular glint */}
                <circle
                  cx={-1.0 * s}
                  cy={3.8 * s}
                  r={0.85 * s}
                  fill="#FFFFFF"
                  opacity="0.92"
                />
              </g>
            </g>
          );
        })}
      </g>
    </g>
  );
};
