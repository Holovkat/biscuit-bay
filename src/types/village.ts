export type TimeOfDay = 'arvo' | 'twilight' | 'night';

export type LightPattern = 'warm' | 'chase' | 'lolly';

export type LandmarkId =
  | 'surfclub'
  | 'bakery'
  | 'jetty'
  | 'lighthouse'
  | 'barbie'
  | 'treehouse';

export type CritterId = 'santa' | 'kangaroos' | 'kookaburra' | 'wombat';

export type VillageSpotId = LandmarkId | CritterId;

export type VillageSpotKind = 'landmark' | 'critter';

export interface VillageSpotMeta {
  id: VillageSpotId;
  kind: VillageSpotKind;
  name: string;
  subtitle: string;
  actionLabel: string;
  actionFeedback: string;
  ingredients: string[];
  story: string;
  aussieFact: string;
  builtBy: string;
  focusPoint: { x: number; y: number };
}

export interface LandmarkComponentProps {
  timeOfDay: TimeOfDay;
  lightPattern: LightPattern;
  isSelected: boolean;
  isDiscovered: boolean;
  actionPulse: number;
  onSelect: (id: LandmarkId) => void;
}

export interface AussieCharactersProps {
  timeOfDay: TimeOfDay;
  selectedId: VillageSpotId | null;
  discoveredIds: Set<VillageSpotId>;
  actionPulses: Record<VillageSpotId, number>;
  onSelect: (id: CritterId) => void;
}

/* Shared Layer & UI Component Prop Contracts for Parallel Agents */
export interface SkyAndStarsProps {
  timeOfDay: TimeOfDay;
}

export interface CoastBackdropProps {
  timeOfDay: TimeOfDay;
}

export interface PavlovaWavesProps {
  timeOfDay: TimeOfDay;
}

export interface FairyLightsProps {
  timeOfDay: TimeOfDay;
  lightPattern: LightPattern;
}

export interface IcingSnowCanvasProps {
  timeOfDay: TimeOfDay;
  snowEnabled: boolean;
  fireworksActive: boolean;
  fireworksPulse?: number;
  reducedMotion: boolean;
}

export interface VillageHudProps {
  timeOfDay: TimeOfDay;
  onChangeTimeOfDay: (next: TimeOfDay) => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  lightPattern: LightPattern;
  onCycleLightPattern: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  discoveredCount: number;
  discoveredLandmarksCount: number;
  discoveredCrittersCount: number;
  totalLandmarks: number;
  totalCritters: number;
  fireworksUnlocked: boolean;
  fireworksActive: boolean;
  onTriggerFireworks: () => void;
  onOpenPassport: () => void;
  onOpenWorkstreams: () => void;
  onStartTour: () => void;
}

export interface LandmarkDrawerProps {
  spot: VillageSpotMeta | null;
  isDiscovered: boolean;
  actionPulse: number;
  spotIndex: number;
  totalSpots: number;
  onTriggerAction: (id: VillageSpotId) => void;
  onNavigatePrev: () => void;
  onNavigateNext: () => void;
  onClose: () => void;
}

export interface PassportModalProps {
  isOpen: boolean;
  discoveredIds: Set<VillageSpotId>;
  fireworksUnlocked: boolean;
  fireworksActive: boolean;
  onSelectSpot: (id: VillageSpotId) => void;
  onTriggerFireworks: () => void;
  onClose: () => void;
}

export interface WorkstreamsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface WorkstreamAgentCredit {
  id: string;
  role: string;
  taskId: string;
  layer: string;
  owns: string;
}
