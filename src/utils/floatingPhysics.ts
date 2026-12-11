import type { AppPage } from './portfolioLogic';

export type FloatingNavId = 'projects' | 'about' | 'experience' | 'playground' | 'contact';

export interface FloatingNavSpec {
  id: FloatingNavId;
  label: string;
  route: AppPage;
  desktopPosClass: string;
  bubblePosClass: string;
  floatVariant: 'slow' | 'alt';
  defaultTilt: number;
}

export const FLOATING_NAV_SPECS: FloatingNavSpec[] = [
  {
    id: 'projects',
    label: 'Projects',
    route: { page: 'projects' },
    desktopPosClass: 'lg:left-[47%] lg:top-[1%]',
    bubblePosClass: 'top-full mt-2 left-1/2 -translate-x-1/2',
    floatVariant: 'slow',
    defaultTilt: -6,
  },
  {
    id: 'about',
    label: 'About',
    route: { page: 'about' },
    desktopPosClass: 'lg:left-2 lg:top-[16%]',
    bubblePosClass: 'bottom-full mb-2 left-0',
    floatVariant: 'alt',
    defaultTilt: 7,
  },
  {
    id: 'experience',
    label: 'Experience',
    route: { page: 'experience' },
    desktopPosClass: 'lg:left-2 lg:top-[58%]',
    bubblePosClass: 'bottom-full mb-2 left-0',
    floatVariant: 'slow',
    defaultTilt: -8,
  },
  {
    id: 'playground',
    label: 'Playground',
    route: { page: 'playground' },
    desktopPosClass: 'lg:right-2 lg:top-[14%]',
    bubblePosClass: 'bottom-full mb-2 right-0',
    floatVariant: 'alt',
    defaultTilt: 5,
  },
  {
    id: 'contact',
    label: 'Contact',
    route: { page: 'contact' },
    desktopPosClass: 'lg:right-2 lg:top-[64%]',
    bubblePosClass: 'bottom-full mb-2 right-0',
    floatVariant: 'slow',
    defaultTilt: -5,
  },
];

export const GHOST_REACTIONS: readonly string[] = [
  'Ouch! 🤕',
  'That hurt!',
  'Hey! My spot!',
  'I fell! 😭',
  'Put me back!',
  'Well, that was unexpected...',
];

export function pickGhostReaction(randomValue: number = Math.random()): string {
  const clamped = Math.max(0, Math.min(0.999999, randomValue));
  const index = Math.floor(clamped * GHOST_REACTIONS.length);
  return GHOST_REACTIONS[index];
}

export interface GravityBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  settled: boolean;
}

export const HERO_GRAVITY_PX_S2 = 1850;
export const FLOOR_RESTITUTION = 0.36;
export const SNAP_RADIUS_PX = 48;

export function stepGravityBody(
  body: GravityBody,
  dtSeconds: number,
  bounds: { minX: number; maxX: number; floorY: number }
): GravityBody {
  if (body.settled) {
    return body;
  }

  const dt = Math.min(0.05, Math.max(0.001, dtSeconds));
  let { x, y, vx, vy, angle, vAngle } = body;

  vy += HERO_GRAVITY_PX_S2 * dt;
  x += vx * dt;
  y += vy * dt;
  angle += vAngle * dt;

  // Horizontal bounds collision inside hero
  if (x < bounds.minX) {
    x = bounds.minX;
    vx = Math.abs(vx) * 0.5;
  } else if (x > bounds.maxX) {
    x = bounds.maxX;
    vx = -Math.abs(vx) * 0.5;
  }

  let settled = false;
  // Floor collision with bounce
  if (y >= bounds.floorY) {
    y = bounds.floorY;
    if (Math.abs(vy) < 75) {
      vy = 0;
      vx = 0;
      vAngle = 0;
      settled = true;
    } else {
      vy = -Math.abs(vy) * FLOOR_RESTITUTION;
      vx *= 0.65;
      vAngle *= 0.55;
    }
  }

  return { x, y, vx, vy, angle, vAngle, settled };
}

export function isWithinSnapRadius(
  pointA: { x: number; y: number },
  pointB: { x: number; y: number },
  radius: number = SNAP_RADIUS_PX
): boolean {
  const dx = pointA.x - pointB.x;
  const dy = pointA.y - pointB.y;
  return Math.hypot(dx, dy) <= radius;
}

export interface FloatingButtonPersistedState {
  hasFallen: boolean;
  position: 'home' | 'floor';
  floorX?: number;
  tilt?: number;
}

export type FloatingStatesMap = Record<FloatingNavId, FloatingButtonPersistedState>;

export const FLOATING_STORAGE_KEY = 'nouman_hero_floating_buttons_v1';

export function createInitialFloatingStates(): FloatingStatesMap {
  return {
    projects: { hasFallen: false, position: 'home' },
    about: { hasFallen: false, position: 'home' },
    experience: { hasFallen: false, position: 'home' },
    playground: { hasFallen: false, position: 'home' },
    contact: { hasFallen: false, position: 'home' },
  };
}

export function loadFloatingStates(
  storage: Pick<Storage, 'getItem'> | null | undefined
): FloatingStatesMap {
  const initial = createInitialFloatingStates();
  if (!storage) return initial;
  try {
    const raw = storage.getItem(FLOATING_STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<Record<FloatingNavId, Partial<FloatingButtonPersistedState>>>;
    (Object.keys(initial) as FloatingNavId[]).forEach((id) => {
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

export function saveFloatingStates(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  states: FloatingStatesMap
): void {
  if (!storage) return;
  try {
    storage.setItem(FLOATING_STORAGE_KEY, JSON.stringify(states));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function clearFloatingStates(
  storage: Pick<Storage, 'removeItem'> | null | undefined
): FloatingStatesMap {
  if (storage) {
    try {
      storage.removeItem(FLOATING_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return createInitialFloatingStates();
}
