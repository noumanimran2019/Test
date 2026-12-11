import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ABOUT_DATA, PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { AppPage } from '../utils/portfolioLogic';
import { PixelImageFrame } from '../components/PixelImageFrame';
import {
  PixelBadgeSprite,
  PixelStylusSprite,
  VoxelCubeSprite,
} from '../components/PixelSprites';

interface AboutPageProps {
  onNavigate: (route: AppPage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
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

      {/* Personal Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b-2 border-[#181C1A] dark:border-[#333E47]">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2">
            <PixelBadgeSprite className="w-5 h-5 shrink-0" />
            <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
              About {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.experienceYears}
            </p>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
            {ABOUT_DATA.headline}
          </h1>
          <div className="space-y-4 text-base text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
            {ABOUT_DATA.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="p-5 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm">
            <PixelImageFrame
              src={PORTFOLIO_PROFILE.profileImage}
              alt={PORTFOLIO_PROFILE.profileImageAlt}
              aspectClass="aspect-square"
              className="!bg-[#35321E]"
              fallbackTitle={PORTFOLIO_PROFILE.name}
            />
            <div className="mt-4 flex items-center justify-between text-xs text-[#525A55] dark:text-[#9CA6A0]">
              <span>{PORTFOLIO_PROFILE.title}</span>
              <PixelStylusSprite className="w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section aria-labelledby="about-philosophy" className="mt-14 space-y-6">
        <h2 id="about-philosophy" className="font-display font-bold text-2xl text-[#141816] dark:text-[#F1F4F2]">
          Design Philosophy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_DATA.philosophy.map((item) => (
            <div
              key={item.index}
              className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]"
            >
              <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                {item.index}
              </span>
              <h3 className="mt-2 font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem-Solving Approach */}
      <section aria-labelledby="about-approach" className="mt-14 space-y-6">
        <div className="flex items-center gap-3">
          <VoxelCubeSprite className="w-7 h-7" />
          <h2 id="about-approach" className="font-display font-bold text-2xl text-[#141816] dark:text-[#F1F4F2]">
            How I Solve Product Problems
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_DATA.problemSolvingSteps.map((stage) => (
            <div
              key={stage.step}
              className="p-5 bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs text-[#059669] dark:text-[#34D399] tabular-nums">
                  Stage {stage.step}
                </p>
                <h3 className="mt-2 font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Areas of Expertise & Tools */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 p-6 sm:p-7 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]">
          <h2 className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            Areas of Expertise
          </h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
            Core capabilities across product discovery and execution
          </p>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ABOUT_DATA.focusAreas.map((area, idx) => (
              <li
                key={area}
                className="py-2.5 px-3 bg-[#F4F4F0] dark:bg-[#1E252A] border border-[#181C1A]/20 dark:border-[#3A464E] text-sm font-medium text-[#141816] dark:text-[#F1F4F2] flex items-center justify-between gap-2"
              >
                <span>{area}</span>
                <span className="font-mono text-[11px] text-[#525A55] dark:text-[#9CA6A0] tabular-nums">
                  0{idx + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 p-6 sm:p-7 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]">
          <h2 className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            Studio Toolkit
          </h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
            Everyday tools for design, prototyping, and engineering alignment
          </p>
          <div className="mt-5 divide-y divide-[#181C1A]/15 dark:divide-[#F1F4F2]/15">
            {ABOUT_DATA.tools.map((tool) => (
              <div key={tool.name} className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#141816] dark:text-[#F1F4F2]">
                  {tool.name}
                </span>
                <span className="text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
                  {tool.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-14 p-6 sm:p-8 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            Want to see these principles in action?
          </h2>
          <p className="text-sm text-[#525A55] dark:text-[#B4BEB8] mt-1">
            Browse selected case studies or check my career timeline.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className="font-pixel inline-flex items-center gap-2 px-5 py-2.5 text-xs font-normal text-white bg-[#2563EB] border-2 border-[#181C1A] pixel-btn-shadow cursor-pointer whitespace-nowrap"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'experience' })}
            className="font-pixel px-4 py-2.5 text-xs font-normal text-[#141816] dark:text-[#F1F4F2] bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#3A464E] cursor-pointer whitespace-nowrap"
          >
            View Experience
          </button>
        </div>
      </div>
    </div>
  );
};
