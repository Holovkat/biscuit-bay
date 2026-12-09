import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { WORKSTREAM_AGENTS } from '../data/landmarks';
import type { WorkstreamsModalProps } from '../types/village';
import './hud.css';

/**
 * Layer 7d — Built with Factory Workstreams modal celebrating the Guildmas Stop O
 * parallel multi-agent workflow that created Biscuit Bay.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const WorkstreamsModal: React.FC<WorkstreamsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="village-modal-scrim"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="village-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="workstreams-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="village-modal-header">
          <div>
            <h2 id="workstreams-modal-title" className="village-modal-title">
              How Biscuit Bay Was Built
            </h2>
            <p className="village-modal-sub">
              Six coordinated Factory Workstreams tasks built this Australian coastal gingerbread
              diorama in parallel across disjoint SVG and UI layers.
            </p>
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close How It's Built dialog"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="village-modal-body">
          {/* Plan -> Parallel Build -> Independent AAT Workflow */}
          <div className="workstreams-steps" aria-label="Build workflow stages">
            <div className="workstreams-step">
              <div className="workstreams-step-title">Shared Design &amp; Defs</div>
              <p className="workstreams-step-desc">
                One 1600×900 coordinate contract, baked-biscuit SVG filters, and royal-icing tokens
                aligned to our north-star concept art.
              </p>
            </div>

            <div className="workstreams-step">
              <div className="workstreams-step-title">Parallel Layer Agents</div>
              <p className="workstreams-step-desc">
                Specialist agents simultaneously crafted the sky/coast, beachfront landmarks,
                headland landmarks, critters, Web Audio, and HUD.
              </p>
            </div>

            <div className="workstreams-step">
              <div className="workstreams-step-title">Independent AAT &amp; Score</div>
              <p className="workstreams-step-desc">
                Real desktop and mobile browser journeys plus a Yiddiy design-score review verify
                every animation, keyboard path, and contrast ratio.
              </p>
            </div>
          </div>

          {/* Agent Roster Grid */}
          <section aria-labelledby="workstreams-roster-heading">
            <div className="passport-section-head">
              <h3 id="workstreams-roster-heading" className="passport-section-title">
                Workstream Specialist Roster
              </h3>
              <span className="passport-section-meta">
                {WORKSTREAM_AGENTS.length} specialist tracks
              </span>
            </div>
            <div className="workstreams-agents-grid">
              {WORKSTREAM_AGENTS.map((agent) => (
                <article key={agent.id} className="workstreams-agent-card">
                  <div className="workstreams-agent-top">
                    <span className="workstreams-agent-role">{agent.role}</span>
                    <span className="workstreams-task-pill">{agent.taskId}</span>
                  </div>
                  <div className="workstreams-agent-layer">{agent.layer}</div>
                  <div className="workstreams-agent-owns">{agent.owns}</div>
                </article>
              ))}
            </div>
          </section>

          {/* One-line Guildmas Summary */}
          <div className="workstreams-summary-bar">
            <Sparkles
              size={14}
              color="#FFD166"
              style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
              aria-hidden="true"
            />
            <strong>Guildmas Stop O:</strong> One shared coastal SVG world, parallel specialist
            agents, and pure synthesized Web Audio — baked fresh for an Aussie summer Christmas.
          </div>
        </div>
      </div>
    </div>
  );
};
