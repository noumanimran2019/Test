import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppPage } from '../utils/portfolioLogic';
import {
  PixelBadgeSprite,
  PixelBriefcaseSprite,
  PixelFolderSprite,
  PixelHomeSprite,
  PixelMailSprite,
} from './PixelSprites';

interface HeaderProps {
  currentRoute: AppPage;
  onNavigate: (route: AppPage) => void;
}

const NAV_ITEMS: {
  id: string;
  label: string;
  page: AppPage['page'];
  route: AppPage;
}[] = [
  { id: 'nav-home', label: 'Home', page: 'home', route: { page: 'home' } },
  { id: 'nav-projects', label: 'Projects', page: 'projects', route: { page: 'projects' } },
  { id: 'nav-about', label: 'About', page: 'about', route: { page: 'about' } },
  { id: 'nav-experience', label: 'Experience', page: 'experience', route: { page: 'experience' } },
  { id: 'nav-contact', label: 'Contact', page: 'contact', route: { page: 'contact' } },
];

const renderNavSprite = (page: AppPage['page']) => {
  switch (page) {
    case 'home':
      return <PixelHomeSprite className="w-4 h-4 shrink-0" />;
    case 'projects':
      return <PixelFolderSprite className="w-4 h-4 shrink-0" />;
    case 'about':
      return <PixelBadgeSprite className="w-4 h-4 shrink-0" />;
    case 'experience':
      return <PixelBriefcaseSprite className="w-4 h-4 shrink-0" />;
    case 'contact':
      return <PixelMailSprite className="w-4 h-4 shrink-0" />;
    default:
      return null;
  }
};

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (itemPage: AppPage['page']) => {
    if (itemPage === 'projects' && currentRoute.page === 'case-study') {
      return true;
    }
    return currentRoute.page === itemPage;
  };

  const handleSelect = (route: AppPage) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F4F0]/95 dark:bg-[#0E1113]/95 backdrop-blur-sm border-b-2 border-[#181C1A] dark:border-[#2B343B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect({ page: 'home' })}
          className="font-display font-bold text-lg tracking-tight text-[#141816] dark:text-[#F1F4F2] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          Nouman Imran
        </button>

        {/* Zone 2: 5 concise single-line nav links with 8-bit bitmap icons */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4 lg:gap-5">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.page);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative px-1.5 py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'text-[#141816] dark:text-[#F1F4F2] font-semibold'
                    : 'text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2]'
                }`}
              >
                {renderNavSprite(item.page)}
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#2563EB] dark:bg-[#34D399]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (View My CV) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="view-cv-btn"
            className="font-pixel hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-normal whitespace-nowrap shrink-0 border-2 border-[#181C1A] dark:border-[#3A464E] bg-[#141816] text-white dark:bg-[#F1F4F2] dark:text-[#0E1113] pixel-btn-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            View My CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border-2 border-[#181C1A] dark:border-[#3A464E] bg-white dark:bg-[#161B1F] text-[#141816] dark:text-[#F1F4F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-[#181C1A] dark:border-[#2B343B] bg-[#FFFFFF] dark:bg-[#161B1F] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.page);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 text-sm font-medium flex items-center justify-between cursor-pointer ${
                  active
                    ? 'bg-[#EAEAE4] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] font-semibold'
                    : 'text-[#525A55] dark:text-[#9CA6A0]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  {renderNavSprite(item.page)}
                  <span>{item.label}</span>
                </span>
                {active && (
                  <span className="w-2 h-2 bg-[#2563EB] dark:bg-[#34D399]" aria-hidden="true" />
                )}
              </button>
            );
          })}
          <div className="pt-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="font-pixel block w-full py-3 px-4 text-xs font-normal text-white bg-[#2563EB] border-2 border-[#181C1A] dark:border-[#3A464E] text-center cursor-pointer"
            >
              View My CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
