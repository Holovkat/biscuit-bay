import React from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { VILLAGE_SPOT_LIST } from '../data/landmarks';
import type { PassportModalProps } from '../types/village';

/**
 * Layer 7c — Village Passport progress & Southern Cross Fireworks unlock modal.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const PassportModal: React.FC<PassportModalProps> = ({
  isOpen,
  discoveredIds,
  fireworksUnlocked,
  fireworksActive,
  onSelectSpot,
  onTriggerFireworks,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--surface-scrim)',
        zIndex: 'var(--z-modal)',
        display: 'grid',
        placeItems: 'center',
        padding: '16px',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Biscuit Bay Village Passport"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(560px, 100%)',
          maxHeight: '85dvh',
          overflowY: 'auto',
          background: 'var(--surface-modal)',
          color: 'var(--ink-primary)',
          border: 'var(--border-icing)',
          borderRadius: 'var(--radius-sheet)',
          boxShadow: 'var(--shadow-sheet)',
          padding: '22px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.4rem' }}>
              Biscuit Bay Passport
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Stamped {discoveredIds.size} of {VILLAGE_SPOT_LIST.length} coastal Christmas spots.
            </p>
          </div>
          <button
            type="button"
            className="icing-pill"
            aria-label="Close Passport"
            onClick={onClose}
            style={{ padding: '6px' }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '10px',
          }}
        >
          {VILLAGE_SPOT_LIST.map((spot) => {
            const stamped = discoveredIds.has(spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectSpot(spot.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-chip)',
                  border: '1px solid var(--border-biscuit)',
                  background: stamped ? 'var(--surface-chip)' : '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{spot.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
                    {spot.kind === 'landmark' ? 'Landmark' : 'Aussie Critter'}
                  </div>
                </div>
                {stamped && <Check size={16} color="#2F5940" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {fireworksUnlocked && (
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className={`icing-pill${fireworksActive ? '' : ' is-active'}`}
              onClick={onTriggerFireworks}
              style={{ padding: '9px 16px', fontWeight: 700 }}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Launch Southern Cross Fireworks</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
