import React from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { AppPage } from '../utils/portfolioLogic';

interface FooterProps {
  onNavigate: (route: AppPage) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t-2 border-[#181C1A] dark:border-[#2B343B] bg-[#FFFFFF] dark:bg-[#14181C] mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
            {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.experienceYears} · Copyright 2026
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#525A55] dark:text-[#9CA6A0]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'experience' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'playground' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            Playground
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
};
