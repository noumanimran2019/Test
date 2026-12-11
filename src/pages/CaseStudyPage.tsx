import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import {
  getAdjacentProjects,
  getProjectBySlug,
  type AppPage,
} from '../utils/portfolioLogic';
import { PixelImageFrame } from '../components/PixelImageFrame';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (route: AppPage) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ slug, onNavigate }) => {
  const project = getProjectBySlug(PORTFOLIO_PROJECTS, slug);
  const [selectedWireframeIdx, setSelectedWireframeIdx] = useState(0);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 text-center">
        <h1 className="font-display font-bold text-3xl text-[#141816] dark:text-[#F1F4F2]">
          Case Study Not Found
        </h1>
        <p className="mt-3 text-sm text-[#525A55] dark:text-[#B4BEB8]">
          The requested project could not be located.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'projects' })}
          className="font-pixel mt-6 px-5 py-2.5 text-xs font-normal text-white bg-[#2563EB] border-2 border-[#181C1A] pixel-btn-shadow cursor-pointer"
        >
          Return to Projects
        </button>
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(PORTFOLIO_PROJECTS, project.slug);
  const { caseStudy } = project;
  const activeWireframe =
    caseStudy.wireframes[selectedWireframeIdx] ?? caseStudy.wireframes[0];

  return (
    <article className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-28">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'projects' })}
          className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="text-xs font-mono text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] cursor-pointer"
        >
          Home
        </button>
      </div>

      {/* Header & Metadata */}
      <header className="pb-8 border-b-2 border-[#181C1A] dark:border-[#333E47]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
          <span className="font-semibold text-[#141816] dark:text-[#F1F4F2]">
            Project {project.index}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.platform}</span>
        </div>

        <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
          {project.name}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#525A55] dark:text-[#B4BEB8] max-w-3xl leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Key Specs Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#181C1A]/15 dark:border-[#F1F4F2]/15">
          <div>
            <p className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">My Role</p>
            <p className="mt-1 text-sm font-semibold text-[#141816] dark:text-[#F1F4F2]">
              {project.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">Timeline</p>
            <p className="mt-1 text-sm font-semibold text-[#141816] dark:text-[#F1F4F2]">
              {project.timeline}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">Deliverables</p>
            <p className="mt-1 text-sm font-medium text-[#141816] dark:text-[#F1F4F2]">
              {project.deliverables.join(' · ')}
            </p>
          </div>
        </div>
      </header>

      {/* Confidentiality Banner (for EUNX) */}
      {project.confidential && project.confidentialNote && (
        <div className="mt-8 p-5 bg-[#FEF3C7]/60 dark:bg-[#292012] border-2 border-[#B45309] dark:border-[#D97706] flex items-start gap-3">
          <Lock className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#92400E] dark:text-[#FDE68A]">
              Confidentiality Notice
            </p>
            <p className="text-sm text-[#78350F] dark:text-[#FDE68A]/90 mt-1">
              {project.confidentialNote}
            </p>
          </div>
        </div>
      )}

      {/* Hero Visual Showcase */}
      <div className="mt-8 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] p-4 sm:p-6 pixel-card">
        <PixelImageFrame
          src={project.previewImage}
          alt={project.previewAlt}
          aspectClass="aspect-[16/10]"
          fallbackTitle={project.name}
          fallbackSubtitle={project.category}
        />
      </div>

      {/* Quick Chapter Jump Index */}
      <nav
        aria-label="Case study sections"
        className="mt-8 pb-4 border-b border-[#181C1A]/15 dark:border-[#F1F4F2]/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]"
      >
        {[
          { id: 'sec-overview', label: '01 Overview' },
          { id: 'sec-problem', label: '02 Problem' },
          { id: 'sec-role', label: '03 Role' },
          { id: 'sec-approach', label: '04 Approach' },
          { id: 'sec-flows', label: '05 Flows' },
          { id: 'sec-wireframes', label: '06 Wireframes' },
          { id: 'sec-features', label: '07 Features' },
          { id: 'sec-screens', label: '08 Screens' },
          { id: 'sec-learnings', label: '09 Learnings' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Case Study Narrative Sections */}
      <div className="mt-14 space-y-14">
        {/* 1. Project Overview */}
        <section aria-labelledby="sec-overview" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 id="sec-overview" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
              01. Project Overview
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-base text-[#141816]/90 dark:text-[#E2E8F0] leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 2. Problem & Objectives */}
        <section aria-labelledby="sec-problem" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 id="sec-problem" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
              02. Problem &amp; Objectives
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#141816] dark:text-[#F1F4F2]">
                Core Challenge
              </h3>
              <p className="mt-2 text-base text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#141816] dark:text-[#F1F4F2]">
                Product Objectives
              </h3>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#141816]/90 dark:text-[#E2E8F0]">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 3. My Role */}
        <section aria-labelledby="sec-role" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 id="sec-role" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
              03. My Role
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p className="text-base text-[#141816]/90 dark:text-[#E2E8F0] leading-relaxed">
              {caseStudy.roleSummary}
            </p>
            <ul className="space-y-2">
              {caseStudy.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#525A55] dark:text-[#B4BEB8]">
                  <span className="inline-block w-1.5 h-1.5 bg-[#181C1A] dark:bg-[#9CA6A0] mt-2 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 4. Design Approach */}
        <section aria-labelledby="sec-approach" className="space-y-6">
          <h2 id="sec-approach" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            04. Design Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.designApproach.map((item) => (
              <div
                key={item.step}
                className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]"
              >
                <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                  {item.step}
                </p>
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

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 5. User Flows */}
        <section aria-labelledby="sec-flows" className="space-y-6">
          <h2 id="sec-flows" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            05. User Flows
          </h2>
          <div className="space-y-6">
            {caseStudy.userFlows.map((flow) => (
              <div
                key={flow.flowName}
                className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]"
              >
                <h3 className="font-mono text-xs font-semibold text-[#525A55] dark:text-[#9CA6A0] mb-5">
                  {flow.flowName}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {flow.steps.map((step, stepIdx) => (
                    <div
                      key={step.id}
                      className="p-4 bg-[#F4F4F0] dark:bg-[#1E252A] border border-[#181C1A]/30 dark:border-[#3A464E]"
                    >
                      <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                        Step 0{stepIdx + 1}
                      </p>
                      <p className="mt-1 font-display font-semibold text-sm text-[#141816] dark:text-[#F1F4F2]">
                        {step.label}
                      </p>
                      <p className="mt-1.5 text-xs text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 6. Wireframes (Interactive Schematic Blueprint Viewer) */}
        <section aria-labelledby="sec-wireframes" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="sec-wireframes" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
              06. Wireframes &amp; Structural Blueprints
            </h2>
            {caseStudy.wireframes.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {caseStudy.wireframes.map((wf, idx) => (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setSelectedWireframeIdx(idx)}
                    className={`font-pixel px-3 py-1.5 text-xs font-normal border-2 cursor-pointer whitespace-nowrap ${
                      selectedWireframeIdx === idx
                        ? 'bg-[#141816] text-white border-[#141816] dark:bg-[#F1F4F2] dark:text-[#0E1113] dark:border-[#F1F4F2]'
                        : 'bg-white dark:bg-[#161B1F] text-[#525A55] dark:text-[#B4BEB8] border-[#181C1A]/25 dark:border-[#333E47]'
                    }`}
                  >
                    {wf.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeWireframe && (
            <div className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-dashed border-[#181C1A]/25 dark:border-[#F1F4F2]/25">
                <h3 className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                  {activeWireframe.title}
                </h3>
                <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  {activeWireframe.annotation}
                </p>
              </div>

              {/* Schematic low-fi wireframe representation */}
              <div className="p-5 bg-[#F4F4F0] dark:bg-[#0E1113] border border-dashed border-[#181C1A]/35 dark:border-[#475569]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeWireframe.blocks.map((block, bIdx) => (
                    <div
                      key={block}
                      className="p-4 bg-white dark:bg-[#161B1F] border border-[#181C1A]/30 dark:border-[#333E47] min-h-[110px] flex flex-col justify-between"
                    >
                      <span className="font-mono text-[11px] text-[#525A55] dark:text-[#9CA6A0] tabular-nums">
                        Zone 0{bIdx + 1}
                      </span>
                      <div className="my-3 space-y-1.5" aria-hidden="true">
                        <div className="h-2 w-3/4 bg-[#181C1A]/15 dark:bg-[#F1F4F2]/15" />
                        <div className="h-2 w-1/2 bg-[#181C1A]/10 dark:bg-[#F1F4F2]/10" />
                      </div>
                      <p className="text-xs font-semibold text-[#141816] dark:text-[#F1F4F2]">
                        {block}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 7. Important Features */}
        <section aria-labelledby="sec-features" className="space-y-6">
          <h2 id="sec-features" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            07. Important Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.importantFeatures.map((feat) => (
              <div
                key={feat.title}
                className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]"
              >
                <h3 className="font-display font-bold text-base text-[#141816] dark:text-[#F1F4F2]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 8. Final UI Screens */}
        <section aria-labelledby="sec-screens" className="space-y-6">
          <h2 id="sec-screens" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
            08. Final UI Screens
          </h2>
          {caseStudy.finalScreens.map((screen) => (
            <div
              key={screen.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] items-center"
            >
              <div className="lg:col-span-7">
                <PixelImageFrame
                  src={project.previewImage}
                  alt={`${project.name} — ${screen.title}`}
                  aspectClass="aspect-[4/3]"
                  fallbackTitle={screen.title}
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
                  {screen.title}
                </h3>
                <p className="text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                  {screen.caption}
                </p>
                <ul className="space-y-2 pt-2">
                  {screen.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5 text-xs font-medium text-[#141816] dark:text-[#E2E8F0]">
                      <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <hr className="border-[#181C1A]/15 dark:border-[#F1F4F2]/15" />

        {/* 9. Solution & Learnings */}
        <section aria-labelledby="sec-learnings" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 id="sec-learnings" className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
              09. Solution &amp; Learnings
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5">
            <p className="text-base text-[#141816]/90 dark:text-[#E2E8F0] leading-relaxed">
              {caseStudy.solutionAndLearnings.solution}
            </p>
            <div className="p-5 bg-[#EAEAE4]/60 dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] space-y-2.5">
              <p className="font-mono text-xs font-semibold text-[#525A55] dark:text-[#9CA6A0]">
                Key Takeaways
              </p>
              {caseStudy.solutionAndLearnings.learnings.map((learning, idx) => (
                <p key={idx} className="text-sm text-[#141816] dark:text-[#E2E8F0] leading-relaxed">
                  · {learning}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Next / Previous Case Study Footer Navigation */}
      {(prev || next) && (
        <nav
          aria-label="Adjacent case studies"
          className="mt-16 pt-8 border-t-2 border-[#181C1A] dark:border-[#333E47] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev && (
            <button
              type="button"
              onClick={() => {
                setSelectedWireframeIdx(0);
                onNavigate({ page: 'case-study', slug: prev.slug });
              }}
              className="p-5 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] text-left hover:bg-[#EAEAE4] dark:hover:bg-[#1E252A] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <p className="mt-1 font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                {prev.index} — {prev.name}
              </p>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => {
                setSelectedWireframeIdx(0);
                onNavigate({ page: 'case-study', slug: next.slug });
              }}
              className="p-5 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] text-right hover:bg-[#EAEAE4] dark:hover:bg-[#1E252A] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1 font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
                {next.index} — {next.name}
              </p>
            </button>
          )}
        </nav>
      )}
    </article>
  );
};
