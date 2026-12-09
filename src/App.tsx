import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LandmarkDrawer } from './components/LandmarkDrawer';
import { PassportModal } from './components/PassportModal';
import { VillageHud } from './components/VillageHud';
import { VillageStage } from './components/VillageStage';
import { WorkstreamsModal } from './components/WorkstreamsModal';
import {
  ALL_SPOT_IDS,
  CRITTER_IDS,
  LANDMARK_IDS,
  VILLAGE_SPOTS,
} from './data/landmarks';
import type {
  LightPattern,
  TimeOfDay,
  VillageSpotId,
} from './types/village';
import {
  disposeAudio,
  playFireworksFanfare,
  playSpotCue,
  playToggleChime,
  setSoundEnabled as setAudioEnabled,
} from './utils/audio';

const LIGHT_ORDER: LightPattern[] = ['warm', 'chase', 'lolly'];
const FIREWORKS_DURATION_MS = 12000;

function createInitialPulses(): Record<VillageSpotId, number> {
  return {
    surfclub: 0,
    bakery: 0,
    jetty: 0,
    lighthouse: 0,
    barbie: 0,
    treehouse: 0,
    santa: 0,
    kangaroos: 0,
    kookaburra: 0,
    wombat: 0,
  };
}

export const App: React.FC = () => {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('twilight');
  const [snowEnabled, setSnowEnabled] = useState<boolean>(false);
  const [lightPattern, setLightPattern] = useState<LightPattern>('warm');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [selectedSpotId, setSelectedSpotId] = useState<VillageSpotId | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<Set<VillageSpotId>>(
    () => new Set<VillageSpotId>(),
  );
  const [actionPulses, setActionPulses] =
    useState<Record<VillageSpotId, number>>(createInitialPulses);
  const [fireworksActive, setFireworksActive] = useState<boolean>(false);
  const [fireworksPulse, setFireworksPulse] = useState<number>(0);
  const [passportOpen, setPassportOpen] = useState<boolean>(false);
  const [workstreamsOpen, setWorkstreamsOpen] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const fireworksTimerRef = useRef<number | null>(null);
  const autoCelebratedRef = useRef<boolean>(false);

  // Respect prefers-reduced-motion live updates
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (fireworksTimerRef.current !== null) {
        window.clearTimeout(fireworksTimerRef.current);
      }
      disposeAudio();
    };
  }, []);

  const triggerFireworks = useCallback(() => {
    setFireworksActive(true);
    setFireworksPulse((p) => p + 1);
    try {
      playFireworksFanfare();
    } catch {
      // Audio playback must never break the experience
    }

    if (fireworksTimerRef.current !== null) {
      window.clearTimeout(fireworksTimerRef.current);
    }
    fireworksTimerRef.current = window.setTimeout(() => {
      setFireworksActive(false);
      fireworksTimerRef.current = null;
    }, FIREWORKS_DURATION_MS);
  }, []);

  const fireworksUnlocked = discoveredIds.size >= ALL_SPOT_IDS.length;

  const handleSelectSpot = useCallback(
    (id: VillageSpotId) => {
      setPassportOpen(false);
      setWorkstreamsOpen(false);
      setSelectedSpotId(id);

      setActionPulses((prev) => ({
        ...prev,
        [id]: prev[id] + 1,
      }));

      try {
        playSpotCue(id);
      } catch {
        // Keep interaction resilient if browser restricts AudioContext
      }

      setDiscoveredIds((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);

        if (next.size >= ALL_SPOT_IDS.length && !autoCelebratedRef.current) {
          autoCelebratedRef.current = true;
          // Trigger celebratory Southern Cross fireworks right after state update
          window.setTimeout(() => {
            triggerFireworks();
          }, 0);
        }
        return next;
      });
    },
    [triggerFireworks],
  );

  const handleTriggerAction = useCallback((id: VillageSpotId) => {
    setActionPulses((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
    try {
      playSpotCue(id);
    } catch {
      // Ignore audio errors
    }
  }, []);

  const handleNavigateTour = useCallback(
    (delta: 1 | -1) => {
      const currentIdx = selectedSpotId ? ALL_SPOT_IDS.indexOf(selectedSpotId) : -1;
      const nextIdx =
        currentIdx === -1
          ? delta === 1
            ? 0
            : ALL_SPOT_IDS.length - 1
          : (currentIdx + delta + ALL_SPOT_IDS.length) % ALL_SPOT_IDS.length;
      handleSelectSpot(ALL_SPOT_IDS[nextIdx]);
    },
    [selectedSpotId, handleSelectSpot],
  );

  const handleStartTour = useCallback(() => {
    const firstUndiscovered = ALL_SPOT_IDS.find((id) => !discoveredIds.has(id));
    handleSelectSpot(firstUndiscovered ?? ALL_SPOT_IDS[0]);
  }, [discoveredIds, handleSelectSpot]);

  const handleChangeTimeOfDay = useCallback((next: TimeOfDay) => {
    setTimeOfDay(next);
    try {
      playToggleChime();
    } catch {
      // Ignore audio errors
    }
  }, []);

  const handleToggleSnow = useCallback(() => {
    setSnowEnabled((prev) => !prev);
    try {
      playToggleChime();
    } catch {
      // Ignore audio errors
    }
  }, []);

  const handleCycleLightPattern = useCallback(() => {
    setLightPattern((prev) => {
      const idx = LIGHT_ORDER.indexOf(prev);
      return LIGHT_ORDER[(idx + 1) % LIGHT_ORDER.length];
    });
    try {
      playToggleChime();
    } catch {
      // Ignore audio errors
    }
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        setAudioEnabled(next);
        if (next) {
          playToggleChime();
        }
      } catch {
        // Sound toggle must never throw even when AudioContext is unavailable
      }
      return next;
    });
  }, []);

  // Global keyboard shortcuts: Escape closes overlays; ArrowLeft/ArrowRight navigates tour
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
        return;
      }

      if (event.key === 'Escape') {
        if (workstreamsOpen) {
          event.preventDefault();
          setWorkstreamsOpen(false);
          return;
        }
        if (passportOpen) {
          event.preventDefault();
          setPassportOpen(false);
          return;
        }
        if (selectedSpotId !== null) {
          event.preventDefault();
          setSelectedSpotId(null);
        }
        return;
      }

      if (!passportOpen && !workstreamsOpen) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          handleNavigateTour(1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          handleNavigateTour(-1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [passportOpen, workstreamsOpen, selectedSpotId, handleNavigateTour]);

  const discoveredLandmarksCount = useMemo(
    () => LANDMARK_IDS.filter((id) => discoveredIds.has(id)).length,
    [discoveredIds],
  );

  const discoveredCrittersCount = useMemo(
    () => CRITTER_IDS.filter((id) => discoveredIds.has(id)).length,
    [discoveredIds],
  );

  const selectedSpot = selectedSpotId ? VILLAGE_SPOTS[selectedSpotId] : null;
  const selectedSpotIndex = selectedSpotId ? ALL_SPOT_IDS.indexOf(selectedSpotId) : -1;

  return (
    <main className="village-app" aria-label="Biscuit Bay Australian Christmas Gingerbread Village">
      <VillageStage
        timeOfDay={timeOfDay}
        lightPattern={lightPattern}
        snowEnabled={snowEnabled}
        fireworksActive={fireworksActive}
        fireworksPulse={fireworksPulse}
        reducedMotion={reducedMotion}
        selectedSpotId={selectedSpotId}
        discoveredIds={discoveredIds}
        actionPulses={actionPulses}
        onSelectSpot={handleSelectSpot}
      />

      <VillageHud
        timeOfDay={timeOfDay}
        onChangeTimeOfDay={handleChangeTimeOfDay}
        snowEnabled={snowEnabled}
        onToggleSnow={handleToggleSnow}
        lightPattern={lightPattern}
        onCycleLightPattern={handleCycleLightPattern}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        discoveredCount={discoveredIds.size}
        discoveredLandmarksCount={discoveredLandmarksCount}
        discoveredCrittersCount={discoveredCrittersCount}
        totalLandmarks={LANDMARK_IDS.length}
        totalCritters={CRITTER_IDS.length}
        fireworksUnlocked={fireworksUnlocked}
        fireworksActive={fireworksActive}
        onTriggerFireworks={triggerFireworks}
        onOpenPassport={() => {
          setWorkstreamsOpen(false);
          setPassportOpen(true);
        }}
        onOpenWorkstreams={() => {
          setPassportOpen(false);
          setWorkstreamsOpen(true);
        }}
        onStartTour={handleStartTour}
      />

      <LandmarkDrawer
        spot={selectedSpot}
        isDiscovered={selectedSpotId ? discoveredIds.has(selectedSpotId) : false}
        actionPulse={selectedSpotId ? actionPulses[selectedSpotId] : 0}
        spotIndex={selectedSpotIndex}
        totalSpots={ALL_SPOT_IDS.length}
        onTriggerAction={handleTriggerAction}
        onNavigatePrev={() => handleNavigateTour(-1)}
        onNavigateNext={() => handleNavigateTour(1)}
        onClose={() => setSelectedSpotId(null)}
      />

      <PassportModal
        isOpen={passportOpen}
        discoveredIds={discoveredIds}
        fireworksUnlocked={fireworksUnlocked}
        fireworksActive={fireworksActive}
        onSelectSpot={handleSelectSpot}
        onTriggerFireworks={triggerFireworks}
        onClose={() => setPassportOpen(false)}
      />

      <WorkstreamsModal
        isOpen={workstreamsOpen}
        onClose={() => setWorkstreamsOpen(false)}
      />
    </main>
  );
};

export default App;
