import React from 'react';
import type { AussieCharactersProps, CritterId } from '../types/village';

/**
 * Layer 5 — Surfing Santa, Beach Kangaroos, Kookaburra & Christmas Wombat.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const AussieCharacters: React.FC<AussieCharactersProps> = ({
  timeOfDay,
  selectedId,
  discoveredIds,
  actionPulses,
  onSelect,
}) => {
  const spots: Array<{
    id: CritterId;
    label: string;
    cx: number;
    cy: number;
    r: number;
  }> = [
    { id: 'santa', label: 'Surfing Gingerbread Santa', cx: 265, cy: 715, r: 44 },
    { id: 'kangaroos', label: 'Six White Boomers — Beach Kangaroos', cx: 725, cy: 625, r: 42 },
    { id: 'kookaburra', label: 'Cheeky Gum-Tree Kookaburra', cx: 1290, cy: 120, r: 32 },
    { id: 'wombat', label: 'Christmas Wombat', cx: 1465, cy: 545, r: 34 },
  ];

  return (
    <g id="layer-aussie-characters" data-time-of-day={timeOfDay}>
      {spots.map((item) => {
        const isSelected = selectedId === item.id;
        const isDiscovered = discoveredIds.has(item.id);
        return (
          <g
            key={item.id}
            id={`critter-${item.id}`}
            className={`village-spot${isSelected ? ' is-selected' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${item.label}${isDiscovered ? ' (discovered)' : ''}`}
            aria-pressed={isSelected}
            data-action-pulse={actionPulses[item.id]}
            onClick={() => onSelect(item.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(item.id);
              }
            }}
          >
            <circle
              cx={item.cx}
              cy={item.cy}
              r={item.r}
              fill="url(#gingerbread-light)"
              stroke="#FFF8EE"
              strokeWidth="4"
            />
          </g>
        );
      })}
    </g>
  );
};
