import React from 'react';
import type { CoastBackdropProps } from '../types/village';

/**
 * Layer 1 — Rocky caramel headland, brown-sugar beach, and foreground Pacific bay.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const CoastBackdrop: React.FC<CoastBackdropProps> = ({ timeOfDay }) => (
  <g id="layer-coast" data-time-of-day={timeOfDay}>
    {/* Headland placeholder (x: 520..1260, y: 220..520) */}
    <path
      d="M520 520 Q720 220 920 260 Q1120 290 1260 520 Z"
      fill="url(#gingerbread-dark)"
      opacity="0.72"
    />
    {/* Brown-sugar beach placeholder (x: 0..1080, y: 500..760) */}
    <path
      d="M0 540 Q520 500 1080 570 L1080 760 L0 760 Z"
      fill="url(#sand-brown-sugar)"
    />
    {/* Foreground bay placeholder (y: 630..1120) */}
    <rect x="0" y="650" width="1600" height="470" fill="url(#ocean-turquoise)" />
  </g>
);
