import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { AppPage } from '../utils/portfolioLogic';
import {
  isWithinSnapRadius,
  pickGhostReaction,
  stepGravityBody,
  type GravityBody,
} from '../utils/floatingPhysics';
import {
  GRAVITY_BUTTON_IDS,
  GRAVITY_BUTTON_META,
  clearButtonGravityStates,
  computeButtonSnapRadius,
  computeFloorTargetY,
  getSafeAreaBottomPx,
  loadButtonGravityStates,
  resolveNonOverlappingLandingSlot,
  saveButtonGravityStates,
  type ButtonGravityStatesMap,
  type GravityButtonId,
  type LandingRect,
} from '../utils/buttonGravity';

export interface ActiveButtonPhysics {
  mode: 'falling' | 'settled' | 'dragging';
  body: GravityBody;
  width: number;
  height: number;
  targetX: number;
  targetY: number;
  hoveringSnap: boolean;
}

interface RegisteredSlot {
  el: HTMLElement;
  className: string;
  detachedClassName?: string;
  renderContent: () => React.ReactNode;
  ariaLabel?: string;
  onActivate: () => void;
}

interface BubbleEntry {
  text: string;
  key: number;
}

interface GravityButtonsContextValue {
  gravityEnabled: boolean;
  states: ButtonGravityStatesMap;
  physicsMap: Partial<Record<GravityButtonId, ActiveButtonPhysics>>;
  bubbles: Partial<Record<GravityButtonId, BubbleEntry>>;
  snappedId: GravityButtonId | null;
  hasAnyFallen: boolean;
  registerSlot: (id: GravityButtonId, slot: RegisteredSlot | null) => void;
  handleHomeButtonClick: (id: GravityButtonId, onActivate: () => void) => void;
  resetAll: () => void;
}

const GravityButtonsContext = createContext<GravityButtonsContextValue | null>(null);

export function useGravityButtons(): GravityButtonsContextValue {
  const ctx = useContext(GravityButtonsContext);
  if (!ctx) {
    throw new Error('useGravityButtons must be used inside GravityButtonsProvider');
  }
  return ctx;
}

