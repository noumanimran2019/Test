import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { AppPage } from '../utils/portfolioLogic';
import {
  FLOATING_NAV_SPECS,
  isWithinSnapRadius,
  pickGhostReaction,
  stepGravityBody,
  type FloatingNavId,
  type FloatingNavSpec,
  type FloatingStatesMap,
  type GravityBody,
} from '../utils/floatingPhysics';
import {
  PixelBadgeSprite,
  PixelBriefcaseSprite,
  PixelFolderSprite,
  PixelGamepadSprite,
  PixelMailSprite,
} from './PixelSprites';

interface HeroFloatingNavProps {
  heroRef: React.RefObject<HTMLElement | null>;
  states: FloatingStatesMap;
  onUpdateState: (
    id: FloatingNavId,
    next: FloatingStatesMap[FloatingNavId]
  ) => void;
  onNavigate: (route: AppPage) => void;
}

interface ActivePhysicsEntry {
  mode: 'falling' | 'settled' | 'dragging';
  body: GravityBody;
  width: number;
  height: number;
  hoveringSnap: boolean;
}

interface BubbleEntry {
  text: string;
  key: number;
}

const BTN_WIDTH = 78;
const BTN_HEIGHT = 64;
const FLOOR_MARGIN = 10;

function renderSpecIcon(id: FloatingNavId): React.ReactNode {
  switch (id) {
    case 'projects':
      return <PixelFolderSprite className="w-6 h-6" />;
    case 'about':
      return <PixelBadgeSprite className="w-6 h-6" />;
    case 'experience':
      return <PixelBriefcaseSprite className="w-6 h-6" />;
    case 'playground':
      return <PixelGamepadSprite className="w-6 h-6" />;
    case 'contact':
      return <PixelMailSprite className="w-6 h-6" />;
  }
}

