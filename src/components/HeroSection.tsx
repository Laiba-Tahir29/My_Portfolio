import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Moon, Sun } from 'lucide-react';
import { HERO_METRICS, PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { ProjectVisual } from './ProjectVisuals';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: (next: 'dark' | 'light') => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResumeModal: () => void;
}

const SPOTLIGHT_IDS = ['dermascan', 'clinical-ai', 'flyrank-scoring'];

export function HeroSection({
  theme,
  onToggleTheme,
  onSelectProject,
  onOpenResumeModal,
}: HeroSectionProps) {
  const spotlightProjects = PROJECTS.filter((p) => SPOTLIGHT_IDS.includes(p.id));
  const [activeId, setActiveId] = useState<string>(spotlightProjects[0].id);
  const activeProject =
    spotlightProjects.find((p) => p.id === activeId) || spotlightProjects[0];

  return (
    <section
      id="top"
      className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Hero Utility Row: Kicker + Theme Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-slate-200/70 dark:border-slate-800/70">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            BS Computer Science · Bahria University · {PROFILE.location}
          </p>

          <div
            role="group"
            aria-label="Theme Appearance"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                theme === 'dark'
                  ? 'bg-[#1E293B] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Executive Dark
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                theme === 'light'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Editorial Light
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-white leading-[1.06] mb-5"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.65rem)' }}
              >
                {PROFILE.headline}
              </h1>

              <p className="text-base md:text-[17px] text-slate-600 dark:text-slate-300 leading-[1.6] max-w-lg mb-8">
                {PROFILE.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090D16]"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-400 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <FileText className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  Curriculum Vitae
                </button>
              </div>
            </div>

            {/* Quiet Unboxed External Profiles */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors font-medium"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors font-medium"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-slate-950 dark:hover:text-white transition-colors font-medium"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Column: Visual 3D-Tilting Architecture Showcase */}
          <div className="lg:col-span-6 flex">
            <Tilt3DCard maxTilt={5} glareOpacity={0.11} className="w-full flex">
              <div className="w-full h-full bg-[#0F172A] dark:bg-[#111827] text-slate-100 rounded-2xl p-6 md:p-7 flex flex-col justify-between border border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.35)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
                <div style={{ transform: 'translateZ(18px)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="font-serif italic text-base text-slate-300">
                      System Spotlight
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-400">
                      {activeProject.categoryLabel}
                    </span>
                  </div>

                  {/* Interactive System Tabs */}
                  <div
                    role="tablist"
                    aria-label="Featured AI Systems"
                    className="grid grid-cols-3 gap-1.5 p-1 bg-[#090D16] rounded-xl border border-slate-800 mb-5"
                  >
                    {spotlightProjects.map((project, idx) => {
                      const isActive = project.id === activeProject.id;
                      const shortLabel =
                        idx === 0 ? 'DermaScan' : idx === 1 ? 'Clinical AI' : 'Search Ranker';
                      return (
                        <button
                          key={project.id}
                          role="tab"
                          aria-selected={isActive}
                          type="button"
                          onClick={() => setActiveId(project.id)}
                          className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                            isActive
                              ? 'bg-[#2563EB] text-white'
                              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Visual Preview / Blueprint */}
                  <div className="mb-5">
                    <ProjectVisual
                      projectId={activeProject.id}
                      imageSrc={activeProject.imageSrc}
                      title={activeProject.title}
                    />
                  </div>

                  <h2 className="font-display text-lg md:text-xl font-semibold tracking-tight text-white mb-1.5">
                    {activeProject.title}
                  </h2>

                  {/* Pipeline Chips */}
                  {activeProject.architectureSteps && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-3 mb-5">
                      {activeProject.architectureSteps.map((step, index) => (
                        <div key={step} className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono text-slate-200 bg-[#090D16] border border-slate-800 px-2 py-1 rounded-md">
                            {step}
                          </span>
                          {index < activeProject.architectureSteps!.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600 text-xs">
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Action Row */}
                <div
                  style={{ transform: 'translateZ(12px)' }}
                  className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4"
                >
                  <span className="text-xs text-slate-400">
                    {activeProject.tech.slice(0, 4).join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
                  >
                    Inspect Case Study
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.label}>
              <div className="font-mono tabular-nums text-2xl md:text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {item.value}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-10 border-t border-slate-200/80 dark:border-slate-800/80 pt-4 overflow-hidden select-none">
        <div className="animate-ribbon text-xs font-medium text-slate-500 dark:text-slate-400 tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6 whitespace-nowrap">
              <span>Machine Learning</span>
              <span aria-hidden="true">·</span>
              <span>Computer Vision &amp; CNNs</span>
              <span aria-hidden="true">·</span>
              <span>Retrieval-Augmented Generation</span>
              <span aria-hidden="true">·</span>
              <span>Healthcare AI &amp; SHAP Explainability</span>
              <span aria-hidden="true">·</span>
              <span>Large-Scale Search Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Full-Stack React &amp; FastAPI</span>
              <span aria-hidden="true">·</span>
              <span>ICPC Regionalist</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
