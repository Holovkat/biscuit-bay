import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 2 — Christmas Barbie & Esky Pavilion (bounds x: 960..1410, y: 315..565).
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const BarbiePavilion: React.FC<LandmarkComponentProps> = ({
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
      onSelect('barbie');
    }
  };

  return (
    <g
      id="landmark-barbie"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Christmas Barbie & Esky Pavilion${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('barbie')}
      onKeyDown={handleKeyDown}
    >
      <polygon
        points="980,415 1185,335 1390,415"
        fill="url(#candy-red)"
        stroke="#FFF8EE"
        strokeWidth="5"
      />
      <rect
        x="1030"
        y="415"
        width="310"
        height="135"
        fill="none"
        stroke="url(#wood-cinnamon)"
        strokeWidth="10"
      />
    </g>
  );
};