export const HeroFloatingNav: React.FC<HeroFloatingNavProps> = ({
  heroRef,
  states,
  onUpdateState,
  onNavigate,
}) => {
  const anchorRefs = useRef<Partial<Record<FloatingNavId, HTMLDivElement | null>>>({});
  const [physicsMap, setPhysicsMap] = useState<Partial<Record<FloatingNavId, ActivePhysicsEntry>>>({});
  const physicsRef = useRef<Partial<Record<FloatingNavId, ActivePhysicsEntry>>>({});
  physicsRef.current = physicsMap;

  const [bubbles, setBubbles] = useState<Partial<Record<FloatingNavId, BubbleEntry>>>({});
  const bubbleTimersRef = useRef<Partial<Record<FloatingNavId, number>>>({});
  const [snappedId, setSnappedId] = useState<FloatingNavId | null>(null);

  const dragSessionRef = useRef<{
    id: FloatingNavId;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startObjX: number;
    startObjY: number;
    downTime: number;
    activated: boolean;
    longPressTimer: number | null;
  } | null>(null);

  const getHeroMetrics = useCallback(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return null;
    const rect = heroEl.getBoundingClientRect();
    return {
      rect,
      width: heroEl.clientWidth,
      height: heroEl.clientHeight,
      floorY: Math.max(80, heroEl.clientHeight - BTN_HEIGHT - FLOOR_MARGIN),
    };
  }, [heroRef]);

  const getAnchorHomePos = useCallback(
    (id: FloatingNavId) => {
      const heroEl = heroRef.current;
      const anchorEl = anchorRefs.current[id];
      if (!heroEl || !anchorEl) return null;
      const heroRect = heroEl.getBoundingClientRect();
      const anchorRect = anchorEl.getBoundingClientRect();
      return {
        x: anchorRect.left - heroRect.left,
        y: anchorRect.top - heroRect.top,
        width: anchorRect.width || BTN_WIDTH,
        height: anchorRect.height || BTN_HEIGHT,
      };
    },
    [heroRef]
  );

  // Sync persisted floor positions on mount / reset / resize
  useEffect(() => {
    const syncFloorPositions = () => {
      const metrics = getHeroMetrics();
      if (!metrics) return;

      setPhysicsMap((prev) => {
        const next: Partial<Record<FloatingNavId, ActivePhysicsEntry>> = {};
        FLOATING_NAV_SPECS.forEach((spec, idx) => {
          const saved = states[spec.id];
          const existing = prev[spec.id];

          if (saved.position === 'home') {
            return;
          }

          if (existing && (existing.mode === 'falling' || existing.mode === 'dragging')) {
            next[spec.id] = existing;
            return;
          }

          const fallbackX = Math.min(
            metrics.width - BTN_WIDTH - 12,
            Math.max(12, 24 + idx * 88)
          );
          const rawX = saved.floorX ?? existing?.body.x ?? fallbackX;
          const clampedX = Math.max(8, Math.min(metrics.width - BTN_WIDTH - 8, rawX));

          next[spec.id] = {
            mode: 'settled',
            width: BTN_WIDTH,
            height: BTN_HEIGHT,
            hoveringSnap: false,
            body: {
              x: clampedX,
              y: metrics.floorY,
              vx: 0,
              vy: 0,
              angle: saved.tilt ?? spec.defaultTilt,
              vAngle: 0,
              settled: true,
            },
          };
        });
        return next;
      });
    };

    syncFloorPositions();
    window.addEventListener('resize', syncFloorPositions);
    return () => window.removeEventListener('resize', syncFloorPositions);
  }, [states, getHeroMetrics]);

  // Clear ghost speech bubbles if all buttons were reset
  useEffect(() => {
    const anyFallen = FLOATING_NAV_SPECS.some((spec) => states[spec.id].hasFallen);
    if (!anyFallen) {
      setBubbles({});
      Object.values(bubbleTimersRef.current).forEach((t) => {
        if (t) window.clearTimeout(t);
      });
      bubbleTimersRef.current = {};
    }
  }, [states]);

  const hasFalling = Object.values(physicsMap).some(
    (entry) => entry?.mode === 'falling'
  );

  // Physics animation loop (runs continuously while any object is actively falling)
  useEffect(() => {
    if (!hasFalling) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const metrics = getHeroMetrics();
      if (!metrics) return;

      const currentMap = physicsRef.current;
      const nextMap: Partial<Record<FloatingNavId, ActivePhysicsEntry>> = { ...currentMap };
      const settledUpdates: Array<{ id: FloatingNavId; x: number; tilt: number }> = [];
      let changed = false;
      let stillFalling = false;

      (Object.keys(currentMap) as FloatingNavId[]).forEach((id) => {
        const entry = currentMap[id];
        if (!entry || entry.mode !== 'falling') return;

        const updatedBody = stepGravityBody(entry.body, dt, {
          minX: 8,
          maxX: Math.max(16, metrics.width - entry.width - 8),
          floorY: metrics.floorY,
        });

        changed = true;
        if (updatedBody.settled) {
          const clampedTilt = Math.max(-14, Math.min(14, updatedBody.angle % 24));
          nextMap[id] = {
            ...entry,
            mode: 'settled',
            body: { ...updatedBody, angle: clampedTilt },
          };
          settledUpdates.push({ id, x: updatedBody.x, tilt: clampedTilt });
        } else {
          stillFalling = true;
          nextMap[id] = {
            ...entry,
            body: updatedBody,
          };
        }
      });

      if (changed) {
        physicsRef.current = nextMap;
        setPhysicsMap(nextMap);
      }

      if (settledUpdates.length > 0) {
        settledUpdates.forEach(({ id, x, tilt }) => {
          onUpdateState(id, {
            hasFallen: true,
            position: 'floor',
            floorX: x,
            tilt,
          });
        });
      }

      if (stillFalling) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasFalling, getHeroMetrics, onUpdateState]);

  const showReactionBubble = useCallback((id: FloatingNavId) => {
    const prevTimer = bubbleTimersRef.current[id];
    if (prevTimer) window.clearTimeout(prevTimer);

    const text = pickGhostReaction();
    setBubbles((prev) => ({
      ...prev,
      [id]: { text, key: Date.now() + Math.random() },
    }));

    bubbleTimersRef.current[id] = window.setTimeout(() => {
      setBubbles((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 2700);
  }, []);

  const clearReactionBubble = useCallback((id: FloatingNavId) => {
    const prevTimer = bubbleTimersRef.current[id];
    if (prevTimer) window.clearTimeout(prevTimer);
    setBubbles((prev) => {
      if (!prev[id]) return prev;
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }, []);

  const triggerFirstFall = useCallback(
    (spec: FloatingNavSpec) => {
      const home = getAnchorHomePos(spec.id);
      const metrics = getHeroMetrics();
      if (!home || !metrics) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      showReactionBubble(spec.id);

      if (reducedMotion) {
        onUpdateState(spec.id, {
          hasFallen: true,
          position: 'floor',
          floorX: home.x,
          tilt: spec.defaultTilt,
        });
        return;
      }

      const driftVx = spec.defaultTilt >= 0 ? 34 : -34;
      const spinVel = spec.defaultTilt >= 0 ? 75 : -75;

      const nextEntry: ActivePhysicsEntry = {
        mode: 'falling',
        width: home.width,
        height: home.height,
        hoveringSnap: false,
        body: {
          x: home.x,
          y: home.y,
          vx: driftVx,
          vy: -55,
          angle: 0,
          vAngle: spinVel,
          settled: false,
        },
      };
      const nextMap = { ...physicsRef.current, [spec.id]: nextEntry };
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);

      onUpdateState(spec.id, {
        hasFallen: true,
        position: 'floor',
        floorX: home.x,
        tilt: spec.defaultTilt,
      });
    },
    [getAnchorHomePos, getHeroMetrics, onUpdateState, showReactionBubble]
  );

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    spec: FloatingNavSpec
  ) => {
    const entry = physicsRef.current[spec.id];
    const saved = states[spec.id];
    const isFloorObject = Boolean(entry) || saved.position === 'floor';

    // Buttons at home don't need drag mode; quick click handles either first-fall or direct nav
    if (!isFloorObject) {
      return;
    }

    if (e.button !== 0 && e.pointerType === 'mouse') return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const startObjX = entry?.body.x ?? saved.floorX ?? 24;
    const startObjY = entry?.body.y ?? (getHeroMetrics()?.floorY ?? 300);

    const longPressTimer = window.setTimeout(() => {
      if (
        dragSessionRef.current &&
        dragSessionRef.current.id === spec.id &&
        !dragSessionRef.current.activated
      ) {
        dragSessionRef.current.activated = true;
        setPhysicsMap((prev) => {
          const cur = prev[spec.id];
          if (!cur) return prev;
          return {
            ...prev,
            [spec.id]: {
              ...cur,
              mode: 'dragging',
              body: { ...cur.body, angle: 0, vx: 0, vy: 0, settled: false },
            },
          };
        });
      }
    }, 200);

    dragSessionRef.current = {
      id: spec.id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startObjX,
      startObjY,
      downTime: performance.now(),
      activated: false,
      longPressTimer,
    };
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLButtonElement>,
    spec: FloatingNavSpec
  ) => {
    const session = dragSessionRef.current;
    if (!session || session.id !== spec.id || session.pointerId !== e.pointerId) return;

    const dx = e.clientX - session.startClientX;
    const dy = e.clientY - session.startClientY;

    if (!session.activated && Math.hypot(dx, dy) > 6) {
      session.activated = true;
      if (session.longPressTimer) {
        window.clearTimeout(session.longPressTimer);
        session.longPressTimer = null;
      }
    }

    if (!session.activated) return;

    const metrics = getHeroMetrics();
    const home = getAnchorHomePos(spec.id);
    if (!metrics) return;

    const nextX = Math.max(
      4,
      Math.min(metrics.width - BTN_WIDTH - 4, session.startObjX + dx)
    );
    const nextY = Math.max(
      4,
      Math.min(metrics.floorY, session.startObjY + dy)
    );

    const hoveringSnap = home
      ? isWithinSnapRadius(
          { x: nextX + BTN_WIDTH / 2, y: nextY + BTN_HEIGHT / 2 },
          { x: home.x + home.width / 2, y: home.y + home.height / 2 }
        )
      : false;

    const dragEntry: ActivePhysicsEntry = {
      mode: 'dragging',
      width: BTN_WIDTH,
      height: BTN_HEIGHT,
      hoveringSnap,
      body: {
        x: nextX,
        y: nextY,
        vx: 0,
        vy: 0,
        angle: 0,
        vAngle: 0,
        settled: false,
      },
    };
    const nextMap = { ...physicsRef.current, [spec.id]: dragEntry };
    physicsRef.current = nextMap;
    setPhysicsMap(nextMap);
  };

  const finishDragOrClick = (
    e: React.PointerEvent<HTMLButtonElement>,
    spec: FloatingNavSpec
  ) => {
    const session = dragSessionRef.current;
    if (!session || session.id !== spec.id || session.pointerId !== e.pointerId) return;

    if (session.longPressTimer) {
      window.clearTimeout(session.longPressTimer);
    }

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }

    const wasDragged = session.activated;
    dragSessionRef.current = null;

    if (!wasDragged) {
      // Quick click on a fallen button navigates directly (first fall already happened)
      onNavigate(spec.route);
      return;
    }

    const currentEntry = physicsRef.current[spec.id];
    const home = getAnchorHomePos(spec.id);
    if (!currentEntry) return;

    const withinSnap =
      home &&
      isWithinSnapRadius(
        {
          x: currentEntry.body.x + currentEntry.width / 2,
          y: currentEntry.body.y + currentEntry.height / 2,
        },
        {
          x: home.x + home.width / 2,
          y: home.y + home.height / 2,
        }
      );

    if (withinSnap) {
      // Snap back into original floating position
      clearReactionBubble(spec.id);
      setSnappedId(spec.id);
      window.setTimeout(() => {
        setSnappedId((cur) => (cur === spec.id ? null : cur));
      }, 380);

      const nextMap = { ...physicsRef.current };
      delete nextMap[spec.id];
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);
      onUpdateState(spec.id, {
        hasFallen: true,
        position: 'home',
      });
    } else {
      // Released elsewhere -> drop naturally under gravity from current position
      const dropEntry: ActivePhysicsEntry = {
        ...currentEntry,
        mode: 'falling',
        hoveringSnap: false,
        body: {
          ...currentEntry.body,
          vx: 0,
          vy: 20,
          vAngle: spec.defaultTilt >= 0 ? 45 : -45,
          settled: false,
        },
      };
      const nextMap = { ...physicsRef.current, [spec.id]: dropEntry };
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);
    }
  };

  const handleHomeButtonClick = (spec: FloatingNavSpec) => {
    const saved = states[spec.id];
    if (!saved.hasFallen) {
      triggerFirstFall(spec);
      return;
    }
    // Subsequent click after button has already fallen once (and was returned to home)
    onNavigate(spec.route);
  };

  return (
    <>
      {/* Responsive Ghost Slot Anchors & Home Buttons */}
      <div className="mt-8 lg:mt-0 flex flex-wrap items-center justify-center gap-4 lg:block pointer-events-none">
        {FLOATING_NAV_SPECS.map((spec) => {
          const saved = states[spec.id];
          const activePhysics = physicsMap[spec.id];
          const isDetached =
            Boolean(activePhysics) || saved.position === 'floor';
          const bubble = bubbles[spec.id];
          const isHoveringSnap = activePhysics?.hoveringSnap ?? false;
          const justSnapped = snappedId === spec.id;

          return (
            <div
              key={spec.id}
              ref={(el) => {
                anchorRefs.current[spec.id] = el;
              }}
              data-testid={`floating-slot-${spec.id}`}
              className={`relative w-[78px] h-[64px] lg:absolute pointer-events-auto ${spec.desktopPosClass}`}
            >
              {/* Empty Pixel Ghost Slot when detached */}
              {isDetached && (
                <div
                  aria-hidden="true"
                  data-testid={`ghost-placeholder-${spec.id}`}
                  className={`w-full h-full border-2 border-dashed flex flex-col items-center justify-center transition-all duration-150 ${
                    isHoveringSnap
                      ? 'border-[#059669] dark:border-[#34D399] bg-[#059669]/12 scale-105'
                      : 'border-[#181C1A]/35 dark:border-[#9CA6A0]/45 bg-[#181C1A]/[0.03] dark:bg-[#F1F4F2]/[0.03]'
                  }`}
                >
                  <span className="w-2 h-2 border border-dashed border-[#181C1A]/35 dark:border-[#9CA6A0]/45" />
                  <span className="font-mono text-[9px] text-[#525A55]/75 dark:text-[#9CA6A0]/70 mt-1">
                    {spec.label}
                  </span>
                </div>
              )}

              {/* Funny Pixel Speech Bubble Reaction next to Ghost Slot */}
              {isDetached && bubble && (
                <div
                  key={bubble.key}
                  role="status"
                  aria-live="polite"
                  data-testid={`ghost-reaction-${spec.id}`}
                  className={`absolute z-30 px-2.5 py-1 bg-[#FFFFFF] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A] dark:border-[#34D399] pixel-card-sm font-pixel text-[10px] leading-tight whitespace-nowrap pointer-events-none animate-ghost-bubble ${spec.bubblePosClass}`}
                >
                  {bubble.text}
                </div>
              )}

              {/* Resting Floating Button at Home */}
              {!isDetached && (
                <button
                  type="button"
                  data-testid={`floating-btn-${spec.id}`}
                  onClick={() => handleHomeButtonClick(spec)}
                  aria-label={spec.label}
                  className={`group w-full h-full flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer select-none ${
                    justSnapped ? 'animate-pixel-snap' : ''
                  }`}
                >
                  <span
                    className={`w-full h-full px-2 py-1.5 bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-card-sm flex flex-col items-center justify-center gap-1 transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105 ${
                      spec.floatVariant === 'slow'
                        ? 'animate-pixel-float'
                        : 'animate-pixel-float-alt'
                    }`}
                  >
                    {renderSpecIcon(spec.id)}
                    <span className="font-pixel text-[10px] leading-none text-[#141816] dark:text-[#F1F4F2]">
                      {spec.label}
                    </span>
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Physics / Dragging / Fallen Floating Buttons Layer inside Hero */}
      {FLOATING_NAV_SPECS.map((spec) => {
        const activePhysics = physicsMap[spec.id];
        if (!activePhysics) return null;

        const isDragging = activePhysics.mode === 'dragging';

        return (
          <button
            key={`phys-${spec.id}`}
            type="button"
            data-testid={`floating-btn-${spec.id}`}
            data-mode={activePhysics.mode}
            onPointerDown={(e) => handlePointerDown(e, spec)}
            onPointerMove={(e) => handlePointerMove(e, spec)}
            onPointerUp={(e) => finishDragOrClick(e, spec)}
            onPointerCancel={(e) => finishDragOrClick(e, spec)}
            aria-label={`${spec.label} (click to open or drag back to slot)`}
            style={{
              left: `${activePhysics.body.x}px`,
              top: `${activePhysics.body.y}px`,
              width: `${activePhysics.width}px`,
              height: `${activePhysics.height}px`,
              transform: `rotate(${activePhysics.body.angle.toFixed(1)}deg)${
                isDragging ? ' scale(1.06)' : ''
              }`,
              touchAction: 'none',
            }}
            className={`group absolute z-20 flex flex-col items-center justify-center px-2 py-1.5 bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#3A464E] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isDragging
                ? 'z-40 cursor-grabbing shadow-[6px_6px_0px_0px_#2563EB] border-[#2563EB]'
                : 'cursor-grab pixel-card-sm hover:border-[#2563EB]'
            }`}
          >
            {renderSpecIcon(spec.id)}
            <span className="font-pixel text-[10px] leading-none text-[#141816] dark:text-[#F1F4F2] mt-1">
              {spec.label}
            </span>
          </button>
        );
      })}
    </>
  );
};
