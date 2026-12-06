import { useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Printer,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  CertificateItem,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP_ITEMS,
  PROFILE,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              {project.categoryLabel}
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              {project.title}
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {project.imageSrc && (
          <div className="mb-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1120]">
            <img
              src={project.imageSrc}
              alt={`${project.title} screenshot`}
              referrerPolicy="no-referrer"
              className={`w-full max-h-72 ${
                project.id === 'chess-game'
                  ? 'object-contain bg-[#1a1816] py-2'
                  : 'object-cover object-top'
              }`}
            />
          </div>
        )}

        {/* Metrics Strip */}
        {project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 my-5 border-t border-b border-slate-200 dark:border-slate-800">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono tabular-nums text-base md:text-lg font-semibold text-slate-950 dark:text-white">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Architecture Steps if present */}
        {project.architectureSteps && (
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              System Architecture Flow
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {project.architectureSteps.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-md">
                    {step}
                  </span>
                  {idx < project.architectureSteps!.length - 1 && (
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-600 text-xs">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Engineering Highlights */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            Implementation &amp; Evaluation Highlights
          </h3>
          <ul className="space-y-2.5 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
            {project.highlights.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>

        {/* Unboxed Tech Stack */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mb-6">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            Tools &amp; Technologies
          </h3>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            {project.tech.join(' · ')}
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  link.primary
                    ? 'bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                }`}
              >
                {link.label}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onSelectCertificate: (cert: CertificateItem) => void;
  onClose: () => void;
}

export function CertificateLightbox({
  certificate,
  onSelectCertificate,
  onClose,
}: CertificateLightboxProps) {
  useEffect(() => {
    if (!certificate) return;
    const currentIndex = CERTIFICATES.findIndex((c) => c.id === certificate.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex !== -1) {
        const next = CERTIFICATES[(currentIndex + 1) % CERTIFICATES.length];
        onSelectCertificate(next);
      }
      if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        const prev =
          CERTIFICATES[(currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length];
        onSelectCertificate(prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onSelectCertificate, onClose]);

  if (!certificate) return null;

  const currentIndex = CERTIFICATES.findIndex((c) => c.id === certificate.id);
  const goPrev = () => {
    const prev = CERTIFICATES[(currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length];
    onSelectCertificate(prev);
  };
  const goNext = () => {
    const next = CERTIFICATES[(currentIndex + 1) % CERTIFICATES.length];
    onSelectCertificate(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/88 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Frame */}
        <div className="lg:col-span-8 bg-slate-100 dark:bg-[#090D16] p-4 md:p-8 flex items-center justify-center relative min-h-[300px]">
          <img
            src={certificate.imageSrc}
            alt={certificate.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain rounded-md shadow-sm bg-white"
          />

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous certificate"
              className="pointer-events-auto w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 dark:bg-[#1E293B]/95 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white shadow-sm transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next certificate"
              className="pointer-events-auto w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 dark:bg-[#1E293B]/95 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white shadow-sm transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Credential Monograph Details */}
        <div className="lg:col-span-4 p-6 md:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                {currentIndex + 1} / {CERTIFICATES.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate lightbox"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              {certificate.category} · {certificate.date}
            </p>
            <h2
              id="cert-lightbox-title"
              className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white mb-2"
            >
              {certificate.title}
            </h2>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-4">
              {certificate.issuer}
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {certificate.description}
            </p>

            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              {certificate.highlights.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {certificate.pdfSrc ? (
              <a
                href={certificate.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                Open Official PDF
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Verified Visual Credential
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800 no-print">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-xl font-bold text-slate-950 dark:text-white"
            >
              Curriculum Vitae — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Formatted summary synchronized with portfolio records
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted CV Sheet */}
        <div className="pt-6 space-y-6 text-slate-900 dark:text-slate-100">
          <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-5">
            <h3 className="font-display text-2xl font-bold tracking-tight">{PROFILE.name}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.location}
            </p>
            <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] mt-1">
              github.com/Laiba-Tahir29 · linkedin.com/in/laiba-tahir-6a4a3432a
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Education
            </h4>
            <div className="space-y-2">
              {EDUCATION.map((e) => (
                <div key={e.id} className="flex justify-between text-sm">
                  <div>
                    <span className="font-semibold">{e.institution}</span> — {e.degree} (
                    {e.score})
                  </div>
                  <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                    {e.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Research Interests
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {PROFILE.researchInterests}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Experience
            </h4>
            <div className="space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Achievements
            </h4>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1 list-disc pl-4">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <span className="font-semibold">{a.title}:</span> {a.detail}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Leadership &amp; Certifications
            </h4>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1 list-disc pl-4">
              {LEADERSHIP_ITEMS.map((l) => (
                <li key={l.id}>
                  <span className="font-semibold">
                    {l.role}, {l.organization}:
                  </span>{' '}
                  {l.detail}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {SKILL_GROUPS.map((g) => (
                <p key={g.category}>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {g.category}:
                  </span>{' '}
                  {g.items.join(', ')}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
