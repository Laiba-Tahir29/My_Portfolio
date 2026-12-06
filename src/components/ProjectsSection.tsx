import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'ai-ml', label: 'AI & ML' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'systems', label: 'Systems' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [showAllArchive, setShowAllArchive] = useState(false);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const standardProjects = filteredProjects.filter((p) => !p.featured);
  const visibleStandard =
    filter !== 'all' || showAllArchive ? standardProjects : standardProjects.slice(0, 3);

  return (
    <section
      id="projects"
      className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-serif italic text-base text-slate-500 dark:text-slate-400 mb-2">
              02. Selected Engineering &amp; Research
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Shipped Systems &amp; Interactive Visuals
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const count =
                opt.key === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === opt.key).length;
              const isActive = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(opt.key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {opt.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Bento Grid with Custom Visual Diagrams */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {featuredProjects.map((project, idx) => (
              <Tilt3DCard key={project.id} maxTilt={4.5} glareOpacity={0.08} className="h-full">
                <article
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect case study for ${project.title}`}
                  className="h-full group cursor-pointer bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-500 rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-[0_14px_34px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_42px_-14px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div style={{ transform: 'translateZ(16px)' }}>
                    <div className="mb-5">
                      <ProjectVisual
                        projectId={project.id}
                        imageSrc={project.imageSrc}
                        title={project.title}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span>
                        0{idx + 1}. {project.categoryLabel}
                      </span>
                      <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
                        Click for Case Study
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div style={{ transform: 'translateZ(12px)' }}>
                    {/* Compact Metrics Row */}
                    <div className="grid grid-cols-3 gap-4 py-3.5 border-t border-b border-slate-100 dark:border-slate-800 mb-4">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono tabular-nums text-sm font-semibold text-slate-950 dark:text-white">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {project.tech.slice(0, 4).join(' · ')}
                      </p>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                        Inspect
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>
        )}

        {/* Compact Secondary Archive Grid */}
        {visibleStandard.length > 0 && (
          <div>
            {featuredProjects.length > 0 && (
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Additional Engineering &amp; Web Builds
                </h3>
                {filter === 'all' && standardProjects.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowAllArchive((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-white transition-colors"
                  >
                    {showAllArchive ? (
                      <>
                        Show Fewer <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        View All {standardProjects.length} Builds <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleStandard.map((project) => (
                <Tilt3DCard key={project.id} maxTilt={4} glareOpacity={0.07} className="h-full">
                  <article
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect details for ${project.title}`}
                    className="h-full group cursor-pointer bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-500 rounded-2xl p-5 flex flex-col justify-between transition-colors shadow-[0_12px_30px_-12px_rgba(15,23,42,0.07)] dark:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <div style={{ transform: 'translateZ(14px)' }}>
                      {project.imageSrc && (
                        <div className="mb-4">
                          <ProjectVisual
                            projectId={project.id}
                            imageSrc={project.imageSrc}
                            title={project.title}
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                        <span>{project.categoryLabel}</span>
                        {project.metrics[0] && (
                          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200 font-medium">
                            {project.metrics[0].value}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display text-base font-semibold tracking-tight text-slate-950 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors mb-1.5">
                        {project.title}
                      </h4>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4">
                        {project.subtitle}
                      </p>
                    </div>

                    <div
                      style={{ transform: 'translateZ(10px)' }}
                      className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
                    >
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {project.tech.slice(0, 3).join(' · ')}
                      </span>
                      {project.links[0] ? (
                        <a
                          href={project.links[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open external link for ${project.title}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#60A5FA] whitespace-nowrap shrink-0"
                        >
                          Source
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                          Open →
                        </span>
                      )}
                    </div>
                  </article>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