interface GravityButtonsProviderProps {
  currentPage: AppPage['page'];
  stageRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

export const GravityButtonsProvider: React.FC<GravityButtonsProviderProps> = ({
  currentPage,
  stageRef,
  children,
}) => {
  const gravityEnabled = currentPage === 'home';

  const [states, setStates] = useState<ButtonGravityStatesMap>(() =>
    loadButtonGravityStates(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const statesRef = useRef(states);
  statesRef.current = states;

  const [physicsMap, setPhysicsMap] = useState<
    Partial<Record<GravityButtonId, ActiveButtonPhysics>>
  >({});
  const physicsRef = useRef<Partial<Record<GravityButtonId, ActiveButtonPhysics>>>({});
  physicsRef.current = physicsMap;

  const [bubbles, setBubbles] = useState<Partial<Record<GravityButtonId, BubbleEntry>>>({});
  const bubbleTimersRef = useRef<Partial<Record<GravityButtonId, number>>>({});
  const [snappedId, setSnappedId] = useState<GravityButtonId | null>(null);

  const slotsRef = useRef<Partial<Record<GravityButtonId, RegisteredSlot>>>({});
  const [slotRegistrationTick, setSlotRegistrationTick] = useState(0);

  const dragSessionRef = useRef<{
    id: GravityButtonId;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startObjX: number;
    startObjY: number;
    activated: boolean;
    longPressTimer: number | null;
  } | null>(null);

  const updateButtonState = useCallback(
    (id: GravityButtonId, next: ButtonGravityStatesMap[GravityButtonId]) => {
      setStates((prev) => {
        const updated = { ...prev, [id]: next };
        saveButtonGravityStates(window.localStorage, updated);
        return updated;
      });
    },
    []
  );

  const registerSlot = useCallback(
    (id: GravityButtonId, slot: RegisteredSlot | null) => {
      const prev = slotsRef.current[id];
      if (slot) {
        slotsRef.current[id] = slot;
        if (!prev || prev.el !== slot.el) {
          setSlotRegistrationTick((n) => n + 1);
        }
      } else if (prev) {
        delete slotsRef.current[id];
      }
    },
    []
  );

  const getStageMetrics = useCallback(
    (buttonHeight: number = 42) => {
      const stageEl = stageRef.current;
      if (!stageEl) return null;
      const stageRect = stageEl.getBoundingClientRect();
      const viewportWidth = Math.min(stageEl.clientWidth, window.innerWidth);
      const stageHeight = Math.max(stageEl.clientHeight, stageEl.scrollHeight);
      const viewportBottomInStage = window.innerHeight - stageRect.top;
      const safeAreaBottom = getSafeAreaBottomPx();
      return {
        stageRect,
        width: viewportWidth,
        height: stageHeight,
        safeAreaBottom,
        viewportBottomInStage,
        floorY: computeFloorTargetY({
          viewportBottomInStage,
          buttonHeight,
          safeAreaBottom,
        }),
      };
    },
    [stageRef]
  );

  const getSlotRectInStage = useCallback(
    (id: GravityButtonId) => {
      const stageEl = stageRef.current;
      const slot = slotsRef.current[id];
      if (!stageEl || !slot) return null;
      const stageRect = stageEl.getBoundingClientRect();
      const slotRect = slot.el.getBoundingClientRect();
      if (slotRect.width <= 0 || slotRect.height <= 0) return null;
      return {
        x: slotRect.left - stageRect.left,
        y: slotRect.top - stageRect.top,
        width: slotRect.width,
        height: slotRect.height,
      };
    },
    [stageRef]
  );

  const getOccupiedLandingRects = useCallback(
    (excludeId: GravityButtonId, map: Partial<Record<GravityButtonId, ActiveButtonPhysics>>): LandingRect[] => {
      const rects: LandingRect[] = [];
      GRAVITY_BUTTON_IDS.forEach((otherId) => {
        if (otherId === excludeId) return;
        const other = map[otherId];
        if (!other) return;
        if (other.mode === 'settled') {
          rects.push({
            x: other.body.x,
            y: other.body.y,
            width: other.width,
            height: other.height,
          });
        } else if (other.mode === 'falling') {
          rects.push({
            x: other.targetX,
            y: other.targetY,
            width: other.width,
            height: other.height,
          });
        }
      });
      return rects;
    },
    []
  );

  // Sync persisted floor positions on mount, Home re-entry, reset, or resize
  useEffect(() => {
    if (!gravityEnabled) {
      setPhysicsMap({});
      physicsRef.current = {};
      return;
    }

    const syncFloorPositions = () => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const viewportWidth = Math.min(stageEl.clientWidth, window.innerWidth);
      const stageRect = stageEl.getBoundingClientRect();
      const viewportBottomInStage = window.innerHeight - stageRect.top;
      const safeAreaBottom = getSafeAreaBottomPx();

      setPhysicsMap((prev) => {
        const next: Partial<Record<GravityButtonId, ActiveButtonPhysics>> = {};
        const occupiedRects: LandingRect[] = [];

        // Keep actively falling or dragging targets first so settled buttons pack cleanly around them
        GRAVITY_BUTTON_IDS.forEach((id) => {
          const saved = states[id];
          const existing = prev[id];
          if (saved.position === 'home') return;
          if (existing && (existing.mode === 'falling' || existing.mode === 'dragging')) {
            next[id] = existing;
            if (existing.mode === 'falling') {
              occupiedRects.push({
                x: existing.targetX,
                y: existing.targetY,
                width: existing.width,
                height: existing.height,
              });
            }
          }
        });

        GRAVITY_BUTTON_IDS.forEach((id, idx) => {
          const saved = states[id];
          if (saved.position === 'home' || next[id]) {
            return;
          }

          const slotRect = getSlotRectInStage(id);
          if (!slotRect) {
            return;
          }

          const width = slotRect.width;
          const height = slotRect.height;
          const baseFloorY = computeFloorTargetY({
            viewportBottomInStage,
            buttonHeight: height,
            safeAreaBottom,
          });
          const fallbackX = Math.min(
            Math.max(12, viewportWidth - width - 12),
            Math.max(12, 24 + idx * 96)
          );
          const preferredX = saved.floorX ?? prev[id]?.body.x ?? slotRect.x ?? fallbackX;
          const slot = resolveNonOverlappingLandingSlot({
            preferredX,
            width,
            height,
            viewportWidth,
            baseFloorY,
            occupiedRects,
          });

          occupiedRects.push({
            x: slot.x,
            y: slot.y,
            width,
            height,
          });

          next[id] = {
            mode: 'settled',
            width,
            height,
            targetX: slot.x,
            targetY: slot.y,
            hoveringSnap: false,
            body: {
              x: slot.x,
              y: slot.y,
              vx: 0,
              vy: 0,
              angle: saved.tilt ?? GRAVITY_BUTTON_META[id].defaultTilt,
              vAngle: 0,
              settled: true,
            },
          };
        });
        physicsRef.current = next;
        return next;
      });
    };

    syncFloorPositions();
    window.addEventListener('resize', syncFloorPositions);
    return () => window.removeEventListener('resize', syncFloorPositions);
  }, [gravityEnabled, states, slotRegistrationTick, stageRef, getSlotRectInStage]);

  // Clear reaction bubbles if all buttons were reset
  useEffect(() => {
    const anyFallen = GRAVITY_BUTTON_IDS.some((id) => states[id].hasFallen);
    if (!anyFallen) {
      setBubbles({});
      Object.values(bubbleTimersRef.current).forEach((t) => {
        if (t) window.clearTimeout(t);
      });
      bubbleTimersRef.current = {};
    }
  }, [states]);

  const hasFalling = Object.values(physicsMap).some((entry) => entry?.mode === 'falling');

  // Physics animation loop keyed solely on boolean hasFalling
  useEffect(() => {
    if (!gravityEnabled || !hasFalling) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const stageEl = stageRef.current;
      if (!stageEl) return;
      const viewportWidth = Math.min(stageEl.clientWidth, window.innerWidth);

      const currentMap = physicsRef.current;
      const nextMap: Partial<Record<GravityButtonId, ActiveButtonPhysics>> = { ...currentMap };
      const settledUpdates: Array<{ id: GravityButtonId; x: number; tilt: number }> = [];
      let changed = false;
      let stillFalling = false;

      GRAVITY_BUTTON_IDS.forEach((id) => {
        const entry = currentMap[id];
        if (!entry || entry.mode !== 'falling') return;

        // Smooth horizontal steering toward assigned non-overlapping landing slot while airborne
        const dxToSlot = entry.targetX - entry.body.x;
        const steeredVx = Math.max(-360, Math.min(360, dxToSlot * 7));
        const bodyForStep: GravityBody = {
          ...entry.body,
          vx: steeredVx,
        };

        const updatedBody = stepGravityBody(bodyForStep, dt, {
          minX: 12,
          maxX: Math.max(20, viewportWidth - entry.width - 12),
          floorY: entry.targetY,
        });

        changed = true;
        if (updatedBody.settled) {
          const finalX =
            Math.abs(entry.targetX - updatedBody.x) <= 24 ? entry.targetX : updatedBody.x;
          const clampedTilt = Math.max(-14, Math.min(14, updatedBody.angle % 24));
          nextMap[id] = {
            ...entry,
            mode: 'settled',
            body: { ...updatedBody, x: finalX, angle: clampedTilt },
          };
          settledUpdates.push({ id, x: finalX, tilt: clampedTilt });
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
          updateButtonState(id, {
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
  }, [gravityEnabled, hasFalling, stageRef, updateButtonState]);

  const showReactionBubble = useCallback((id: GravityButtonId) => {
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

  const clearReactionBubble = useCallback((id: GravityButtonId) => {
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
    (id: GravityButtonId) => {
      const home = getSlotRectInStage(id);
      const metrics = getStageMetrics(home?.height ?? 42);
      if (!home || !metrics) return;

      const meta = GRAVITY_BUTTON_META[id];
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      showReactionBubble(id);

      const baseFloorY = computeFloorTargetY({
        viewportBottomInStage: metrics.viewportBottomInStage,
        buttonHeight: home.height,
        safeAreaBottom: metrics.safeAreaBottom,
      });
      const occupiedRects = getOccupiedLandingRects(id, physicsRef.current);
      const target = resolveNonOverlappingLandingSlot({
        preferredX: home.x,
        width: home.width,
        height: home.height,
        viewportWidth: metrics.width,
        baseFloorY,
        occupiedRects,
      });

      if (reducedMotion) {
        updateButtonState(id, {
          hasFallen: true,
          position: 'floor',
          floorX: target.x,
          tilt: meta.defaultTilt,
        });
        return;
      }

      const spinVel = meta.defaultTilt >= 0 ? 68 : -68;

      const nextEntry: ActiveButtonPhysics = {
        mode: 'falling',
        width: home.width,
        height: home.height,
        targetX: target.x,
        targetY: target.y,
        hoveringSnap: false,
        body: {
          x: home.x,
          y: home.y,
          vx: (target.x - home.x) * 3,
          vy: -55,
          angle: 0,
          vAngle: spinVel,
          settled: false,
        },
      };

      const nextMap = { ...physicsRef.current, [id]: nextEntry };
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);

      updateButtonState(id, {
        hasFallen: true,
        position: 'floor',
        floorX: target.x,
        tilt: meta.defaultTilt,
      });
    },
    [getOccupiedLandingRects, getSlotRectInStage, getStageMetrics, showReactionBubble, updateButtonState]
  );

  const handleHomeButtonClick = useCallback(
    (id: GravityButtonId, onActivate: () => void) => {
      if (!gravityEnabled) {
        onActivate();
        return;
      }
      const saved = statesRef.current[id];
      if (!saved.hasFallen) {
        triggerFirstFall(id);
        return;
      }
      onActivate();
    },
    [gravityEnabled, triggerFirstFall]
  );

  const resetAll = useCallback(() => {
    const fresh = clearButtonGravityStates(window.localStorage);
    physicsRef.current = {};
    setPhysicsMap({});
    setStates(fresh);
  }, []);

  useEffect(() => {
    const win = window as Window & { __resetGravityButtons?: () => void };
    win.__resetGravityButtons = resetAll;
    return () => {
      delete win.__resetGravityButtons;
    };
  }, [resetAll]);

  const handleOverlayPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: GravityButtonId
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const entry = physicsRef.current[id];
    if (!entry) return;

    e.currentTarget.setPointerCapture(e.pointerId);

    const longPressTimer = window.setTimeout(() => {
      if (
        dragSessionRef.current &&
        dragSessionRef.current.id === id &&
        !dragSessionRef.current.activated
      ) {
        dragSessionRef.current.activated = true;
        const cur = physicsRef.current[id];
        if (!cur) return;
        const nextMap = {
          ...physicsRef.current,
          [id]: {
            ...cur,
            mode: 'dragging' as const,
            body: { ...cur.body, angle: 0, vx: 0, vy: 0, settled: false },
          },
        };
        physicsRef.current = nextMap;
        setPhysicsMap(nextMap);
      }
    }, 200);

    dragSessionRef.current = {
      id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startObjX: entry.body.x,
      startObjY: entry.body.y,
      activated: false,
      longPressTimer,
    };
  };

  const handleOverlayPointerMove = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: GravityButtonId
  ) => {
    const session = dragSessionRef.current;
    if (!session || session.id !== id || session.pointerId !== e.pointerId) return;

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

    const entry = physicsRef.current[id];
    if (!entry) return;
    const metrics = getStageMetrics(entry.height);
    if (!metrics) return;

    const home = getSlotRectInStage(id);
    const nextX = Math.max(
      4,
      Math.min(metrics.width - entry.width - 4, session.startObjX + dx)
    );
    const nextY = Math.max(
      4,
      Math.min(metrics.height - entry.height - 8, session.startObjY + dy)
    );

    const hoveringSnap = home
      ? isWithinSnapRadius(
          { x: nextX + entry.width / 2, y: nextY + entry.height / 2 },
          { x: home.x + home.width / 2, y: home.y + home.height / 2 },
          computeButtonSnapRadius(home.width)
        )
      : false;

    const dragEntry: ActiveButtonPhysics = {
      ...entry,
      mode: 'dragging',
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
    const nextMap = { ...physicsRef.current, [id]: dragEntry };
    physicsRef.current = nextMap;
    setPhysicsMap(nextMap);
  };

  const finishOverlayPointer = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: GravityButtonId
  ) => {
    const session = dragSessionRef.current;
    if (!session || session.id !== id || session.pointerId !== e.pointerId) return;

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
      // Subsequent quick click on a fallen button executes normal navigation
      slotsRef.current[id]?.onActivate();
      return;
    }

    const currentEntry = physicsRef.current[id];
    if (!currentEntry) return;
    const home = getSlotRectInStage(id);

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
        },
        computeButtonSnapRadius(home.width)
      );

    if (withinSnap) {
      clearReactionBubble(id);
      setSnappedId(id);
      window.setTimeout(() => {
        setSnappedId((cur) => (cur === id ? null : cur));
      }, 380);

      const nextMap = { ...physicsRef.current };
      delete nextMap[id];
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);

      updateButtonState(id, {
        hasFallen: true,
        position: 'home',
      });
    } else {
      const meta = GRAVITY_BUTTON_META[id];
      const metrics = getStageMetrics(currentEntry.height);
      const viewportWidth = metrics?.width ?? window.innerWidth;
      const baseFloorY =
        metrics?.floorY ??
        computeFloorTargetY({
          viewportBottomInStage: window.innerHeight,
          buttonHeight: currentEntry.height,
        });
      const occupiedRects = getOccupiedLandingRects(id, physicsRef.current);
      const target = resolveNonOverlappingLandingSlot({
        preferredX: currentEntry.body.x,
        width: currentEntry.width,
        height: currentEntry.height,
        viewportWidth,
        baseFloorY,
        occupiedRects,
      });

      const dropEntry: ActiveButtonPhysics = {
        ...currentEntry,
        mode: 'falling',
        targetX: target.x,
        targetY: target.y,
        hoveringSnap: false,
        body: {
          ...currentEntry.body,
          vx: (target.x - currentEntry.body.x) * 3,
          vy: 20,
          vAngle: meta.defaultTilt >= 0 ? 42 : -42,
          settled: false,
        },
      };
      const nextMap = { ...physicsRef.current, [id]: dropEntry };
      physicsRef.current = nextMap;
      setPhysicsMap(nextMap);
    }
  };

  const hasAnyFallen = GRAVITY_BUTTON_IDS.some((id) => states[id].hasFallen);

  return (
    <GravityButtonsContext.Provider
      value={{
        gravityEnabled,
        states,
        physicsMap,
        bubbles,
        snappedId,
        hasAnyFallen,
        registerSlot,
        handleHomeButtonClick,
        resetAll,
      }}
    >
      {children}

      {/* Root-level document overlay for falling / dragging / floor-settled buttons on Home */}
      {gravityEnabled && (
        <div
          className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
          aria-live="off"
        >
          {GRAVITY_BUTTON_IDS.map((id) => {
            const entry = physicsMap[id];
            const slot = slotsRef.current[id];
            if (!entry || !slot) return null;

            const isDragging = entry.mode === 'dragging';
            const meta = GRAVITY_BUTTON_META[id];
            const label = slot.ariaLabel || meta.label;

            return (
              <button
                key={`phys-${id}`}
                type="button"
                data-testid={`gravity-btn-${id}`}
                data-gravity-id={id}
                data-mode={entry.mode}
                onPointerDown={(e) => handleOverlayPointerDown(e, id)}
                onPointerMove={(e) => handleOverlayPointerMove(e, id)}
                onPointerUp={(e) => finishOverlayPointer(e, id)}
                onPointerCancel={(e) => finishOverlayPointer(e, id)}
                aria-label={label}
                style={{
                  left: `${entry.body.x}px`,
                  top: `${entry.body.y}px`,
                  minWidth: `${entry.width}px`,
                  height: `${entry.height}px`,
                  transform: `rotate(${entry.body.angle.toFixed(1)}deg)${
                    isDragging ? ' scale(1.05)' : ''
                  }`,
                  touchAction: 'none',
                }}
                className={`pointer-events-auto absolute select-none ${slot.className} ${
                  slot.detachedClassName ?? ''
                } ${
                  isDragging
                    ? 'z-50 cursor-grabbing ring-2 ring-[#2563EB] shadow-[5px_5px_0px_0px_#2563EB]'
                    : 'z-40 cursor-grab'
                }`}
              >
                {slot.renderContent()}
              </button>
            );
          })}
        </div>
      )}
    </GravityButtonsContext.Provider>
  );
};
