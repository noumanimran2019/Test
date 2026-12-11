import React, { useEffect, useRef, useState } from 'react';
import {
  getGlitchIntensity,
  getNextMorphPhase,
  getPixelMorphGridSize,
  MORPH_HOLD_MS,
  MORPH_TRANSITION_MS,
  type MorphPhase,
} from '../utils/portfolioLogic';

interface PixelMorphPortraitProps {
  originalSrc: string;
  pixelSrc: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

const FRAME_BACKDROP = '#35321E';
const CANVAS_SIZE = 320;

export const PixelMorphPortrait: React.FC<PixelMorphPortraitProps> = ({
  originalSrc,
  pixelSrc,
  alt,
  aspectClass = 'aspect-square',
  className = '',
}) => {
  const [phase, setPhase] = useState<MorphPhase>('original');
  const [reducedMotion, setReducedMotion] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const origImgRef = useRef<HTMLImageElement | null>(null);
  const pixelImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  // Phase timer loop: Original (2s) -> Glitch/Pixelate -> Pixelated (2s) -> Glitch/Pixelate -> Original
  useEffect(() => {
    const delay =
      phase === 'original' || phase === 'pixelated' ? MORPH_HOLD_MS : MORPH_TRANSITION_MS;

    const timer = window.setTimeout(() => {
      setPhase((prev) => getNextMorphPhase(prev));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase]);

  // Canvas pixelation + horizontal scanline glitch renderer during active transition phases
  useEffect(() => {
    if (reducedMotion) return;
    if (phase !== 'to-pixelated' && phase !== 'to-original') return;

    const displayCanvas = canvasRef.current;
    if (!displayCanvas) return;
    const ctx = displayCanvas.getContext('2d');
    if (!ctx) return;

    if (!offscreenCanvasRef.current) {
      offscreenCanvasRef.current = document.createElement('canvas');
    }
    const offscreen = offscreenCanvasRef.current;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    let frameId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / MORPH_TRANSITION_MS);

      const sourceImg =
        phase === 'to-pixelated' ? origImgRef.current : pixelImgRef.current;
      const targetImg =
        phase === 'to-pixelated' ? pixelImgRef.current : origImgRef.current;

      const activeImg = progress < 0.5 ? sourceImg : targetImg;
      const grid = getPixelMorphGridSize(progress);
      const glitch = getGlitchIntensity(progress);

      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = FRAME_BACKDROP;
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
        // Quantize to low-res offscreen grid, then scale up crisp nearest-neighbor
        offscreen.width = grid;
        offscreen.height = grid;
        offCtx.imageSmoothingEnabled = true;
        offCtx.fillStyle = FRAME_BACKDROP;
        offCtx.fillRect(0, 0, grid, grid);
        offCtx.drawImage(activeImg, 0, 0, grid, grid);

        ctx.drawImage(offscreen, 0, 0, CANVAS_SIZE, CANVAS_SIZE);

        // Apply stepped glitch scanline slices around midpoint
        if (glitch > 0.12) {
          const sliceCount = Math.max(2, Math.round(glitch * 6));
          for (let i = 0; i < sliceCount; i++) {
            const seed = Math.sin(elapsed * 0.09 + i * 17.3);
            const sliceY = Math.floor(((i + 0.5 + seed * 0.28) / sliceCount) * CANVAS_SIZE);
            const clampedY = Math.max(0, Math.min(CANVAS_SIZE - 24, sliceY));
            const sliceH = Math.max(10, Math.floor(14 + Math.abs(seed) * 20));
            const shiftX = Math.round(seed * glitch * 22);

            ctx.drawImage(
              offscreen,
              0,
              Math.floor((clampedY / CANVAS_SIZE) * grid),
              grid,
              Math.max(1, Math.ceil((sliceH / CANVAS_SIZE) * grid)),
              shiftX,
              clampedY,
              CANVAS_SIZE,
              sliceH
            );

            // Brief 8-bit chromatic strip accent along slice edge
            if (i % 2 === 0 && glitch > 0.35) {
              ctx.fillStyle =
                i % 4 === 0
                  ? `rgba(52, 211, 153, ${0.22 * glitch})`
                  : `rgba(96, 165, 250, ${0.24 * glitch})`;
              ctx.fillRect(0, clampedY, CANVAS_SIZE, 3);
            }
          }
        }
      }

      if (progress < 1) {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    frameId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(frameId);
  }, [phase, reducedMotion]);

  const isTransitioning = phase === 'to-pixelated' || phase === 'to-original';
  const showingPixelTarget = phase === 'pixelated';

  return (
    <div
      data-testid="hero-portrait-morph"
      data-phase={phase}
      className={`relative overflow-hidden border-2 border-[#181C1A] dark:border-[#333E47] bg-[#35321E] ${aspectClass} ${className}`}
    >
      {/* Original photograph (fav.png) */}
      <img
        ref={origImgRef}
        src={originalSrc}
        alt={alt}
        loading="eager"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${
          reducedMotion ? 'transition-opacity duration-500' : ''
        } ${!showingPixelTarget ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Pixelated blocky landscape portrait */}
      <img
        ref={pixelImgRef}
        src={pixelSrc}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${
          reducedMotion ? 'transition-opacity duration-500' : ''
        } ${showingPixelTarget ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Pixelation + Glitch transition canvas */}
      {!reducedMotion && isTransitioning && (
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ imageRendering: 'pixelated' }}
        />
      )}
    </div>
  );
};
