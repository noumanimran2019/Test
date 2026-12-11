import React from 'react';
import { Moon, RefreshCw, Sun, Volume2, VolumeX } from 'lucide-react';
import { DESIGN_INSPIRATION_PROMPTS } from '../data/portfolioData';
import { formatPixelClock, type VoxelBlockMaterial } from '../utils/portfolioLogic';
import {
  InteractiveVoxelBlock,
  PixelCompanionSprite,
  PixelStarSprite,
} from './PixelSprites';

export const ClockWidgetPanel: React.FC<{
  now: Date;
  use24Hour: boolean;
  onToggleFormat: () => void;
}> = ({ now, use24Hour, onToggleFormat }) => {
  const clock = formatPixelClock(now, use24Hour);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
        <span>Live local studio time</span>
        <span>{clock.dateLabel}</span>
      </div>

      <div className="p-4 bg-[#141816] dark:bg-[#0B0E10] border-2 border-[#181C1A] dark:border-[#2B343B] text-[#F1F4F2] flex items-baseline justify-between">
        <div
          data-testid="dock-clock-readout"
          className="font-mono text-3xl font-semibold tracking-wider tabular-nums"
        >
          <span>{clock.hours}</span>
          <span>:</span>
          <span>{clock.minutes}</span>
          <span className="text-base text-[#34D399] ml-1">{clock.seconds}</span>
        </div>
        <span className="font-mono text-xs font-semibold text-[#60A5FA]">
          {clock.period}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Time Format</span>
        <button
          type="button"
          onClick={onToggleFormat}
          className="font-pixel px-3.5 py-2 text-xs font-normal bg-[#F4F4F0] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A] dark:border-[#3A464E] cursor-pointer hover:bg-[#EAEAE4] dark:hover:bg-[#273037] whitespace-nowrap"
        >
          {use24Hour ? 'Switch to 12H' : 'Switch to 24H'}
        </button>
      </div>
    </div>
  );
};

export const ThemeWidgetPanel: React.FC<{
  theme: 'light' | 'dark';
  onSelectTheme: (nextTheme: 'light' | 'dark') => void;
}> = ({ theme, onSelectTheme }) => {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
        Toggle between two complementary palettes across every page.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelectTheme('light')}
          aria-pressed={theme === 'light'}
          className={`p-3.5 border-2 text-left transition-colors cursor-pointer ${
            theme === 'light'
              ? 'bg-[#F4F4F0] border-[#2563EB] text-[#141816]'
              : 'bg-[#F4F4F0]/50 dark:bg-[#1E252A] border-[#181C1A]/25 dark:border-[#333E47] text-[#525A55] dark:text-[#B4BEB8]'
          }`}
        >
          <Sun className="w-4 h-4 mb-2 text-[#D97706]" aria-hidden="true" />
          <p className="font-display font-semibold text-sm">Studio Daylight</p>
          <p className="text-[11px] opacity-80 mt-0.5">Warm paper</p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTheme('dark')}
          aria-pressed={theme === 'dark'}
          className={`p-3.5 border-2 text-left transition-colors cursor-pointer ${
            theme === 'dark'
              ? 'bg-[#0E1113] border-[#34D399] text-[#F1F4F2]'
              : 'bg-[#F4F4F0]/50 dark:bg-[#1E252A] border-[#181C1A]/25 dark:border-[#333E47] text-[#525A55] dark:text-[#B4BEB8]'
          }`}
        >
          <Moon className="w-4 h-4 mb-2 text-[#60A5FA]" aria-hidden="true" />
          <p className="font-display font-semibold text-sm">Midnight Cartridge</p>
          <p className="text-[11px] opacity-80 mt-0.5">Deep obsidian</p>
        </button>
      </div>

      <p className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
        Active theme: {theme === 'light' ? 'Studio Daylight' : 'Midnight Cartridge'}
      </p>
    </div>
  );
};

