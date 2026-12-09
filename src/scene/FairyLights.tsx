import React from 'react';
import type { FairyLightsProps } from '../types/village';

/**
 * Layer 4b — Draped festive fairy-light garlands across Biscuit Bay.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const FairyLights: React.FC<FairyLightsProps> = ({
  timeOfDay,
  lightPattern,
}) => (
  <g
    id="layer-fairy-lights"
    data-time-of-day={timeOfDay}
    data-light-pattern={lightPattern}
  >
    <path
      d="M350 280 Q535 350 720 295 Q950 370 1185 335 Q1310 315 1420 260"
      fill="none"
      stroke="#5A2D12"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </g>
);
