import React from 'react';
import { Check, Compass, Sparkles, X } from 'lucide-react';
import {
  CRITTER_IDS,
  LANDMARK_IDS,
  VILLAGE_SPOTS,
} from '../data/landmarks';
import type { PassportModalProps, VillageSpotId } from '../types/village';
import './hud.css';

/**
 * Layer 7c — Biscuit Bay Village Passport modal with progress bar,
 * Landmarks & Critters stamp grids, and Southern Cross Fireworks launch.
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

  const totalSpots = LANDMARK_IDS.length + CRITTER_IDS.length;
  const discoveredCount = discoveredIds.size;
  const landmarksFound = LANDMARK_IDS.filter((id) => discoveredIds.has(id)).length;
  const crittersFound = CRITTER_IDS.filter((id) => discoveredIds.has(id)).length;
  const remaining = Math.max(0, totalSpots - discoveredCount);
  const progressPct = Math.round((discoveredCount / totalSpots) * 100);

  const handleLaunchFireworks = () => {
    onTriggerFireworks();
    onClose();
  };

  const renderSpotCard = (id: VillageSpotId) => {
    const spot = VILLAGE_SPOTS[id];
    const stamped = discoveredIds.has(id);
    return (
      <button
        key={id}
        type="button"
        className={`passport-spot-card${stamped ? ' is-stamped' : ''}`}
        onClick={() => onSelectSpot(id)}
        aria-label={`Jump to ${spot.name}${stamped ? ' (discovered)' : ' (undiscovered)'}`}
      >
        <div>
          <div className="passport-spot-name">{spot.name}</div>
          <div className="passport-spot-sub">{spot.subtitle}</div>
        </div>
        <span
          className={`passport-stamp-seal ${
            stamped ? 'passport-stamp-seal--done' : 'passport-stamp-seal--open'
          }`}
          aria-hidden="true"
        >
          {stamped ? <Check size={14} /> : <Compass size={13} />}
        </span>
      </button>
    );
  };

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
        aria-labelledby="passport-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="village-modal-header">
          <div>
            <h2 id="passport-modal-title" className="village-modal-title">
              Biscuit Bay Village Passport
            </h2>
            <p className="village-modal-sub">
              Click any landmark or Aussie critter below to jump straight there and collect its
              royal-icing stamp.
            </p>
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close Passport"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="village-modal-body">
          {/* Progress Meter */}
          <div className="passport-progress-box">
            <div className="passport-progress-row">
              <span>
                {discoveredCount} of {totalSpots} discovered
              </span>
              <span>{progressPct}%</span>
            </div>
            <div
              className="passport-progress-track"
              role="progressbar"
              aria-valuenow={discoveredCount}
              aria-valuemin={0}
              aria-valuemax={totalSpots}
              aria-label="Village Passport discovery progress"
            >
              <div
                className="passport-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Southern Cross Fireworks Celebration / Unlock Banner */}
          <div
            className={`passport-fireworks-banner${
              fireworksUnlocked ? ' is-unlocked' : ''
            }`}
          >
            <div style={{ flex: '1 1 260px' }}>
              <h3 className="passport-fireworks-title">
                {fireworksUnlocked
                  ? 'Passport Complete — Southern Cross Finale Unlocked!'
                  : `${remaining} more ${remaining === 1 ? 'spot' : 'spots'} to unlock the Grand Finale`}
              </h3>
              <p className="passport-fireworks-sub">
                {fireworksUnlocked
                  ? 'You discovered every gingerbread landmark and coastal critter in Biscuit Bay. Light up the summer night sky!'
                  : 'Collect all 10 royal-icing stamps to trigger the Southern Cross celebration automatically, or preview the sky show now.'}
              </p>
            </div>

            <button
              type="button"
              className={`hud-btn${fireworksUnlocked ? ' hud-btn--gold' : ''}`}
              onClick={handleLaunchFireworks}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {fireworksUnlocked
                  ? fireworksActive
                    ? 'Replay Christmas Fireworks'
                    : 'Launch Christmas Fireworks'
                  : 'Preview Fireworks'}
              </span>
            </button>
          </div>

          {/* 6 Gingerbread Landmarks Grid */}
          <section aria-labelledby="passport-landmarks-heading">
            <div className="passport-section-head">
              <h3 id="passport-landmarks-heading" className="passport-section-title">
                Gingerbread Landmarks
              </h3>
              <span className="passport-section-meta">
                {landmarksFound} / {LANDMARK_IDS.length} stamped
              </span>
            </div>
            <div className="passport-grid">
              {LANDMARK_IDS.map(renderSpotCard)}
            </div>
          </section>

          {/* 4 Aussie Critters Grid */}
          <section aria-labelledby="passport-critters-heading">
            <div className="passport-section-head">
              <h3 id="passport-critters-heading" className="passport-section-title">
                Aussie Christmas Critters
              </h3>
              <span className="passport-section-meta">
                {crittersFound} / {CRITTER_IDS.length} stamped
              </span>
            </div>
            <div className="passport-grid">
              {CRITTER_IDS.map(renderSpotCard)}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
