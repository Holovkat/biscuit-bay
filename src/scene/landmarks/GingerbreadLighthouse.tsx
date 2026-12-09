import React from 'react';
import type { LandmarkComponentProps } from '../../types/village';

/**
 * Layer 2 — Cape Cinnamon Lighthouse (bounds x: 740..940, y: 12..295).
 * Owned by Headland Landmarks Builder (TASK-4).
 */
export const GingerbreadLighthouse: React.FC<LandmarkComponentProps> = ({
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
      onSelect('lighthouse');
    }
  };

  return (
    <g
      id="landmark-lighthouse"
      className={`village-spot${isSelected ? ' is-selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Cape Cinnamon Lighthouse${isDiscovered ? ' (discovered)' : ''}`}
      aria-pressed={isSelected}
      data-time-of-day={timeOfDay}
      data-light-pattern={lightPattern}
      data-action-pulse={actionPulse}
      onClick={() => onSelect('lighthouse')}
      onKeyDown={handleKeyDown}
    >
      <polygon
        points="805,270 822,95 868,95 885,270"
        fill="url(#candy-stripe-red-white)"
        stroke="#FFF8EE"
        strokeWidth="4"
      />
      <rect
        x="816"
        y="56"
        width="58"
        height="40"
        rx="8"
        fill="url(#window-warm-glow)"
        stroke="#FFF8EE"
        strokeWidth="3.5"
      />
    </g>
  );
};
