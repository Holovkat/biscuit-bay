import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { LandmarkDrawerProps } from '../types/village';
import './hud.css';

/**
 * Layer 7b — Story, recipe, Aussie Christmas note & interactive trigger drawer.
 * Right floating card on desktop (max-width 380px); clean scrollable bottom sheet on mobile.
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

  const isLandmark = spot.kind === 'landmark';
  const showFeedback = actionPulse > 0;
  const dockSide = spot.focusPoint.x >= 1050 ? 'left' : 'right';

  return (
    <aside
      className={`landmark-drawer landmark-drawer--${dockSide}`}
      role="dialog"
      aria-label={spot.name}
      data-spot-id={spot.id}
      data-dock-side={dockSide}
    >
      <div className="landmark-drawer-handle" aria-hidden="true" />

      <div className="landmark-drawer-header">
        <div className="landmark-drawer-toprow">
          <div className="landmark-drawer-badges">
            <span
              className={`drawer-badge ${
                isLandmark ? 'drawer-badge--landmark' : 'drawer-badge--critter'
              }`}
            >
              {isLandmark ? 'Gingerbread Landmark' : 'Aussie Critter'}
            </span>
            {isDiscovered && (
              <span className="drawer-badge drawer-badge--discovered">
                <CheckCircle2 size={12} aria-hidden="true" />
                <span>Discovered</span>
              </span>
            )}
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close details"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <h2 className="landmark-drawer-title">{spot.name}</h2>
        <p className="landmark-drawer-subtitle">{spot.subtitle}</p>
      </div>

      <div className="landmark-drawer-body">
        <p className="landmark-drawer-story">{spot.story}</p>

        {/* Primary Interactive Trigger */}
        <button
          type="button"
          className="drawer-action-btn"
          onClick={() => onTriggerAction(spot.id)}
        >
          <Sparkles size={16} aria-hidden="true" />
          <span>{spot.actionLabel}</span>
        </button>

        {/* Celebratory Inline Action Feedback */}
        {showFeedback && (
          <div
            key={`${spot.id}-pulse-${actionPulse}`}
            className="drawer-feedback-banner anim-confetti-pop"
            role="status"
            aria-live="polite"
          >
            <Sparkles
              size={15}
              color="#D63333"
              style={{ flexShrink: 0, marginTop: '2px' }}
              aria-hidden="true"
            />
            <span>{spot.actionFeedback}</span>
          </div>
        )}

        {/* Baked Ingredients Chips */}
        <div>
          <h3 className="drawer-section-label">Baked Ingredients</h3>
          <ul className="drawer-ingredients-list">
            {spot.ingredients.map((item) => (
              <li key={item} className="drawer-ingredient-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Aussie Christmas Note & Workstreams Credit */}
        <div className="drawer-fact-box">
          <h3
            className="drawer-section-label"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
          >
            <Sun size={12} color="#B86B35" aria-hidden="true" />
            <span>Aussie Christmas Note</span>
          </h3>
          <p className="drawer-fact-text">{spot.aussieFact}</p>
          <p className="drawer-credit">Crafted by: {spot.builtBy}</p>
        </div>
      </div>

      <div className="landmark-drawer-footer">
        <button
          type="button"
          className="drawer-nav-btn"
          onClick={onNavigatePrev}
          aria-label="Previous Biscuit Bay spot"
        >
          <ChevronLeft size={15} aria-hidden="true" />
          <span>Previous</span>
        </button>

        <span className="drawer-tour-counter" aria-label={`Spot ${spotIndex + 1} of ${totalSpots}`}>
          {spotIndex + 1} / {totalSpots}
        </span>

        <button
          type="button"
          className="drawer-nav-btn"
          onClick={onNavigateNext}
          aria-label="Next Biscuit Bay spot"
        >
          <span>Next</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
