import type { VillageSpotId } from '../types/village';

/**
 * Pure Web Audio API coastal soundscape & festive chime cues (muted by default).
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */
let enabled = false;

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(next: boolean): boolean {
  enabled = next;
  return enabled;
}

export function playSpotCue(_spotId: VillageSpotId): void {
  if (!enabled) return;
}

export function playToggleChime(): void {
  if (!enabled) return;
}

export function playFireworksFanfare(): void {
  if (!enabled) return;
}

export function disposeAudio(): void {
  enabled = false;
}
