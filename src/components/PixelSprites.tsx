import React from 'react';
import type { VoxelBlockMaterial } from '../utils/portfolioLogic';

interface SpriteProps {
  className?: string;
}

export const PixelCursorSprite: React.FC<SpriteProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 1h2v2h2v2h2v2h2v2h2v2h-4v3H6v-3H4v-2H2V1z"
      fill="#141816"
      className="dark:fill-[#F1F4F2]"
    />
    <path
      d="M3 3h1v2h2v2h2v2h2v1H7v3H6v-3H4V8H3V3z"
      fill="#FFFFFF"
      className="dark:fill-[#161B1F]"
    />
  </svg>
);

export const PixelStarSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 12 12"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="5" y="1" width="2" height="10" fill="#F59E0B" />
    <rect x="1" y="5" width="10" height="2" fill="#F59E0B" />
    <rect x="4" y="4" width="4" height="4" fill="#FDE68A" />
    <rect x="5" y="5" width="2" height="2" fill="#FFFFFF" />
  </svg>
);

export const PixelCoffeeSprite: React.FC<SpriteProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Rising pixel steam */}
    <rect x="5" y="1" width="1" height="2" fill="#9CA6A0" />
    <rect x="8" y="2" width="1" height="2" fill="#9CA6A0" />
    {/* Cup rim & body */}
    <rect x="3" y="5" width="8" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="2" y="6" width="10" height="7" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="3" y="6" width="8" height="6" fill="#FFFFFF" className="dark:fill-[#1E252A]" />
    <rect x="4" y="6" width="6" height="2" fill="#78350F" />
    {/* Cup handle */}
    <rect x="12" y="7" width="2" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="13" y="8" width="1" height="3" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="12" y="11" width="2" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    {/* Saucer */}
    <rect x="2" y="13" width="10" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
  </svg>
);

export const PixelMonitorSprite: React.FC<SpriteProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 18 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Bezel */}
    <rect x="1" y="1" width="16" height="11" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="2" y="2" width="14" height="9" fill="#E4E4E0" className="dark:fill-[#1E252A]" />
    {/* Screen */}
    <rect x="3" y="3" width="12" height="7" fill="#1E293B" />
    <rect x="4" y="4" width="5" height="2" fill="#60A5FA" />
    <rect x="4" y="7" width="9" height="1" fill="#34D399" />
    <rect x="10" y="4" width="4" height="2" fill="#94A3B8" />
    {/* Stand */}
    <rect x="7" y="12" width="4" height="2" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="5" y="14" width="8" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
  </svg>
);

export const PixelStylusSprite: React.FC<SpriteProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="11" y="2" width="3" height="3" fill="#2563EB" />
    <rect x="9" y="4" width="3" height="3" fill="#3B82F6" />
    <rect x="7" y="6" width="3" height="3" fill="#60A5FA" />
    <rect x="5" y="8" width="3" height="3" fill="#181C1A" className="dark:fill-[#E2E8F0]" />
    <rect x="3" y="10" width="3" height="3" fill="#94A3B8" />
    <rect x="2" y="12" width="2" height="2" fill="#181C1A" className="dark:fill-[#F1F4F2]" />
  </svg>
);

export const VoxelCubeSprite: React.FC<{
  className?: string;
  topColor?: string;
  leftColor?: string;
  rightColor?: string;
}> = ({
  className = 'w-10 h-10',
  topColor = '#60A5FA',
  leftColor = '#3B82F6',
  rightColor = '#1D4ED8',
}) => (
  <svg
    viewBox="0 0 24 24"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Top face */}
    <polygon points="12,2 21,7 12,12 3,7" fill={topColor} />
    {/* Left face */}
    <polygon points="3,7 12,12 12,22 3,17" fill={leftColor} />
    {/* Right face */}
    <polygon points="12,12 21,7 21,17 12,22" fill={rightColor} />
    {/* Crisp outline */}
    <path
      d="M12 2L21 7V17L12 22L3 17V7L12 2Z"
      fill="none"
      stroke="#141816"
      strokeWidth="1.2"
      className="dark:stroke-[#0E1113]"
    />
    <path
      d="M3 7L12 12L21 7M12 12V22"
      fill="none"
      stroke="#141816"
      strokeWidth="1"
      className="dark:stroke-[#0E1113]"
    />
  </svg>
);

