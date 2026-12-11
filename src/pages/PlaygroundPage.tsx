import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Moon,
  RefreshCw,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DESIGN_INSPIRATION_PROMPTS } from '../data/portfolioData';
import {
  formatPixelClock,
  getVoxelMaterialByClicks,
  pickNextInspirationIndex,
  type AppPage,
} from '../utils/portfolioLogic';
import {
  InteractiveVoxelBlock,
  PixelCompanionSprite,
  PixelStarSprite,
} from '../components/PixelSprites';
import { playRetroBlip } from '../utils/retroSound';

interface PlaygroundPageProps {
  theme: 'light' | 'dark';
  onToggleTheme: (nextTheme: 'light' | 'dark') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (route: AppPage) => void;
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onNavigate,
}) => {
  // 1. Pixel Clock State
  const [now, setNow] = useState<Date>(() => new Date());
  const [use24Hour, setUse24Hour] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const clock = formatPixelClock(now, use24Hour);

  // 2. Random Design Inspiration State
  const [promptIndex, setPromptIndex] = useState(0);
  const currentPrompt = DESIGN_INSPIRATION_PROMPTS[promptIndex];

  const handleDrawPrompt = () => {
    playRetroBlip(soundEnabled, 'pop');
    setPromptIndex((prev) =>
      pickNextInspirationIndex(DESIGN_INSPIRATION_PROMPTS.length, prev)
    );
  };

  // 3. Interactive Voxel Block State
  const [blockClicks, setBlockClicks] = useState(0);
  const blockMaterial = getVoxelMaterialByClicks(blockClicks);

  const handleCycleBlock = () => {
    playRetroBlip(soundEnabled, 'click');
    setBlockClicks((prev) => prev + 1);
  };

  // 4. Pixel Character Mood State
  const [mood, setMood] = useState<'focus' | 'sketch' | 'coffee'>('focus');

  const moodMessages: Record<'focus' | 'sketch' | 'coffee', string> = {
    focus: 'Auditing user flows and tightening layout spacing.',
    sketch: 'Exploring low-fi wireframes in the pixel notebook.',
    coffee: 'Stepping back for espresso and fresh perspective.',
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <header className="pb-8 border-b-2 border-[#181C1A] dark:border-[#333E47] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-[#059669] dark:text-[#34D399]">
            Interactive Lab · Mini Gadgets
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
            Pixel Playground
          </h1>
          <p className="mt-2 text-base text-[#525A55] dark:text-[#B4BEB8] max-w-2xl leading-relaxed">
            A small collection of working retro gadgets to explore—lightweight, responsive, and built with pure front-end craft.
          </p>
        </div>
      </header>

      {/* Gadgets Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {/* Gadget 1: Pixel Clock */}
        <section
          aria-labelledby="gadget-clock"
          className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 id="gadget-clock" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                Pixel Clock
              </h2>
              <span className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
                {clock.dateLabel}
              </span>
            </div>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Live local studio time
            </p>

            <div className="mt-5 p-5 bg-[#141816] dark:bg-[#0B0E10] border-2 border-[#181C1A] dark:border-[#2B343B] text-[#F1F4F2] flex items-baseline justify-between">
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-wider tabular-nums">
                <span>{clock.hours}</span>
                <span>:</span>
                <span>{clock.minutes}</span>
                <span className="text-lg text-[#34D399] ml-1">{clock.seconds}</span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                {clock.period}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
              Format
            </span>
            <button
              type="button"
              onClick={() => {
                playRetroBlip(soundEnabled, 'click');
                setUse24Hour((prev) => !prev);
              }}
              className="font-pixel px-3.5 py-1.5 text-xs font-normal bg-[#F4F4F0] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A] dark:border-[#3A464E] cursor-pointer hover:bg-[#EAEAE4] dark:hover:bg-[#273037]"
            >
              {use24Hour ? 'Switch to 12H' : 'Switch to 24H'}
            </button>
          </div>
        </section>

        {/* Gadget 2: Theme Switcher */}
        <section
          aria-labelledby="gadget-theme"
          className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col justify-between"
        >
          <div>
            <h2 id="gadget-theme" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
              Theme Switcher
            </h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Toggle between two complementary palettes across every page
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playRetroBlip(soundEnabled, 'click');
                  onToggleTheme('light');
                }}
                aria-pressed={theme === 'light'}
                className={`p-4 border-2 text-left transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#F4F4F0] border-[#2563EB] text-[#141816]'
                    : 'bg-[#F4F4F0]/50 dark:bg-[#1E252A] border-[#181C1A]/25 dark:border-[#333E47] text-[#525A55] dark:text-[#B4BEB8]'
                }`}
              >
                <Sun className="w-5 h-5 mb-2 text-[#D97706]" aria-hidden="true" />
                <p className="font-display font-semibold text-sm">Studio Daylight</p>
                <p className="text-[11px] opacity-80 mt-0.5">Warm drafting paper</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  playRetroBlip(soundEnabled, 'click');
                  onToggleTheme('dark');
                }}
                aria-pressed={theme === 'dark'}
                className={`p-4 border-2 text-left transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#0E1113] border-[#34D399] text-[#F1F4F2]'
                    : 'bg-[#F4F4F0]/50 dark:bg-[#1E252A] border-[#181C1A]/25 dark:border-[#333E47] text-[#525A55] dark:text-[#B4BEB8]'
                }`}
              >
                <Moon className="w-5 h-5 mb-2 text-[#60A5FA]" aria-hidden="true" />
                <p className="font-display font-semibold text-sm">Midnight Cartridge</p>
                <p className="text-[11px] opacity-80 mt-0.5">Deep obsidian ink</p>
              </button>
            </div>
          </div>

          <p className="mt-5 font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Active theme: {theme === 'light' ? 'Studio Daylight' : 'Midnight Cartridge'}
          </p>
        </section>

        {/* Gadget 3: Sound Toggle */}
        <section
          aria-labelledby="gadget-sound"
          className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 id="gadget-sound" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                Retro Audio Cues
              </h2>
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#525A55] dark:text-[#9CA6A0]" aria-hidden="true" />
              )}
            </div>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Muted by default. Uses subtle Web Audio blips for gadget interactions.
            </p>

            <div className="mt-5 p-4 bg-[#F4F4F0] dark:bg-[#1E252A] border border-[#181C1A]/20 dark:border-[#3A464E]">
              <p className="font-mono text-xs text-[#141816] dark:text-[#F1F4F2]">
                Audio status: {soundEnabled ? 'Enabled' : 'Muted'}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className={`font-pixel px-4 py-2 text-xs font-normal border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer ${
                soundEnabled
                  ? 'bg-[#059669] text-white'
                  : 'bg-[#141816] text-white dark:bg-[#F1F4F2] dark:text-[#0E1113]'
              }`}
            >
              {soundEnabled ? 'Mute Audio' : 'Enable 8-Bit Audio'}
            </button>

            <button
              type="button"
              disabled={!soundEnabled}
              onClick={() => playRetroBlip(soundEnabled, 'chime')}
              className="font-pixel px-3.5 py-2 text-xs font-normal border-2 border-[#181C1A]/30 dark:border-[#3A464E] text-[#141816] dark:text-[#F1F4F2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Test Chime
            </button>
          </div>
        </section>

        {/* Gadget 4: Random Design Inspiration */}
        <section
          aria-labelledby="gadget-inspiration"
          className="md:col-span-2 p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 id="gadget-inspiration" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                Random Design Inspiration
              </h2>
              <PixelStarSprite className="w-5 h-5" />
            </div>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Practical product design prompts and heuristics from day-to-day craft
            </p>

            <div className="mt-5 p-5 bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A]/25 dark:border-[#3A464E]">
              <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
                {currentPrompt.discipline}
              </p>
              <h3 className="mt-1.5 font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
                {currentPrompt.title}
              </h3>
              <p className="mt-2 text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                {currentPrompt.thought}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0] tabular-nums">
              Prompt {promptIndex + 1} of {DESIGN_INSPIRATION_PROMPTS.length}
            </span>
            <button
              type="button"
              onClick={handleDrawPrompt}
              className="font-pixel inline-flex items-center gap-2 px-4 py-2 text-xs font-normal text-white bg-[#2563EB] hover:bg-[#1D4ED8] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Draw Inspiration</span>
            </button>
          </div>
        </section>

        {/* Gadget 5: Interactive Voxel Block */}
        <section
          aria-labelledby="gadget-voxel"
          className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col justify-between"
        >
          <div>
            <h2 id="gadget-voxel" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
              Interactive Voxel Block
            </h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Click the block to cycle studio material textures
            </p>
          </div>

          <div className="my-5 flex items-center gap-5">
            <InteractiveVoxelBlock
              material={blockMaterial}
              onActivate={handleCycleBlock}
              clicks={blockClicks}
            />
            <div>
              <p className="font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
                {blockMaterial.name}
              </p>
              <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
                {blockMaterial.caption}
              </p>
              <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] mt-3 tabular-nums">
                Taps: {blockClicks}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Tip: Hover or press the cube to shift layers.
          </p>
        </section>

        {/* Gadget 6: Pixel Character Companion */}
        <section
          aria-labelledby="gadget-companion"
          className="md:col-span-2 lg:col-span-3 p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="p-3 bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#3A464E] shrink-0">
              <PixelCompanionSprite mood={mood} className="w-16 h-16" />
            </div>
            <div>
              <h2 id="gadget-companion" className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                Studio Companion
              </h2>
              <p className="text-sm text-[#525A55] dark:text-[#B4BEB8] mt-1">
                {moodMessages[mood]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {(['focus', 'sketch', 'coffee'] as const).map((nextMood) => {
              const active = mood === nextMood;
              const labels = {
                focus: 'Focus Mode',
                sketch: 'Wireframing',
                coffee: 'Coffee Break',
              };
              return (
                <button
                  key={nextMood}
                  type="button"
                  onClick={() => {
                    playRetroBlip(soundEnabled, 'click');
                    setMood(nextMood);
                  }}
                  aria-pressed={active}
                  className={`font-pixel px-3.5 py-2 text-xs font-normal border-2 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#141816] text-white border-[#141816] dark:bg-[#F1F4F2] dark:text-[#0E1113] dark:border-[#F1F4F2]'
                      : 'bg-[#F4F4F0] dark:bg-[#1E252A] text-[#525A55] dark:text-[#B4BEB8] border-[#181C1A]/25 dark:border-[#3A464E]'
                  }`}
                >
                  {labels[nextMood]}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
