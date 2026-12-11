import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterProjects, type AppPage } from '../utils/portfolioLogic';
import { PixelImageFrame } from '../components/PixelImageFrame';
import { PixelFolderSprite } from '../components/PixelSprites';

interface ProjectsPageProps {
  onNavigate: (route: AppPage) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const visibleProjects = filterProjects(PORTFOLIO_PROJECTS, selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-28">
      {/* Return & Heading */}
      <div className="mb-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-3">
          <PixelFolderSprite className="w-7 h-7 shrink-0" />
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
            Selected Projects
          </h1>
        </div>
        <p className="mt-3 text-base text-[#525A55] dark:text-[#B4BEB8] max-w-2xl leading-relaxed">
          Five product design engagements across fintech trading systems, SaaS store builders, consumer super apps, peer marketplaces, and climate logistics.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#181C1A]/15 dark:border-[#F1F4F2]/15"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`font-pixel px-3.5 py-2 text-xs font-normal border-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                active
                  ? 'bg-[#141816] text-white border-[#141816] dark:bg-[#F1F4F2] dark:text-[#0E1113] dark:border-[#F1F4F2]'
                  : 'bg-white dark:bg-[#161B1F] text-[#525A55] dark:text-[#B4BEB8] border-[#181C1A]/25 dark:border-[#333E47] hover:border-[#181C1A] dark:hover:border-[#60A5FA]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects List / Grid */}
      {visibleProjects.length === 0 ? (
        <div className="mt-10 p-10 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] text-center">
          <p className="font-display font-semibold text-lg text-[#141816] dark:text-[#F1F4F2]">
            No projects match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="font-pixel mt-4 px-4 py-2 text-xs font-normal bg-[#2563EB] text-white border-2 border-[#181C1A] cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProjects.map((project, idx) => {
            const isLead = selectedCategory === 'All' && idx === 0;
            return (
              <article
                key={project.id}
                className={`bg-[#FFFFFF] dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm flex flex-col ${
                  isLead ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-stretch' : ''
                }`}
              >
                <div className={isLead ? 'md:col-span-7 p-4 sm:p-5' : 'p-4 sm:p-5'}>
                  <PixelImageFrame
                    src={project.previewImage}
                    alt={project.previewAlt}
                    aspectClass="aspect-[4/3]"
                    fallbackTitle={`${project.index} — ${project.name}`}
                    fallbackSubtitle={project.category}
                  />
                </div>

                <div
                  className={`p-5 sm:p-7 flex flex-col justify-between ${
                    isLead
                      ? 'md:col-span-5 md:border-l-2 border-t-2 md:border-t-0 border-[#181C1A]/15 dark:border-[#333E47]'
                      : 'pt-2 flex-1'
                  }`}
                >
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
                      <span className="tabular-nums font-semibold text-[#141816] dark:text-[#F1F4F2]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      {project.confidential && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#B45309] dark:text-[#FBBF24]">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            <span>Confidential</span>
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-display font-bold text-2xl text-[#141816] dark:text-[#F1F4F2]">
                      {project.name}
                    </h2>

                    <p className="mt-3 text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                      {project.role} · {project.platform}
                    </p>

                    {isLead && (
                      <ul className="mt-5 pt-4 border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15 space-y-1.5 text-xs text-[#141816]/85 dark:text-[#CBD5E1]">
                        {project.deliverables.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-[#525A55] dark:text-[#9CA6A0] truncate">
                      {project.deliverables.slice(0, 2).join(' / ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'case-study', slug: project.slug })}
                      aria-label={`View ${project.name} case study`}
                      className="font-pixel inline-flex items-center gap-2 px-4 py-2 text-xs font-normal text-white bg-[#2563EB] hover:bg-[#1D4ED8] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