export const PixelCompanionSprite: React.FC<{
  mood: 'focus' | 'sketch' | 'coffee';
  className?: string;
}> = ({ mood, className = 'w-20 h-20' }) => {
  const visorColor = mood === 'focus' ? '#2563EB' : mood === 'sketch' ? '#10B981' : '#D97706';
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={`${className} animate-pixel-bob`}
      aria-hidden="true"
    >
      {/* Head / Studio Cap */}
      <rect x="6" y="3" width="12" height="2" fill="#181C1A" className="dark:fill-[#E2E8F0]" />
      <rect x="5" y="5" width="14" height="8" fill="#FDE68A" />
      {/* Hair / Cap brim */}
      <rect x="5" y="4" width="14" height="3" fill="#1E293B" />
      <rect x="4" y="6" width="16" height="1" fill="#334155" />
      {/* Glasses / Eyes */}
      <rect x="7" y="8" width="4" height="3" fill="#181C1A" />
      <rect x="13" y="8" width="4" height="3" fill="#181C1A" />
      <rect x="11" y="9" width="2" height="1" fill="#181C1A" />
      <rect x="8" y="9" width="2" height="1" fill={visorColor} />
      <rect x="14" y="9" width="2" height="1" fill={visorColor} />
      {/* Smile */}
      <rect x="10" y="12" width="4" height="1" fill="#92400E" />
      {/* Sweater Body */}
      <rect x="6" y="13" width="12" height="7" fill={visorColor} />
      <rect x="9" y="13" width="6" height="2" fill="#FFFFFF" opacity="0.25" />
      {/* Hands & Prop */}
      <rect x="4" y="14" width="2" height="4" fill="#FDE68A" />
      <rect x="18" y="14" width="2" height="4" fill="#FDE68A" />
      {mood === 'coffee' && <rect x="19" y="13" width="3" height="3" fill="#78350F" />}
      {mood === 'sketch' && <rect x="2" y="12" width="2" height="4" fill="#F59E0B" />}
      {/* Feet */}
      <rect x="7" y="20" width="4" height="2" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
      <rect x="13" y="20" width="4" height="2" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    </svg>
  );
};

export const InteractiveVoxelBlock: React.FC<{
  material: VoxelBlockMaterial;
  onActivate: () => void;
  clicks: number;
}> = ({ material, onActivate, clicks }) => {
  return (
    <button
      type="button"
      onClick={onActivate}
      aria-label={`Cycle voxel block material (current: ${material.name}, clicks: ${clicks})`}
      className="group relative flex items-center justify-center w-28 h-28 bg-[#EAEAE4] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      <VoxelCubeSprite
        className="w-16 h-16 transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-95"
        topColor={material.topColor}
        leftColor={material.leftColor}
        rightColor={material.rightColor}
      />
    </button>
  );
};

export const PixelFolderSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="3" width="5" height="2" fill="#2563EB" />
    <rect x="1" y="5" width="14" height="8" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="2" y="6" width="12" height="6" fill="#60A5FA" />
    <rect x="2" y="6" width="12" height="2" fill="#93C5FD" />
  </svg>
);

export const PixelBadgeSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="5" y="2" width="6" height="5" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="6" y="3" width="4" height="3" fill="#FDE68A" />
    <rect x="3" y="8" width="10" height="6" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="4" y="9" width="8" height="4" fill="#10B981" />
    <rect x="6" y="10" width="4" height="2" fill="#FFFFFF" />
  </svg>
);

export const PixelBriefcaseSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="5" y="2" width="6" height="2" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="6" y="3" width="4" height="1" fill="#F4F4F0" className="dark:fill-[#161B1F]" />
    <rect x="2" y="4" width="12" height="9" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="3" y="5" width="10" height="7" fill="#D97706" />
    <rect x="3" y="8" width="10" height="1" fill="#78350F" />
    <rect x="7" y="7" width="2" height="3" fill="#FDE68A" />
  </svg>
);

