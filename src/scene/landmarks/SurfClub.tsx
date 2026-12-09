import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 3 — Biscuit Bay Surf Life Saving Club (bounds x: 115..545, y: 255..565).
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
  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect('surfclub');
    }
  };

  return (
    <g
      id="landmark-surfclub"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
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
      <rect
        x="160"
        y="340"
        width="340"
        height="195"
        rx="14"
        fill="url(#candy-stripe-patrol)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
      <polygon
        points="135,345 330,260 525,345"
        fill="url(#gingerbread-base)"
        stroke="#FFF8EE"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </g>
  );
};
