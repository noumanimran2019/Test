import React, { useEffect, useRef } from 'react';
import { useGravityButtons } from '../context/GravityButtonsContext';
import { GRAVITY_BUTTON_META, type GravityButtonId } from '../utils/buttonGravity';

interface GravityActionButtonProps {
  id: GravityButtonId;
  onActivate: () => void;
  className: string;
  detachedClassName?: string;
  wrapperClassName?: string;
  ariaCurrent?: 'page';
  ariaLabel?: string;
  children: React.ReactNode;
}

export const GravityActionButton: React.FC<GravityActionButtonProps> = ({
  id,
  onActivate,
  className,
  detachedClassName,
  wrapperClassName = 'inline-flex',
  ariaCurrent,
  ariaLabel,
  children,
}) => {
  const {
    gravityEnabled,
    states,
    physicsMap,
    bubbles,
    snappedId,
    registerSlot,
    handleHomeButtonClick,
  } = useGravityButtons();

  const slotRef = useRef<HTMLDivElement | null>(null);
  const meta = GRAVITY_BUTTON_META[id];

  // Keep latest renderContent & handler registered for the overlay layer
  const latestRef = useRef({
    className,
    detachedClassName,
    ariaLabel,
    onActivate,
    children,
  });
  latestRef.current = {
    className,
    detachedClassName,
    ariaLabel,
    onActivate,
    children,
  };

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    registerSlot(id, {
      el,
      className: latestRef.current.className,
      detachedClassName: latestRef.current.detachedClassName,
      ariaLabel: latestRef.current.ariaLabel,
      renderContent: () => latestRef.current.children,
      onActivate: () => latestRef.current.onActivate(),
    });
    return () => {
      registerSlot(id, null);
    };
  }, [id, registerSlot, className, detachedClassName, ariaLabel]);

  const saved = states[id];
  const activePhysics = physicsMap[id];
  const isDetached =
    gravityEnabled && (Boolean(activePhysics) || saved.position === 'floor');
  const bubble = gravityEnabled ? bubbles[id] : undefined;
  const isHoveringSnap = activePhysics?.hoveringSnap ?? false;
  const justSnapped = snappedId === id;

  const bubblePlacementClass =
    meta.bubblePlacement === 'below'
      ? 'top-full mt-2 left-1/2 -translate-x-1/2'
      : 'bottom-full mb-2 left-1/2 -translate-x-1/2';

  return (
    <div
      ref={slotRef}
      data-testid={`gravity-slot-${id}`}
      className={`relative items-center justify-center ${wrapperClassName}`}
    >
      {isDetached ? (
        <div
          aria-hidden="true"
          data-testid={`ghost-placeholder-${id}`}
          className={`relative inline-flex items-center justify-center border-2 border-dashed transition-all duration-150 ${
            isHoveringSnap
              ? 'border-[#059669] dark:border-[#34D399] bg-[#059669]/12 scale-105'
              : 'border-[#181C1A]/35 dark:border-[#9CA6A0]/45 bg-[#181C1A]/[0.03] dark:bg-[#F1F4F2]/[0.03]'
          }`}
        >
          {/* Non-interactive sizer preserves exact button width & height */}
          <span
            aria-hidden="true"
            className={`${className} invisible pointer-events-none select-none !border-transparent !shadow-none`}
          >
            {children}
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-[#525A55]/75 dark:text-[#9CA6A0]/70 px-1 truncate">
            {meta.label}
          </span>
        </div>
      ) : (
        <button
          type="button"
          data-testid={`gravity-btn-${id}`}
          data-gravity-id={id}
          data-mode="home"
          onClick={() => handleHomeButtonClick(id, onActivate)}
          aria-current={ariaCurrent}
          aria-label={ariaLabel}
          className={`${className} ${justSnapped ? 'animate-pixel-snap' : ''}`}
        >
          {children}
        </button>
      )}

      {/* Funny Pixel Speech Bubble Reaction near Ghost Slot */}
      {isDetached && bubble && (
        <div
          key={bubble.key}
          role="status"
          aria-live="polite"
          data-testid={`ghost-reaction-${id}`}
          className={`absolute z-50 px-2.5 py-1 bg-[#FFFFFF] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A] dark:border-[#34D399] pixel-card-sm font-pixel text-[10px] leading-tight whitespace-nowrap pointer-events-none animate-ghost-bubble ${bubblePlacementClass}`}
        >
          {bubble.text}
        </div>
      )}
    </div>
  );
};