export const PixelGamepadSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="5" width="12" height="6" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="3" y="6" width="10" height="4" fill="#475569" />
    <rect x="4" y="7" width="3" height="1" fill="#F8FAFC" />
    <rect x="5" y="6" width="1" height="3" fill="#F8FAFC" />
    <rect x="10" y="7" width="1" height="1" fill="#34D399" />
    <rect x="11" y="8" width="1" height="1" fill="#60A5FA" />
  </svg>
);

export const PixelMailSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="1" y="3" width="14" height="10" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="2" y="4" width="12" height="8" fill="#FFFFFF" className="dark:fill-[#1E252A]" />
    <rect x="2" y="4" width="2" height="2" fill="#2563EB" />
    <rect x="4" y="6" width="2" height="2" fill="#2563EB" />
    <rect x="6" y="7" width="4" height="2" fill="#2563EB" />
    <rect x="10" y="6" width="2" height="2" fill="#2563EB" />
    <rect x="12" y="4" width="2" height="2" fill="#2563EB" />
  </svg>
);

export const PixelHomeSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="7" y="2" width="2" height="1" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="5" y="3" width="6" height="2" fill="#2563EB" />
    <rect x="3" y="5" width="10" height="2" fill="#3B82F6" />
    <rect x="2" y="7" width="12" height="7" fill="#181C1A" className="dark:fill-[#CBD5E1]" />
    <rect x="3" y="7" width="10" height="6" fill="#FFFFFF" className="dark:fill-[#1E252A]" />
    <rect x="7" y="9" width="2" height="4" fill="#2563EB" />
  </svg>
);

export const PixelClockSprite: React.FC<SpriteProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="2" width="10" height="12" fill="#CBD5E1" />
    <rect x="2" y="3" width="12" height="10" fill="#CBD5E1" />
    <rect x="3" y="3" width="10" height="10" fill="#0E1113" />
    <rect x="7" y="4" width="2" height="4" fill="#34D399" />
    <rect x="7" y="7" width="4" height="2" fill="#60A5FA" />
    <rect x="4" y="4" width="1" height="1" fill="#94A3B8" />
    <rect x="11" y="4" width="1" height="1" fill="#94A3B8" />
    <rect x="4" y="11" width="1" height="1" fill="#94A3B8" />
    <rect x="11" y="11" width="1" height="1" fill="#94A3B8" />
  </svg>
);

export const PixelThemeSprite: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    {dark ? (
      <>
        <rect x="5" y="2" width="6" height="12" fill="#60A5FA" />
        <rect x="3" y="4" width="6" height="8" fill="#60A5FA" />
        <rect x="8" y="4" width="5" height="8" fill="#161B1F" />
        <rect x="11" y="3" width="2" height="2" fill="#FDE68A" />
      </>
    ) : (
      <>
        <rect x="7" y="1" width="2" height="2" fill="#F59E0B" />
        <rect x="7" y="13" width="2" height="2" fill="#F59E0B" />
        <rect x="1" y="7" width="2" height="2" fill="#F59E0B" />
        <rect x="13" y="7" width="2" height="2" fill="#F59E0B" />
        <rect x="5" y="5" width="6" height="6" fill="#F59E0B" />
        <rect x="6" y="6" width="4" height="4" fill="#FDE68A" />
      </>
    )}
  </svg>
);

export const PixelSoundSprite: React.FC<{ muted?: boolean; className?: string }> = ({
  muted = false,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="6" width="3" height="4" fill="#94A3B8" />
    <rect x="5" y="4" width="2" height="8" fill="#CBD5E1" />
    <rect x="7" y="3" width="2" height="10" fill="#F1F4F2" />
    {muted ? (
      <>
        <rect x="11" y="5" width="2" height="2" fill="#F87171" />
        <rect x="13" y="7" width="2" height="2" fill="#F87171" />
        <rect x="11" y="9" width="2" height="2" fill="#F87171" />
        <rect x="13" y="5" width="2" height="2" fill="#F87171" />
        <rect x="13" y="9" width="2" height="2" fill="#F87171" />
      </>
    ) : (
      <>
        <rect x="10" y="6" width="1" height="4" fill="#34D399" />
        <rect x="12" y="4" width="1" height="8" fill="#34D399" />
        <rect x="14" y="5" width="1" height="6" fill="#60A5FA" />
      </>
    )}
  </svg>
);
