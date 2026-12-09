import React from 'react';
import type { PavlovaWavesProps } from '../types/village';

/**
 * Layer 4a — Curling pavlova meringue surf wave & foreground shoreline foam.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const PavlovaWaves: React.FC<PavlovaWavesProps> = ({ timeOfDay }) => (
  <g id="layer-pavlova-waves" data-time-of-day={timeOfDay}>
    <path
      d="M0 860 Q95 575 265 565 Q365 560 410 665 Q295 660 225 740 Q150 820 0 880 Z"
      fill="url(#meringue-swirl)"
      stroke="#FFF8EE"
      strokeWidth="4"
    />
  </g>
);
