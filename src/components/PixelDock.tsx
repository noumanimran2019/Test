import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DESIGN_INSPIRATION_PROMPTS } from '../data/portfolioData';
import {
  getVoxelMaterialByClicks,
  pickNextInspirationIndex,
} from '../utils/portfolioLogic';
import { playRetroBlip } from '../utils/retroSound';
import {
  PixelClockSprite,
  PixelCompanionSprite,
  PixelSoundSprite,
  PixelStarSprite,
  PixelThemeSprite,
  VoxelCubeSprite,
} from './PixelSprites';
import {
  ClockWidgetPanel,
  CompanionWidgetPanel,
  InspirationWidgetPanel,
  SoundWidgetPanel,
  ThemeWidgetPanel,
  VoxelWidgetPanel,
} from './DockWidgets';

export type DockWidgetId =
  | 'clock'
  | 'theme'
  | 'inspiration'
  | 'voxel'
  | 'companion'
  | 'sound';

interface PixelDockProps {
  theme: 'light' | 'dark';
  onToggleTheme: (nextTheme: 'light' | 'dark') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const WIDGET_META: Record<
  DockWidgetId,
  { label: string; title: string }
> = {
  clock: { label: 'Clock', title: 'Pixel Clock' },
  theme: { label: 'Theme', title: 'Theme Switcher' },
  inspiration: { label: 'Inspire', title: 'Random Inspiration' },
  voxel: { label: 'Block', title: 'Voxel Material Block' },
  companion: { label: 'Buddy', title: 'Studio Companion' },
  sound: { label: 'Sound', title: 'Retro Audio Cues' },
};

export const PixelDock: React.FC<PixelDockProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}) => {
  const [activeWidget, setActiveWidget] = useState<DockWidgetId | null>(null);

  // Persistent widget states across navigation
  const [now, setNow] = useState<Date>(() => new Date());
  const [use24Hour, setUse24Hour] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);
  const [blockClicks, setBlockClicks] = useState(0);
  const [mood, setMood] = useState<'focus' | 'sketch' | 'coffee'>('focus');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeWidget) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveWidget(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWidget]);

  const blockMaterial = getVoxelMaterialByClicks(blockClicks);

  const toggleWidget = (id: DockWidgetId) => {
    playRetroBlip(soundEnabled, 'click');
    setActiveWidget((prev) => (prev === id ? null : id));
  };

  const renderDockIcon = (id: DockWidgetId, sizeClass = 'w-4 h-4') => {
    switch (id) {
      case 'clock':
        return <PixelClockSprite className={sizeClass} />;
      case 'theme':
        return <PixelThemeSprite dark={theme === 'dark'} className={sizeClass} />;
      case 'inspiration':
        return <PixelStarSprite className={sizeClass} />;
      case 'voxel':
        return (
          <VoxelCubeSprite
            className={sizeClass}
            topColor={blockMaterial.topColor}
            leftColor={blockMaterial.leftColor}
            rightColor={blockMaterial.rightColor}
          />
        );
      case 'companion':
        return <PixelCompanionSprite mood={mood} className={sizeClass} />;
      case 'sound':
        return <PixelSoundSprite muted={!soundEnabled} className={sizeClass} />;
    }
  };

  const dockIds: DockWidgetId[] = [
    'clock',
    'theme',
    'inspiration',
    'voxel',
    'companion',
    'sound',
  ];

  return (
    <>
      {/* Floating Pixel Widget Panel above Dock */}
      {activeWidget && (
        <div
          role="dialog"
          aria-label={WIDGET_META[activeWidget].title}
          data-testid="dock-panel"
          style={{
            bottom: 'calc(4.6rem + env(safe-area-inset-bottom, 0px))',
          }}
          className="fixed left-1/2 -translate-x-1/2 z-50 w-[min(390px,calc(100vw-1.5rem))] bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-card"
        >
          {/* Retro Window Title Bar */}
          <div className="px-3.5 py-2.5 bg-[#141816] dark:bg-[#0B0E10] text-[#F1F4F2] border-b-2 border-[#181C1A] dark:border-[#3A464E] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {renderDockIcon(activeWidget, 'w-4 h-4 shrink-0')}
              <span className="font-pixel text-xs font-normal tracking-wide truncate">
                {WIDGET_META[activeWidget].title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                playRetroBlip(soundEnabled, 'click');
                setActiveWidget(null);
              }}
              aria-label={`Close ${WIDGET_META[activeWidget].title}`}
              className="inline-flex items-center justify-center w-6 h-6 bg-[#273037] hover:bg-[#DC2626] text-[#F1F4F2] border border-[#3A464E] cursor-pointer transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Active Widget Body */}
          <div className="p-4 sm:p-5">
            {activeWidget === 'clock' && (
              <ClockWidgetPanel
                now={now}
                use24Hour={use24Hour}
                onToggleFormat={() => {
                  playRetroBlip(soundEnabled, 'click');
                  setUse24Hour((prev) => !prev);
                }}
              />
            )}

            {activeWidget === 'theme' && (
              <ThemeWidgetPanel
                theme={theme}
                onSelectTheme={(nextTheme) => {
                  playRetroBlip(soundEnabled, 'click');
                  onToggleTheme(nextTheme);
                }}
              />
            )}

            {activeWidget === 'inspiration' && (
              <InspirationWidgetPanel
                promptIndex={promptIndex}
                onDrawPrompt={() => {
                  playRetroBlip(soundEnabled, 'pop');
                  setPromptIndex((prev) =>
                    pickNextInspirationIndex(DESIGN_INSPIRATION_PROMPTS.length, prev)
                  );
                }}
              />
            )}

            {activeWidget === 'voxel' && (
              <VoxelWidgetPanel
                material={blockMaterial}
                clicks={blockClicks}
                onCycle={() => {
                  playRetroBlip(soundEnabled, 'click');
                  setBlockClicks((prev) => prev + 1);
                }}
              />
            )}

            {activeWidget === 'companion' && (
              <CompanionWidgetPanel
                mood={mood}
                onChangeMood={(nextMood) => {
                  playRetroBlip(soundEnabled, 'click');
                  setMood(nextMood);
                }}
              />
            )}

            {activeWidget === 'sound' && (
              <SoundWidgetPanel
                soundEnabled={soundEnabled}
                onToggleSound={onToggleSound}
                onTestChime={() => playRetroBlip(soundEnabled, 'chime')}
              />
            )}
          </div>
        </div>
      )}

      {/* Permanent Desktop-Style 8-Bit Bottom Dock */}
      <nav
        aria-label="Studio widget dock"
        data-testid="pixel-dock"
        style={{
          bottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))',
        }}
        className="fixed left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1rem)] bg-[#141816]/90 dark:bg-[#161B1F]/92 backdrop-blur-md border-2 border-[#181C1A] dark:border-[#3A464E] pixel-card-sm px-1.5 py-1"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {dockIds.map((id) => {
            const isOpen = activeWidget === id;
            const meta = WIDGET_META[id];
            return (
              <button
                key={id}
                type="button"
                data-testid={`dock-btn-${id}`}
                onClick={() => toggleWidget(id)}
                aria-expanded={isOpen}
                aria-label={`${meta.title} widget`}
                className={`group relative min-h-[44px] min-w-[48px] sm:min-w-[58px] px-2 py-1 flex flex-col items-center justify-center gap-0.5 border transition-transform duration-150 cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#60A5FA] ${
                  isOpen
                    ? 'bg-[#2563EB] text-white border-[#60A5FA] -translate-y-0.5'
                    : 'bg-[#1E252A]/85 hover:bg-[#273037] text-[#E2E8F0] border-[#333E47] hover:-translate-y-0.5'
                }`}
              >
                {renderDockIcon(id, 'w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0')}
                <span className="font-pixel text-[9px] sm:text-[10px] leading-none font-normal tracking-tight">
                  {meta.label}
                </span>
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1.5 right-1.5 h-0.5 bg-[#34D399]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
