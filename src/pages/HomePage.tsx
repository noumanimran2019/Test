import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { AppPage } from '../utils/portfolioLogic';
import { PixelMorphPortrait } from '../components/PixelMorphPortrait';
import {
  PixelCoffeeSprite,
  PixelCursorSprite,
  PixelMonitorSprite,
  PixelStarSprite,
  PixelStylusSprite,
  VoxelCubeSprite,
} from '../components/PixelSprites';

interface HomePageProps {
  onNavigate: (route: AppPage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-24 lg:pt-2 lg:pb-16 lg:flex-1 lg:min-h-0 lg:flex lg:items-center">
      {/* Minimal Split-Screen Hero */}
      <section aria-label="Introduction" className="relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Designer Identity & Primary Action */}
          <div className="lg:col-span-7 flex flex-col justify-center py-1">
            <div>
              {/* Availability status (clean unboxed text with crisp square pixel marker) */}
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#047857] dark:text-[#34D399] mb-4 lg:mb-[clamp(0.75rem,2dvh,1.25rem)]">
                <span
                  className="inline-block w-2.5 h-2.5 bg-[#059669] dark:bg-[#34D399]"
                  aria-hidden="true"
                />
                <span>{PORTFOLIO_PROFILE.availability}</span>
              </div>

              <h1 className="font-pixel font-normal text-[2.1rem] sm:text-5xl lg:text-[clamp(2.35rem,3.6vw,3.35rem)] leading-[1.1] tracking-normal text-[#141816] dark:text-[#F1F4F2] text-balance">
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-3 text-base sm:text-lg lg:text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.experienceYears} of experience
              </p>

              <p className="mt-4 lg:mt-[clamp(0.75rem,2dvh,1.25rem)] text-sm sm:text-base lg:text-[clamp(0.95rem,1.15vw,1.05rem)] leading-relaxed text-[#525A55] dark:text-[#B4BEB8] max-w-xl">
                {PORTFOLIO_PROFILE.intro}
              </p>

              {/* Single Clear Primary CTA + Quiet Secondary Links */}
              <div className="mt-6 lg:mt-[clamp(1.25rem,2.8dvh,2rem)] flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'projects' })}
                  className="font-pixel inline-flex items-center gap-2 px-4 sm:px-5 py-3 text-xs font-normal text-white bg-[#2563EB] hover:bg-[#1D4ED8] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="font-pixel inline-flex items-center px-1.5 py-2 text-xs font-normal text-[#141816] dark:text-[#F1F4F2] underline underline-offset-4 decoration-2 decoration-[#181C1A]/30 dark:decoration-[#F1F4F2]/30 hover:decoration-[#2563EB] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  About Me
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="font-pixel inline-flex items-center px-1.5 py-2 text-xs font-normal text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] underline underline-offset-4 decoration-2 decoration-[#181C1A]/20 dark:decoration-[#F1F4F2]/20 hover:decoration-[#2563EB] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="mt-8 lg:mt-[clamp(1.4rem,3dvh,2.5rem)] pt-5 lg:pt-[clamp(0.9rem,2dvh,1.5rem)] border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
                Connect
              </span>
              {PORTFOLIO_PROFILE.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noreferrer'}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#141816] dark:text-[#F1F4F2] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Preserved Pixel-Art Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative w-full max-w-[min(100%,410px,calc(100dvh-19rem))] mx-auto lg:mr-0 lg:ml-auto p-4 sm:p-5 lg:p-6 bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card">
              {/* Decorative pixel objects anchored in perimeter padding */}
              <div
                className="absolute -top-3.5 -left-2.5 sm:-top-5 sm:-left-5 animate-pixel-float pointer-events-none select-none"
                aria-hidden="true"
              >
                <VoxelCubeSprite
                  className="w-9 h-9 sm:w-11 sm:h-11"
                  topColor="#34D399"
                  leftColor="#10B981"
                  rightColor="#047857"
                />
              </div>

              <div
                className="hidden sm:block absolute -top-4 right-8 animate-pixel-float-alt pointer-events-none select-none"
                aria-hidden="true"
              >
                <PixelStarSprite className="w-6 h-6" />
              </div>

              <div
                className="hidden sm:block absolute top-10 -right-5 animate-pixel-float pointer-events-none select-none bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#333E47] p-1.5"
                aria-hidden="true"
              >
                <PixelCoffeeSprite className="w-7 h-7" />
              </div>

              <div
                className="absolute -bottom-3.5 -right-2.5 sm:-bottom-5 sm:-right-4 animate-pixel-float-alt pointer-events-none select-none"
                aria-hidden="true"
              >
                <VoxelCubeSprite
                  className="w-9 h-9 sm:w-10 sm:h-10"
                  topColor="#60A5FA"
                  leftColor="#3B82F6"
                  rightColor="#1D4ED8"
                />
              </div>

              <div
                className="hidden sm:block absolute bottom-16 -left-5 animate-pixel-float pointer-events-none select-none bg-[#F4F4F0] dark:bg-[#1E252A] border-2 border-[#181C1A] dark:border-[#333E47] p-1.5"
                aria-hidden="true"
              >
                <PixelStylusSprite className="w-6 h-6" />
              </div>

              <div
                className="hidden sm:block absolute -bottom-4 left-10 animate-pixel-float-alt pointer-events-none select-none"
                aria-hidden="true"
              >
                <PixelCursorSprite className="w-7 h-7" />
              </div>

              {/* Frame header bar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#181C1A]/15 dark:border-[#F1F4F2]/15">
                <div className="flex items-center gap-2">
                  <PixelMonitorSprite className="w-5 h-5" />
                  <span className="font-mono text-xs font-medium text-[#141816] dark:text-[#F1F4F2]">
                    Designer Workspace
                  </span>
                </div>
                <span className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  Portrait
                </span>
              </div>

              {/* Profile Picture Area: Original <-> Pixelated Glitch Loop */}
              <PixelMorphPortrait
                originalSrc={PORTFOLIO_PROFILE.profileImage}
                pixelSrc={PORTFOLIO_PROFILE.pixelProfileImage}
                alt={PORTFOLIO_PROFILE.profileImageAlt}
                aspectClass="aspect-square"
              />

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  {PORTFOLIO_PROFILE.profileCaption}
                </p>
                <PixelStarSprite className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
