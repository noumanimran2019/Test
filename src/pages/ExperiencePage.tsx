import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import type { AppPage } from '../utils/portfolioLogic';
import { PixelBriefcaseSprite } from '../components/PixelSprites';

interface ExperiencePageProps {
  onNavigate: (route: AppPage) => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState(EXPERIENCE_DATA[0].id);
  const activeEntry =
    EXPERIENCE_DATA.find((entry) => entry.id === activeId) ?? EXPERIENCE_DATA[0];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-28">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <header className="pb-8 border-b-2 border-[#181C1A] dark:border-[#333E47]">
        <div className="inline-flex items-center gap-2">
          <PixelBriefcaseSprite className="w-5 h-5 shrink-0" />
          <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
            Career Progression · 4+ Years Experience
          </p>
        </div>
        <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
          Experience &amp; Milestones
        </h1>
        <p className="mt-3 text-base text-[#525A55] dark:text-[#B4BEB8] max-w-2xl leading-relaxed">
          An interactive progression across fintech systems, SaaS storefronts, consumer mobile apps, and independent product consulting.
        </p>
      </header>

      {/* Honest Editable Note */}
      <div className="mt-6 p-4 bg-[#EAEAE4]/80 dark:bg-[#161B1F] border border-[#181C1A]/25 dark:border-[#333E47] flex items-start gap-3">
        <Info className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
          Employer names and exact date ranges marked as editable can be updated directly in{' '}
          <span className="font-mono text-[#141816] dark:text-[#F1F4F2]">src/data/portfolioData.ts</span>{' '}
          without altering any layout components.
        </p>
      </div>

      {/* Interactive Pixel-Stepped Timeline */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Progression Rail */}
        <div
          role="tablist"
          aria-label="Career milestones"
          className="lg:col-span-5 space-y-3"
        >
          {EXPERIENCE_DATA.map((entry) => {
            const selected = entry.id === activeEntry.id;
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(entry.id)}
                className={`w-full text-left p-5 border-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  selected
                    ? 'bg-[#FFFFFF] dark:bg-[#161B1F] border-[#181C1A] dark:border-[#60A5FA] pixel-card-sm'
                    : 'bg-[#F4F4F0] dark:bg-[#121619] border-[#181C1A]/20 dark:border-[#2B343B] hover:border-[#181C1A]/60 dark:hover:border-[#475569]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                    Stage {entry.order}
                  </span>
                  <span className="font-mono text-[11px] text-[#525A55] dark:text-[#9CA6A0]">
                    {entry.period}
                  </span>
                </div>
                <h2 className="mt-1.5 font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                  {entry.role}
                </h2>
                <p className="mt-1 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  {entry.organization}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Milestone Detail Panel */}
        <div
          role="tabpanel"
          className="lg:col-span-7 p-6 sm:p-8 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#181C1A]/15 dark:border-[#F1F4F2]/15">
            <span className="font-mono text-xs text-[#059669] dark:text-[#34D399]">
              {activeEntry.focus}
            </span>
            <span className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
              {activeEntry.period}
            </span>
          </div>

          <h2 className="mt-4 font-display font-bold text-2xl text-[#141816] dark:text-[#F1F4F2]">
            {activeEntry.role}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#525A55] dark:text-[#9CA6A0]">
            {activeEntry.organization}
          </p>

          <p className="mt-5 text-base text-[#141816]/90 dark:text-[#E2E8F0] leading-relaxed">
            {activeEntry.summary}
          </p>

          <div className="mt-6 pt-5 border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15">
            <h3 className="font-mono text-xs font-semibold text-[#525A55] dark:text-[#9CA6A0] mb-3">
              Key Contributions
            </h3>
            <ul className="space-y-2.5">
              {activeEntry.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#141816]/90 dark:text-[#E2E8F0] leading-relaxed"
                >
                  <span
                    className="inline-block w-2 h-2 bg-[#2563EB] dark:bg-[#34D399] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="font-pixel inline-flex items-center gap-2 text-xs font-normal text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              <span>Inspect Related Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="font-pixel px-4 py-2 text-xs font-normal text-white bg-[#141816] dark:bg-[#F1F4F2] dark:text-[#0E1113] border-2 border-[#181C1A] cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
