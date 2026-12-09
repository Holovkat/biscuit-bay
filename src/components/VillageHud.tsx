import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Layers,
  Lightbulb,
  MoonStar,
  MoveHorizontal,
  Snowflake,
  Sparkles,
  Sun,
  Sunset,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LightPattern, TimeOfDay, VillageHudProps } from '../types/village';
import './hud.css';

const TIME_OPTIONS: Array<{
  value: TimeOfDay;
  label: string;
  Icon: React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }>;
}> = [
  { value: 'arvo', label: 'Arvo', Icon: Sun },
  { value: 'twilight', label: 'Twilight', Icon: Sunset },
  { value: 'night', label: 'Night', Icon: MoonStar },
];

const LIGHT_LABELS: Record<LightPattern, string> = {
  warm: 'Warm',
  chase: 'Chase',
  lolly: 'Lolly',
};

/**
 * Layer 7a — Floating Experience-Mode royal-icing HUD pills along top and bottom edges.
 * Stays <= 15% combined viewport height across desktop (1440x900) and mobile (390x844).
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
  discoveredCount,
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
}) => {
  const [showSwipeHint, setShowSwipeHint] = useState<boolean>(true);
  const totalSpots = totalLandmarks + totalCritters;
  const allDiscovered = discoveredCount >= totalSpots && totalSpots > 0;

  // Auto-hide the subtle mobile pan hint after 4.5s or first pointer interaction
  useEffect(() => {
    if (!showSwipeHint) return;
    const hide = () => setShowSwipeHint(false);
    const timer = window.setTimeout(hide, 4500);
    window.addEventListener('pointerdown', hide, { passive: true, once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', hide);
    };
  }, [showSwipeHint]);

  return (
    <div className="hud-overlay">
      {/* ==================== TOP BAR ==================== */}
      <header className="hud-top-bar">
        {/* Top-left: Biscuit Bay Royal-Icing Emblem Pill */}
        <div className="hud-emblem">
          <span className="hud-emblem-mark" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 8.2L8 2.8L14 8.2"
                stroke="#D63333"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.8 7.8V13.4H12.2V7.8"
                fill="#B86B35"
                stroke="#5A2D12"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <rect x="6.6" y="9.4" width="2.8" height="3.8" rx="0.8" fill="#FFD166" />
            </svg>
          </span>
          <span className="hud-emblem-title">Biscuit Bay</span>
          <span className="hud-emblem-divider" aria-hidden="true" />
          <span className="hud-emblem-sub">Australian Christmas Village</span>
          <span className="hud-emblem-holly" aria-hidden="true">
            <svg width="15" height="12" viewBox="0 0 18 14" fill="none">
              <path d="M9 7C6.5 3.5 2.5 3.5 1.5 6.5C3.5 9.2 6.8 9.2 9 7Z" fill="#4A7C59" />
              <path d="M9 7C11.5 3.5 15.5 3.5 16.5 6.5C14.5 9.2 11.2 9.2 9 7Z" fill="#2F5940" />
              <circle cx="9" cy="6.8" r="2" fill="#D63333" />
              <circle cx="7.4" cy="8.5" r="1.5" fill="#D63333" />
              <circle cx="10.6" cy="8.5" r="1.5" fill="#D63333" />
            </svg>
          </span>
        </div>

        {/* Top-right: Time of Day Segmented Pill + Atmosphere Toggles */}
        <div className="hud-controls">
          <div className="hud-capsule" role="group" aria-label="Time of day">
            {TIME_OPTIONS.map(({ value, label, Icon }) => {
              const active = timeOfDay === value;
              return (
                <button
                  key={value}
                  type="button"
                  className={`hud-seg-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onChangeTimeOfDay(value)}
                >
                  <Icon size={13} className="hud-seg-icon" aria-hidden={true} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="hud-toggles-group" role="group" aria-label="Atmosphere controls">
            <button
              type="button"
              className={`hud-btn hud-btn--snow${snowEnabled ? ' is-active' : ''}`}
              aria-pressed={snowEnabled}
              aria-label={snowEnabled ? 'Turn off icing snow' : 'Turn on icing snow'}
              title={snowEnabled ? 'Icing Snow: On' : 'Icing Snow: Off'}
              onClick={onToggleSnow}
            >
              <Snowflake size={15} aria-hidden="true" />
              <span className="hud-toggle-label">Snow</span>
            </button>

            <button
              type="button"
              className="hud-btn hud-btn--lights"
              aria-label={`Fairy lights: ${LIGHT_LABELS[lightPattern]} mode. Click to cycle.`}
              title={`Fairy Lights: ${LIGHT_LABELS[lightPattern]} (click to cycle)`}
              onClick={onCycleLightPattern}
            >
              <Lightbulb size={15} aria-hidden="true" />
              <span className="hud-toggle-label">
                <span className="hud-lights-prefix">Lights: </span>
                {LIGHT_LABELS[lightPattern]}
              </span>
              <span
                className={`hud-light-dot hud-light-dot--${lightPattern}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              className={`hud-btn hud-btn--sound${soundEnabled ? ' is-active' : ''}`}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute coastal soundscape' : 'Enable coastal soundscape'}
              title={soundEnabled ? 'Sound: On' : 'Sound: Off'}
              onClick={onToggleSound}
            >
              {soundEnabled ? (
                <Volume2 size={15} aria-hidden="true" />
              ) : (
                <VolumeX size={15} aria-hidden="true" />
              )}
              <span className="hud-toggle-label">
                {soundEnabled ? 'Sound On' : 'Sound'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== BOTTOM BAR ==================== */}
      <footer className="hud-bottom-wrap">
        {showSwipeHint && (
          <div className="hud-swipe-hint" aria-hidden="true">
            <MoveHorizontal size={13} />
            <span>Swipe to explore Biscuit Bay</span>
          </div>
        )}

        <nav className="hud-bottom-bar" aria-label="Village exploration actions">
          {/* Passport Progress Pill */}
          <button
            type="button"
            className={`hud-btn hud-btn--passport${allDiscovered ? ' is-complete' : ''}`}
            onClick={onOpenPassport}
            aria-label={`Open Village Passport: ${discoveredLandmarksCount} of ${totalLandmarks} landmarks and ${discoveredCrittersCount} of ${totalCritters} critters discovered`}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span className="hud-label-desktop">
              Passport
              <span className="hud-passport-detail">
                {' '}
                · {discoveredLandmarksCount}/{totalLandmarks} Landmarks ·{' '}
                {discoveredCrittersCount}/{totalCritters} Critters
              </span>
            </span>
            <span className="hud-label-mobile">
              {allDiscovered || fireworksUnlocked || fireworksActive
                ? `${discoveredCount}/${totalSpots}`
                : `${discoveredCount}/${totalSpots} Passport`}
            </span>
            <span className="hud-passport-count hud-label-desktop">
              {discoveredCount}/{totalSpots}
            </span>
          </button>

          {/* Village Tour Pill */}
          <button
            type="button"
            className="hud-btn"
            onClick={onStartTour}
            aria-label="Explore Biscuit Bay landmarks and critters"
          >
            <Compass size={15} aria-hidden="true" />
            <span className="hud-label-desktop">Explore Village</span>
            <span className="hud-label-mobile">Explore</span>
          </button>

          {/* Southern Cross Fireworks Quick Trigger */}
          <button
            type="button"
            className={`hud-btn${
              fireworksActive
                ? ' hud-btn--fireworks-live'
                : fireworksUnlocked
                  ? ' hud-btn--gold'
                  : ' hud-btn--icon-subtle'
            }`}
            onClick={onTriggerFireworks}
            aria-label={
              fireworksUnlocked
                ? 'Launch Southern Cross Christmas Fireworks'
                : 'Preview Southern Cross Christmas Fireworks'
            }
            title={
              fireworksUnlocked
                ? 'Launch Southern Cross Fireworks!'
                : 'Preview Southern Cross Fireworks'
            }
          >
            <Sparkles size={15} aria-hidden="true" />
            {(fireworksUnlocked || fireworksActive) && (
              <span>{fireworksActive ? 'Fireworks!' : 'Fireworks'}</span>
            )}
          </button>

          {/* How It's Built (Factory Workstreams) Pill */}
          <button
            type="button"
            className="hud-btn"
            onClick={onOpenWorkstreams}
            aria-label="Learn how Biscuit Bay was built with Factory Workstreams"
          >
            <Layers size={15} aria-hidden="true" />
            <span className="hud-label-desktop">How It&apos;s Built</span>
            <span className="hud-label-mobile">Built</span>
          </button>
        </nav>
      </footer>
    </div>
  );
};
