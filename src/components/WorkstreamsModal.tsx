import React from 'react';
import { X } from 'lucide-react';
import { WORKSTREAM_AGENTS } from '../data/landmarks';
import type { WorkstreamsModalProps } from '../types/village';

/**
 * Layer 7d — Built with Factory Workstreams modal explaining parallel agent build.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const WorkstreamsModal: React.FC<WorkstreamsModalProps> = ({
  isOpen,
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
        aria-label="Built with Factory Workstreams"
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
            marginBottom: '12px',
          }}
        >
          <h2 className="font-display" style={{ margin: 0, fontSize: '1.4rem' }}>
            Built with Factory Workstreams
          </h2>
          <button
            type="button"
            className="icing-pill"
            aria-label="Close Workstreams info"
            onClick={onClose}
            style={{ padding: '6px' }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--ink-secondary)' }}>
          Biscuit Bay was crafted for Guildmas Stop O by parallel Workstreams agents working
          simultaneously in disjoint scene layers on top of one shared gingerbread design system.
        </p>

        <div style={{ display: 'grid', gap: '10px' }}>
          {WORKSTREAM_AGENTS.map((agent) => (
            <div
              key={agent.id}
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-chip)',
                background: 'var(--surface-chip)',
                border: '1px solid var(--border-biscuit)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                {agent.role} · <span style={{ color: 'var(--surf-deep)' }}>{agent.taskId}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                {agent.owns}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
