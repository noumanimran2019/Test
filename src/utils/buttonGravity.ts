import type { AppPage } from './portfolioLogic';

export type GravityButtonId =
  | 'nav-home'
  | 'nav-projects'
  | 'nav-about'
  | 'nav-experience'
  | 'nav-playground'
  | 'nav-contact'
  | 'hero-projects'
  | 'hero-about'
  | 'hero-contact';

export interface GravityButtonMeta {
  id: GravityButtonId;
  label: string;
  route: AppPage;
  surface: 'navbar' | 'hero';
  bubblePlacement: 'above' | 'below';
  defaultTilt: number;
}

export const GRAVITY_BUTTON_IDS: readonly GravityButtonId[] = [
  'nav-home',
  'nav-projects',
  'nav-about',
  'nav-experience',
  'nav-playground',
  'nav-contact',
  'hero-projects',
  'hero-about',
  'hero-contact',
];

export const GRAVITY_BUTTON_META: Record<GravityButtonId, GravityButtonMeta> = {
  'nav-home': {
    id: 'nav-home',
    label: 'Home',
    route: { page: 'home' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: -6,
  },
  'nav-projects': {
    id: 'nav-projects',
    label: 'Projects',
    route: { page: 'projects' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: 5,
  },
  'nav-about': {
    id: 'nav-about',
    label: 'About',
    route: { page: 'about' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: -7,
  },
  'nav-experience': {
    id: 'nav-experience',
    label: 'Experience',
    route: { page: 'experience' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: 6,
  },
  'nav-playground': {
    id: 'nav-playground',
    label: 'Playground',
    route: { page: 'playground' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: -5,
  },
  'nav-contact': {
    id: 'nav-contact',
    label: 'Contact Me',
    route: { page: 'contact' },
    surface: 'navbar',
    bubblePlacement: 'below',
    defaultTilt: 7,
  },
  'hero-projects': {
    id: 'hero-projects',
    label: 'Explore Projects',
    route: { page: 'projects' },
    surface: 'hero',
    bubblePlacement: 'above',
    defaultTilt: -5,
  },
  'hero-about': {
    id: 'hero-about',
    label: 'About Me',
    route: { page: 'about' },
    surface: 'hero',
    bubblePlacement: 'above',
    defaultTilt: 6,
  },
  'hero-contact': {
    id: 'hero-contact',
    label: 'Contact Me',
    route: { page: 'contact' },
    surface: 'hero',
    bubblePlacement: 'above',
    defaultTilt: -6,
  },
};

export interface ButtonGravityPersistedState {
  hasFallen: boolean;
  position: 'home' | 'floor';
  floorX?: number;
  tilt?: number;
}

export type ButtonGravityStatesMap = Record<GravityButtonId, ButtonGravityPersistedState>;

export const GRAVITY_BUTTONS_STORAGE_KEY = 'nouman_gravity_buttons_v1';

export function createInitialButtonGravityStates(): ButtonGravityPersistedState extends never
  ? never
  : ButtonGravityStatesMap {
  return {
    'nav-home': { hasFallen: false, position: 'home' },
    'nav-projects': { hasFallen: false, position: 'home' },
    'nav-about': { hasFallen: false, position: 'home' },
    'nav-experience': { hasFallen: false, position: 'home' },
    'nav-playground': { hasFallen: false, position: 'home' },
    'nav-contact': { hasFallen: false, position: 'home' },
    'hero-projects': { hasFallen: false, position: 'home' },
    'hero-about': { hasFallen: false, position: 'home' },
    'hero-contact': { hasFallen: false, position: 'home' },
  };
}

export function loadButtonGravityStates(
  storage: Pick<Storage, 'getItem'> | null | undefined
): ButtonGravityStatesMap {
  const initial = createInitialButtonGravityStates();
  if (!storage) return initial;
  try {
    const raw = storage.getItem(GRAVITY_BUTTONS_STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<
      Record<GravityButtonId, Partial<ButtonGravityPersistedState>>
    >;
    GRAVITY_BUTTON_IDS.forEach((id) => {
      const entry = parsed?.[id];
      if (entry && typeof entry.hasFallen === 'boolean') {
        initial[id] = {
          hasFallen: entry.hasFallen,
          position: entry.position === 'floor' ? 'floor' : 'home',
          floorX: typeof entry.floorX === 'number' ? entry.floorX : undefined,
          tilt: typeof entry.tilt === 'number' ? entry.tilt : undefined,
        };
      }
    });
    return initial;
  } catch {
    return initial;
  }
}

export function saveButtonGravityStates(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  states: ButtonGravityStatesMap
): void {
  if (!storage) return;
  try {
    storage.setItem(GRAVITY_BUTTONS_STORAGE_KEY, JSON.stringify(states));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function clearButtonGravityStates(
  storage: Pick<Storage, 'removeItem'> | null | undefined
): ButtonGravityStatesMap {
  if (storage) {
    try {
      storage.removeItem(GRAVITY_BUTTONS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return createInitialButtonGravityStates();
}

export const VIEWPORT_FLOOR_MARGIN_PX = 34;

export function getSafeAreaBottomPx(): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 0;
  }
  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue('--safe-area-bottom');
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function computeFloorTargetY(params: {
  viewportBottomInStage: number;
  buttonHeight: number;
  bottomMargin?: number;
  safeAreaBottom?: number;
  minFloorY?: number;
}): number {
  const margin = params.bottomMargin ?? VIEWPORT_FLOOR_MARGIN_PX;
  const safeBottom = Math.max(0, params.safeAreaBottom ?? 0);
  const minFloor = params.minFloorY ?? 80;
  return Math.max(
    minFloor,
    params.viewportBottomInStage - params.buttonHeight - margin - safeBottom
  );
}

export interface LandingRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function rectsOverlapWithGap(
  a: LandingRect,
  b: LandingRect,
  gap: number = 12
): boolean {
  return (
    a.x < b.x + b.width + gap &&
    a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap &&
    a.y + a.height + gap > b.y
  );
}

export function resolveNonOverlappingLandingSlot(params: {
  preferredX: number;
  width: number;
  height: number;
  viewportWidth: number;
  baseFloorY: number;
  occupiedRects: LandingRect[];
  edgeMargin?: number;
  gap?: number;
  minRowY?: number;
}): { x: number; y: number } {
  const edgeMargin = params.edgeMargin ?? 12;
  const gap = params.gap ?? 12;
  const minRowY = params.minRowY ?? 84;
  const maxX = Math.max(edgeMargin, params.viewportWidth - params.width - edgeMargin);
  const clampedPreferred = Math.max(edgeMargin, Math.min(maxX, params.preferredX));

  let rowY = params.baseFloorY;
  const maxRows = 6;

  for (let row = 0; row < maxRows; row++) {
    const candidatesSet = new Set<number>([clampedPreferred, edgeMargin, maxX]);

    for (const occ of params.occupiedRects) {
      if (Math.abs(occ.y - rowY) < Math.max(occ.height, params.height) + gap) {
        const leftSpot = occ.x - params.width - gap;
        const rightSpot = occ.x + occ.width + gap;
        if (leftSpot >= edgeMargin && leftSpot <= maxX) {
          candidatesSet.add(leftSpot);
        }
        if (rightSpot >= edgeMargin && rightSpot <= maxX) {
          candidatesSet.add(rightSpot);
        }
      }
    }

    const step = 16;
    for (let cx = edgeMargin; cx <= maxX; cx += step) {
      candidatesSet.add(cx);
    }

    const sortedCandidates = Array.from(candidatesSet).sort(
      (a, b) => Math.abs(a - clampedPreferred) - Math.abs(b - clampedPreferred)
    );

    for (const candidateX of sortedCandidates) {
      const candidateRect: LandingRect = {
        x: candidateX,
        y: rowY,
        width: params.width,
        height: params.height,
      };
      const collides = params.occupiedRects.some((occ) =>
        rectsOverlapWithGap(candidateRect, occ, gap)
      );
      if (!collides) {
        return { x: candidateX, y: rowY };
      }
    }

    rowY = Math.max(minRowY, rowY - params.height - gap);
    if (rowY <= minRowY) {
      break;
    }
  }

  return { x: clampedPreferred, y: Math.max(minRowY, rowY) };
}

export function computeButtonSnapRadius(buttonWidth: number): number {
  return Math.max(48, Math.min(92, Math.round(buttonWidth * 0.5)));
}
