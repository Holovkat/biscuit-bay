import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 2 — Eucalyptus Koala Treehouse (bounds x: 1180..1600, y: 0..590).
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const KoalaTreehouse: React.FC<LandmarkComponentProps> = ({
  timeOfDay,
  lightPattern,
  isSelected,
  isDiscovered,
  actionPulse,
  onSelect,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect('treehouse');
    }
  };

  return (
    <g
      id="landmark-treehouse"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Eucalyptus Koala Treehouse${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('treehouse')}
      onKeyDown={handleKeyDown}
    >
      <rect
        x="1415"
        y="290"
        width="88"
        height="280"
        rx="24"
        fill="url(#wood-cinnamon)"
      />
      <rect
        x="1335"
        y="205"
        width="210"
        height="130"
        rx="12"
        fill="url(#gingerbread-base)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
      <polygon
        points="1315,210 1440,128 1565,210"
        fill="url(#gingerbread-dark)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
    </g>
  );
};
