import type { PortfolioProject, ProjectCategory } from '../data/portfolioData';

export type AppPage =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'case-study'; slug: string }
  | { page: 'about' }
  | { page: 'experience' }
  | { page: 'playground' }
  | { page: 'contact' };

export function parseRoute(hashOrPath: string): AppPage {
  const cleaned = hashOrPath
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .trim();

  if (!cleaned || cleaned === 'home') {
    return { page: 'home' };
  }

  if (cleaned === 'projects') {
    return { page: 'projects' };
  }

  if (cleaned.startsWith('projects/')) {
    const slug = cleaned.slice('projects/'.length).trim();
    if (slug) {
      return { page: 'case-study', slug };
    }
    return { page: 'projects' };
  }

  if (cleaned === 'about') {
    return { page: 'about' };
  }

  if (cleaned === 'experience') {
    return { page: 'experience' };
  }

  if (cleaned === 'playground') {
    return { page: 'playground' };
  }

  if (cleaned === 'contact') {
    return { page: 'contact' };
  }

  return { page: 'home' };
}

export function serializeRoute(route: AppPage): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'projects':
      return '#/projects';
    case 'case-study':
      return `#/projects/${route.slug}`;
    case 'about':
      return '#/about';
    case 'experience':
      return '#/experience';
    case 'playground':
      return '#/playground';
    case 'contact':
      return '#/contact';
  }
}

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(
  projects: PortfolioProject[],
  slug: string
): PortfolioProject | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  projects: PortfolioProject[],
  slug: string
): { prev: PortfolioProject | null; next: PortfolioProject | null } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length <= 1) {
    return { prev: null, next: null };
  }
  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  return {
    prev: projects[prevIndex],
    next: projects[nextIndex],
  };
}

export interface PixelClockSnapshot {
  hours: string;
  minutes: string;
  seconds: string;
  period: 'AM' | 'PM' | '24H';
  dateLabel: string;
}

export function formatPixelClock(date: Date, use24Hour: boolean): PixelClockSnapshot {
  const rawHours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  let hours: string;
  let period: 'AM' | 'PM' | '24H';

  if (use24Hour) {
    hours = String(rawHours).padStart(2, '0');
    period = '24H';
  } else {
    const h12 = rawHours % 12 || 12;
    hours = String(h12).padStart(2, '0');
    period = rawHours >= 12 ? 'PM' : 'AM';
  }

  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');

  return {
    hours,
    minutes,
    seconds,
    period,
    dateLabel: `${weekday}, ${month} ${day}`,
  };
}

export function pickNextInspirationIndex(
  total: number,
  currentIndex: number,
  randomValue: number = Math.random()
): number {
  if (total <= 1) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(0.999999, randomValue));
  const candidate = Math.floor(clamped * (total - 1));
  return candidate >= currentIndex ? (candidate + 1) % total : candidate;
}

export interface VoxelBlockMaterial {
  name: string;
  topColor: string;
  leftColor: string;
  rightColor: string;
  caption: string;
}

export const VOXEL_MATERIALS: VoxelBlockMaterial[] = [
  {
    name: 'Drafting Stone',
    topColor: '#E5E7EB',
    leftColor: '#CBD5E1',
    rightColor: '#94A3B8',
    caption: 'Clean foundation grid block',
  },
  {
    name: 'Cobalt Tile',
    topColor: '#60A5FA',
    leftColor: '#3B82F6',
    rightColor: '#1D4ED8',
    caption: 'Primary interaction accent',
  },
  {
    name: 'Studio Emerald',
    topColor: '#34D399',
    leftColor: '#10B981',
    rightColor: '#047857',
    caption: 'Healthy system state',
  },
  {
    name: 'Warm Oak',
    topColor: '#FCD34D',
    leftColor: '#D97706',
    rightColor: '#92400E',
    caption: 'Tactile craft block',
  },
  {
    name: 'Obsidian Core',
    topColor: '#475569',
    leftColor: '#334155',
    rightColor: '#1E293B',
    caption: 'High-contrast dark surface',
  },
];

export function getVoxelMaterialByClicks(clicks: number): VoxelBlockMaterial {
  const safeIndex = Math.abs(Math.floor(clicks)) % VOXEL_MATERIALS.length;
  return VOXEL_MATERIALS[safeIndex];
}

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a short note about your role or project (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type MorphPhase = 'original' | 'to-pixelated' | 'pixelated' | 'to-original';

export const MORPH_HOLD_MS = 2000;
export const MORPH_TRANSITION_MS = 720;

export function getNextMorphPhase(phase: MorphPhase): MorphPhase {
  switch (phase) {
    case 'original':
      return 'to-pixelated';
    case 'to-pixelated':
      return 'pixelated';
    case 'pixelated':
      return 'to-original';
    case 'to-original':
      return 'original';
  }
}

/**
 * Returns quantized mosaic grid size across [0..1] transition progress:
 * starts high-detail (64), compresses to chunky voxels (10) at midpoint 0.5,
 * and resolves back up to 64 before swapping to full resolution.
 */
export function getPixelMorphGridSize(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const distanceFromMid = Math.abs(clamped - 0.5) * 2; // 1 -> 0 -> 1
  const steps = [10, 14, 20, 28, 42, 64];
  const idx = Math.min(
    steps.length - 1,
    Math.floor(distanceFromMid * (steps.length - 0.001))
  );
  return steps[idx];
}

/**
 * Returns normalized glitch intensity [0..1] peaking sharply at midpoint 0.5.
 */
export function getGlitchIntensity(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.max(0, 1 - Math.abs(clamped - 0.5) * 2);
}

