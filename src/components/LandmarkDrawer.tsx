import React from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import type { LandmarkDrawerProps } from '../types/village';

/**
 * Layer 7b — Story, recipe & interaction drawer for selected landmark or critter.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const LandmarkDrawer: React.FC<LandmarkDrawerProps> = ({
  spot,
  isDiscovered,
  actionPulse,
  spotIndex,
  totalSpots,
  onTriggerAction,
  onNavigatePrev,
  onNavigateNext,
  onClose,
}) => {
  if (!spot) return null;

  return (
    <aside
      role="dialog"
      aria-label={spot.name}
      style={{
        position: 'fixed',
        right: '16px',
        bottom: '72px',
        width: 'min(380px, calc(100vw - 32px))',
        maxHeight: 'calc(100dvh - 150px)',
        overflowY: 'auto',
        background: 'var(--surface-drawer)',
        color: 'var(--ink-primary)',
        border: 'var(--border-icing)',
        outline: '1px solid var(--border-biscuit-strong)',
        borderRadius: 'var(--radius-sheet)',
        boxShadow: 'var(--shadow-sheet)',
        padding: '18px 20px',
        zIndex: 'var(--z-drawer)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--surf-deep)' }}>
            {spot.kind === 'landmark' ? 'LANDMARK' : 'AUSSIE CRITTER'} · {spotIndex + 1}/
            {totalSpots} {isDiscovered ? '· STAMPED' : ''}
          </div>
          <h2
            className="font-display"
            style={{ margin: '4px 0 2px', fontSize: '1.25rem', lineHeight: 1.2 }}
          >
            {spot.name}
          </h2>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            {spot.subtitle}
          </p>
        </div>

        <button
          type="button"
          className="icing-pill"
          aria-label="Close drawer"
          onClick={onClose}
          style={{ padding: '6px' }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <p style={{ margin: '12px 0', fontSize: '0.9rem', lineHeight: 1.5 }}>{spot.story}</p>

      <button
        type="button"
        className="icing-pill is-active"
        onClick={() => onTriggerAction(spot.id)}
        style={{ width: '100%', justifyContent: 'center', padding: '10px 14px', fontWeight: 700 }}
      >
        <Sparkles size={15} aria-hidden="true" />
        <span>{spot.actionLabel}</span>
      </button>

      {actionPulse > 0 && (
        <p
          role="status"
          style={{
            margin: '10px 0 0',
            padding: '8px 10px',
            borderRadius: 'var(--radius-chip)',
            background: 'var(--surface-chip)',
            fontSize: '0.82rem',
            fontWeight: 600,
          }}
        >
          {spot.actionFeedback}
        </p>
      )}

      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <button
          type="button"
          className="icing-pill"
          onClick={onNavigatePrev}
          style={{ padding: '6px 12px', fontSize: '0.8rem', fontWeight: 600 }}
        >
          <ChevronLeft size={15} aria-hidden="true" />
          <span>Previous</span>
        </button>
        <span style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
          {spot.builtBy}
        </span>
        <button
          type="button"
          className="icing-pill"
          onClick={onNavigateNext}
          style={{ padding: '6px 12px', fontSize: '0.8rem', fontWeight: 600 }}
        >
          <span>Next</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
