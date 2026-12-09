import React, { useEffect, useRef } from 'react';
import { VILLAGE_SPOTS } from '../data/landmarks';
import { AussieCharacters } from '../scene/AussieCharacters';
import { CoastBackdrop } from '../scene/CoastBackdrop';
import { FairyLights } from '../scene/FairyLights';
import { IcingSnowCanvas } from '../scene/IcingSnowCanvas';
import { PavlovaWaves } from '../scene/PavlovaWaves';
import { SceneDefs } from '../scene/SceneDefs';
import { SkyAndStars } from '../scene/SkyAndStars';
import { BarbiePavilion } from '../scene/landmarks/BarbiePavilion';
import { GingerbreadLighthouse } from '../scene/landmarks/GingerbreadLighthouse';
import { KoalaTreehouse } from '../scene/landmarks/KoalaTreehouse';
import { PavlovaBakery } from '../scene/landmarks/PavlovaBakery';
import { SurfClub } from '../scene/landmarks/SurfClub';
import { TinniePier } from '../scene/landmarks/TinniePier';
import type {
  LightPattern,
  TimeOfDay,
  VillageSpotId,
} from '../types/village';

export interface VillageStageProps {
  timeOfDay: TimeOfDay;
  lightPattern: LightPattern;
  snowEnabled: boolean;
  fireworksActive: boolean;
  fireworksPulse?: number;
  reducedMotion: boolean;
  selectedSpotId: VillageSpotId | null;
  discoveredIds: Set<VillageSpotId>;
  actionPulses: Record<VillageSpotId, number>;
  onSelectSpot: (id: VillageSpotId) => void;
}

/**
 * Full-viewport interactive 1600x900 SVG stage for Biscuit Bay + Canvas atmospheric overlay.
 *
 * Slot composition follows the shared coordinate contract:
 *   Layer 0: SkyAndStars (TASK-2)
 *   Layer 1: CoastBackdrop (TASK-2)
 *   Layer 2: Headland Landmarks — Lighthouse, Koala Treehouse, Barbie Pavilion (TASK-4)
 *   Layer 3: Beachfront Landmarks — Surf Club, Pavlova Bakery, Tinnie Pier (TASK-3)
 *   Layer 4: PavlovaWaves & FairyLights (TASK-2)
 *   Layer 5: AussieCharacters (TASK-5)
 *   Layer 6: IcingSnowCanvas overlay (TASK-2)
 */
export const VillageStage: React.FC<VillageStageProps> = ({
  timeOfDay,
  lightPattern,
  snowEnabled,
  fireworksActive,
  fireworksPulse = 0,
  reducedMotion,
  selectedSpotId,
  discoveredIds,
  actionPulses,
  onSelectSpot,
}) => {
  const panViewportRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  // On narrow/mobile screens, center the horizontal pan viewport on the heart of Biscuit Bay
  useEffect(() => {
    const el = panViewportRef.current;
    if (!el) return;

    const centerOnBay = () => {
      if (el.scrollWidth > el.clientWidth + 4) {
        const target = Math.round((el.scrollWidth - el.clientWidth) * 0.46);
        el.scrollLeft = target;
      }
    };

    centerOnBay();
    window.addEventListener('resize', centerOnBay);
    return () => window.removeEventListener('resize', centerOnBay);
  }, []);

  // Smoothly pan selected landmark or critter into horizontal view on mobile viewports
  useEffect(() => {
    if (!selectedSpotId) return;
    const el = panViewportRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;

    const spot = VILLAGE_SPOTS[selectedSpotId];
    if (!spot) return;

    const ratioX = spot.focusPoint.x / 1600;
    const targetLeft = Math.max(
      0,
      Math.min(
        el.scrollWidth - el.clientWidth,
        Math.round(ratioX * el.scrollWidth - el.clientWidth * 0.5),
      ),
    );

    el.scrollTo({
      left: targetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [selectedSpotId, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = panViewportRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    // Allow native touch scrolling on touch screens; enable drag-pan for mouse/pen
    if (e.pointerType === 'touch') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const el = panViewportRef.current;
    if (!drag.active || !el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
      el.scrollLeft = drag.startScrollLeft - dx;
    }
  };

  const handlePointerUpOrLeave = () => {
    dragStateRef.current.active = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      dragStateRef.current.moved = false;
    }
  };

  return (
    <div
      className={`village-stage-shell village-stage-shell--${timeOfDay}`}
      data-time-of-day={timeOfDay}
    >
      <div
        ref={panViewportRef}
        className="village-pan-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrLeave}
        onPointerCancel={handlePointerUpOrLeave}
        onPointerLeave={handlePointerUpOrLeave}
        onClickCapture={handleClickCapture}
      >
        <div className="village-svg-wrap">
          <svg
            className="village-svg"
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Biscuit Bay Australian Christmas Gingerbread Village interactive diorama"
          >
            <SceneDefs />

            {/* Layer 0: Sky, sunset glow, clouds & Southern Cross stars */}
            <SkyAndStars timeOfDay={timeOfDay} />

            {/* Layer 1: Caramel rocky headland, brown-sugar beach & turquoise bay */}
            <CoastBackdrop timeOfDay={timeOfDay} />

            {/* Layer 2: Headland Landmarks */}
            <g id="layer-headland-landmarks">
              <GingerbreadLighthouse
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'lighthouse'}
                isDiscovered={discoveredIds.has('lighthouse')}
                actionPulse={actionPulses.lighthouse}
                onSelect={onSelectSpot}
              />
              <KoalaTreehouse
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'treehouse'}
                isDiscovered={discoveredIds.has('treehouse')}
                actionPulse={actionPulses.treehouse}
                onSelect={onSelectSpot}
              />
              <BarbiePavilion
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'barbie'}
                isDiscovered={discoveredIds.has('barbie')}
                actionPulse={actionPulses.barbie}
                onSelect={onSelectSpot}
              />
            </g>

            {/* Layer 3: Beachfront Landmarks */}
            <g id="layer-beachfront-landmarks">
              <SurfClub
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'surfclub'}
                isDiscovered={discoveredIds.has('surfclub')}
                actionPulse={actionPulses.surfclub}
                onSelect={onSelectSpot}
              />
              <PavlovaBakery
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'bakery'}
                isDiscovered={discoveredIds.has('bakery')}
                actionPulse={actionPulses.bakery}
                onSelect={onSelectSpot}
              />
              <TinniePier
                timeOfDay={timeOfDay}
                lightPattern={lightPattern}
                isSelected={selectedSpotId === 'jetty'}
                isDiscovered={discoveredIds.has('jetty')}
                actionPulse={actionPulses.jetty}
                onSelect={onSelectSpot}
              />
            </g>

            {/* Layer 4: Curling pavlova waves & draped fairy light garlands */}
            <PavlovaWaves timeOfDay={timeOfDay} />
            <FairyLights timeOfDay={timeOfDay} lightPattern={lightPattern} />

            {/* Layer 5: Interactive Aussie Christmas Critters */}
            <AussieCharacters
              timeOfDay={timeOfDay}
              selectedId={selectedSpotId}
              discoveredIds={discoveredIds}
              actionPulses={actionPulses}
              onSelect={onSelectSpot}
            />
          </svg>
        </div>
      </div>

      {/* Layer 6: Atmospheric Icing-Sugar Snow & Southern Cross Fireworks Canvas */}
      <IcingSnowCanvas
        timeOfDay={timeOfDay}
        snowEnabled={snowEnabled}
        fireworksActive={fireworksActive}
        fireworksPulse={fireworksPulse}
        reducedMotion={reducedMotion}
      />
    </div>
  );
};