export const InspirationWidgetPanel: React.FC<{
  promptIndex: number;
  onDrawPrompt: () => void;
}> = ({ promptIndex, onDrawPrompt }) => {
  const currentPrompt = DESIGN_INSPIRATION_PROMPTS[promptIndex];

  return (
    <div className="space-y-4">
      <div className="p-4 bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A]/25 dark:border-[#3A464E]">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
            {currentPrompt.discipline}
          </p>
          <PixelStarSprite className="w-4 h-4 shrink-0" />
        </div>
        <h3 className="mt-1.5 font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
          {currentPrompt.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
          {currentPrompt.thought}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0] tabular-nums">
          Prompt {promptIndex + 1} of {DESIGN_INSPIRATION_PROMPTS.length}
        </span>
        <button
          type="button"
          onClick={onDrawPrompt}
          className="font-pixel inline-flex items-center gap-2 px-3.5 py-2 text-xs font-normal text-white bg-[#2563EB] hover:bg-[#1D4ED8] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Draw Inspiration</span>
        </button>
      </div>
    </div>
  );
};

export const VoxelWidgetPanel: React.FC<{
  material: VoxelBlockMaterial;
  clicks: number;
  onCycle: () => void;
}> = ({ material, clicks, onCycle }) => {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
        Click the block to cycle studio material textures.
      </p>

      <div className="flex items-center gap-4">
        <InteractiveVoxelBlock
          material={material}
          onActivate={onCycle}
          clicks={clicks}
        />
        <div>
          <p className="font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
            {material.name}
          </p>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
            {material.caption}
          </p>
          <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] mt-3 tabular-nums">
            Taps: {clicks}
          </p>
        </div>
      </div>
    </div>
  );
};

export const CompanionWidgetPanel: React.FC<{
  mood: 'focus' | 'sketch' | 'coffee';
  onChangeMood: (nextMood: 'focus' | 'sketch' | 'coffee') => void;
}> = ({ mood, onChangeMood }) => {
  const moodMessages: Record<'focus' | 'sketch' | 'coffee', string> = {
    focus: 'Auditing user flows and tightening layout spacing.',
    sketch: 'Exploring low-fi wireframes in the pixel notebook.',
    coffee: 'Stepping back for espresso and fresh perspective.',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#3A464E] shrink-0">
          <PixelCompanionSprite mood={mood} className="w-14 h-14" />
        </div>
        <p className="text-xs sm:text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
          {moodMessages[mood]}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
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
              onClick={() => onChangeMood(nextMood)}
              aria-pressed={active}
              className={`font-pixel px-3 py-2 text-xs font-normal border-2 cursor-pointer whitespace-nowrap ${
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
    </div>
  );
};

export const SoundWidgetPanel: React.FC<{
  soundEnabled: boolean;
  onToggleSound: () => void;
  onTestChime: () => void;
}> = ({ soundEnabled, onToggleSound, onTestChime }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
          Muted by default. Subtle Web Audio blips for dock and UI cues.
        </p>
        {soundEnabled ? (
          <Volume2 className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="w-5 h-5 text-[#525A55] dark:text-[#9CA6A0] shrink-0" aria-hidden="true" />
        )}
      </div>

      <div className="p-3.5 bg-[#F4F4F0] dark:bg-[#1E252A] border border-[#181C1A]/20 dark:border-[#3A464E]">
        <p className="font-mono text-xs text-[#141816] dark:text-[#F1F4F2]">
          Audio status: {soundEnabled ? 'Enabled' : 'Muted'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className={`font-pixel px-4 py-2 text-xs font-normal border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer whitespace-nowrap ${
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
          onClick={onTestChime}
          className="font-pixel px-3.5 py-2 text-xs font-normal border-2 border-[#181C1A]/30 dark:border-[#3A464E] text-[#141816] dark:text-[#F1F4F2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
        >
          Test Chime
        </button>
      </div>
    </div>
  );
};
