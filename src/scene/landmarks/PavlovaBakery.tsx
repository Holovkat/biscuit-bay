import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 3 — Pavlova & Lamington Bakery (bounds x: 525..915, y: 265..580).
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
  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect('bakery');
    }
  };

  return (
    <g
      id="landmark-bakery"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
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
      <rect
        x="560"
        y="360"
        width="320"
        height="195"
        rx="14"
        fill="url(#gingerbread-base)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
      <path
        d="M540 365 Q720 250 900 365 Z"
        fill="url(#meringue-swirl)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
    </g>
  );
};
