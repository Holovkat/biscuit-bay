import React from 'react';
import {
  BookOpen,
  Compass,
  Info,
  Lightbulb,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LightPattern, TimeOfDay, VillageHudProps } from '../types/village';

const TIME_OPTIONS: Array<{ value: TimeOfDay; label: string }> = [
  { value: 'arvo', label: 'Arvo' },
  { value: 'twilight', label: 'Twilight' },
  { value: 'night', label: 'Night' },
];

const LIGHT_LABELS: Record<LightPattern, string> = {
  warm: 'Warm',
  chase: 'Chase',
  lolly: 'Lolly',
};

/**
 * Layer 7a — Floating royal-icing HUD pills along top and bottom edges.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
export const VillageHud: React.FC<VillageHudProps> = ({
  timeOfDay,
  onChangeTimeOfDay,
  snowEnabled,
  onToggleSnow,
  lightPattern,
  onCycleLightPattern,
  soundEnabled,
  onToggleSound,
  discoveredLandmarksCount,
  discoveredCrittersCount,
  totalLandmarks,
  totalCritters,
  fireworksUnlocked,
  fireworksActive,
  onTriggerFireworks,
  onOpenPassport,
  onOpenWorkstreams,
  onStartTour,
}) => (
  <div
    style={{
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 'var(--z-hud)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '12px 16px',
    }}
  >
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
      }}
    >
      <div
        className="icing-pill"
        style={{ pointerEvents: 'auto', padding: '7px 14px' }}
      >
        <span
          className="font-display"
          style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em' }}
        >
          Biscuit Bay
        </span>
        <span style={{ opacity: 0.45 }} aria-hidden="true">
          |
        </span>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
          Aussie Christmas Village
        </span>
      </div>

      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <div
          className="icing-pill"
          role="group"
          aria-label="Time of day"
          style={{ padding: '4px', gap: '4px' }}
        >
          {TIME_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`icing-pill${timeOfDay === opt.value ? ' is-active' : ''}`}
              aria-pressed={timeOfDay === opt.value}
              onClick={() => onChangeTimeOfDay(opt.value)}
              style={{
                padding: '5px 10px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: 'none',
                outline: 'none',
                boxShadow: 'none',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icing-pill"
          onClick={onStartTour}
          style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <Compass size={15} aria-hidden="true" />
          <span>Explore</span>
        </button>

        <button
          type="button"
          className="icing-pill"
          onClick={onOpenWorkstreams}
          style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <Info size={15} aria-hidden="true" />
          <span>Workstreams</span>
        </button>
      </div>
    </header>

    <footer
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          className={`icing-pill${snowEnabled ? ' is-active' : ''}`}
          aria-pressed={snowEnabled}
          onClick={onToggleSnow}
          style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <Snowflake size={15} aria-hidden="true" />
          <span>Icing Snow</span>
        </button>

        <button
          type="button"
          className="icing-pill"
          onClick={onCycleLightPattern}
          style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <Lightbulb size={15} aria-hidden="true" />
          <span>Lights: {LIGHT_LABELS[lightPattern]}</span>
        </button>

        <button
          type="button"
          className={`icing-pill${soundEnabled ? ' is-active' : ''}`}
          aria-pressed={soundEnabled}
          onClick={onToggleSound}
          style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          {soundEnabled ? (
            <Volume2 size={15} aria-hidden="true" />
          ) : (
            <VolumeX size={15} aria-hidden="true" />
          )}
          <span>Sound: {soundEnabled ? 'On' : 'Off'}</span>
        </button>
      </div>

      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {fireworksUnlocked && (
          <button
            type="button"
            className={`icing-pill${fireworksActive ? ' is-active' : ''}`}
            onClick={onTriggerFireworks}
            style={{ padding: '7px 12px', fontSize: '0.82rem', fontWeight: 700 }}
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>Fireworks!</span>
          </button>
        )}

        <button
          type="button"
          className="icing-pill"
          onClick={onOpenPassport}
          style={{ padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>
            Passport: {discoveredLandmarksCount}/{totalLandmarks} Landmarks ·{' '}
            {discoveredCrittersCount}/{totalCritters} Critters
          </span>
        </button>
      </div>
    </footer>
  </div>
);
