import React from 'react';
import type { SkyAndStarsProps } from '../types/village';

/**
 * Layer 0 — Sky vault, coastal sunset/sun, clouds, and Southern Cross stars.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const SkyAndStars: React.FC<SkyAndStarsProps> = ({ timeOfDay }) => {
  const skyFill =
    timeOfDay === 'arvo'
      ? '#62C8E4'
      : timeOfDay === 'twilight'
        ? '#584074'
        : '#131A3A';

  return (
    <g id="layer-sky" data-time-of-day={timeOfDay}>
      <rect x="0" y="-200" width="1600" height="720" fill={skyFill} />
    </g>
  );
};
