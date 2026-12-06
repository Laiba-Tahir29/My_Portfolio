import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

type TrackTab = 'experience' | 'education' | 'research';

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TrackTab>('experience');

  return (
    <section
      id="experience"
      className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header + Interactive Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-serif italic text-base text-slate-500 dark:text-slate-400 mb-2">
              01. Background &amp; Trajectory
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Experience, Education &amp; Research
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Background Sections"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                activeTab === 'experience'
                  ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Experience ({EXPERIENCES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                activeTab === 'education'
                  ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Education &amp; Honors ({EDUCATION.length + ACHIEVEMENTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'research'}
              onClick={() => setActiveTab('research')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                activeTab === 'research'
                  ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              Research Pillars
            </button>
          </div>
        </div>

        {/* Tab 1: Visual 2x2 Experience Cards */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <Tilt3DCard key={exp.id} maxTilt={4} glareOpacity={0.07} className="h-full">
                <article className="h-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-500 rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]">
                  <div style={{ transform: 'translateZ(14px)' }}>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                      <span className="font-mono tabular-nums">{exp.period}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] mb-3">
                      {exp.organization}
                      {exp.context ? ` · ${exp.context}` : ''}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {exp.summary}
                    </p>
                  </div>

                  {exp.url && (
                    <div
                      style={{ transform: 'translateZ(10px)' }}
                      className="pt-4 border-t border-slate-100 dark:border-slate-800"
                    >
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        {exp.urlLabel || 'View Work'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              </Tilt3DCard>
            ))}
          </div>
        )}

        {/* Tab 2: Education Scorecard + Honors Grid */}
        {activeTab === 'education' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EDUCATION.map((edu) => (
                <Tilt3DCard key={edu.id} maxTilt={4} glareOpacity={0.07} className="h-full">
                  <div className="h-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]">
                    <div style={{ transform: 'translateZ(14px)' }}>
                      <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        {edu.period}
                      </span>
                      <div className="font-mono tabular-nums text-2xl font-bold text-[#2563EB] dark:text-[#60A5FA] my-3">
                        {edu.score}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        {edu.degree}
                        {edu.location ? ` · ${edu.location}` : ''}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="bg-slate-100/70 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start gap-3.5"
                >
                  <Award className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                      {ach.title}
                      {ach.year ? ` (${ach.year})` : ''}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {ach.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Visual Research Pillars */}
        {activeTab === 'research' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: 'Computer Vision & Medical Imaging',
                focus: 'CNNs · Transfer Learning · Dual-Stage Gating',
                detail:
                  'Building reliable diagnostic classifiers (EfficientNetB3, MobileNetV2) with calibrated risk scoring and out-of-distribution rejection.',
              },
              {
                index: '02',
                title: 'Generative AI & Grounded RAG',
                focus: 'Gemini LLMs · Evidence Retrieval · Regex Validation',
                detail:
                  'Designing hallucination-resistant retrieval pipelines that anchor clinical and diagnostic explanations in verified source records.',
              },
              {
                index: '03',
                title: 'Applied ML & Sequential Modeling',
                focus: 'GRU · Random Forest · SHAP · DuckDB Pipelines',
                detail:
                  'Solving large-scale ranking and unsupervised anomaly detection problems with leak-free validation and explainable outputs.',
              },
            ].map((pillar) => (
              <Tilt3DCard key={pillar.index} maxTilt={4} glareOpacity={0.07} className="h-full">
                <div className="h-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]">
                  <div style={{ transform: 'translateZ(14px)' }}>
                    <span className="font-mono tabular-nums text-xs text-[#2563EB] dark:text-[#60A5FA]">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white mt-2 mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
                      {pillar.focus}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        )}

        {/* Quiet 1-line research tagline */}
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          Core Focus: {PROFILE.researchInterests}
        </p>
      </div>
    </section>
  );
}
