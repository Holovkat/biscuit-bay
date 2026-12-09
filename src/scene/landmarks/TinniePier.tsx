import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 3 — Candy-Cane Jetty & Tinnie Boat (bounds x: 895..1545, y: 550..815).
 * Owned by Beachfront Landmarks Builder (TASK-3).
 */
export const TinniePier: React.FC<LandmarkComponentProps> = ({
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
      onSelect('jetty');
    }
  };

  return (
    <g
      id="landmark-jetty"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Candy-Cane Jetty & Tinnie Boat${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('jetty')}
      onKeyDown={handleKeyDown}
    >
      <polygon
        points="920,635 1500,685 1470,745 900,680"
        fill="url(#wood-cinnamon)"
        stroke="#FFF8EE"
        strokeWidth="4"
      />
      <path
        d="M1135 725 Q1235 795 1345 735 L1325 775 Q1235 810 1155 765 Z"
        fill="url(#gingerbread-base)"
        stroke="#FFF8EE"
        strokeWidth="4"
      />
    </g>
  );
};
