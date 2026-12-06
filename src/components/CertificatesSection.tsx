import { useState } from 'react';
import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import {
  CERTIFICATES,
  CertificateItem,
  LEADERSHIP_ITEMS,
} from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

interface CertificatesSectionProps {
  onSelectCertificate: (cert: CertificateItem) => void;
}

export function CertificatesSection({ onSelectCertificate }: CertificatesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="certificates"
      className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-serif italic text-base text-slate-500 dark:text-slate-400 mb-2">
              03. Leadership &amp; Verified Credentials
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Competitions, Leadership &amp; Certificates
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
            Click any certificate to inspect the full-resolution credential.
          </p>
        </div>

        {/* Certificate Gallery Grid (3-in-a-Row on Desktop with 3D Tilt) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {CERTIFICATES.map((cert) => {
            const hasFailed = failedImages[cert.id];
            return (
              <Tilt3DCard key={cert.id} maxTilt={4.5} glareOpacity={0.08} className="h-full">
                <article className="h-full group bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)]">
                  {/* Media Container */}
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    aria-label={`Open full-screen view for ${cert.title}`}
                    className="relative w-full aspect-[4/3] bg-slate-100 dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6]"
                  >
                    {!hasFailed ? (
                      <img
                        src={cert.imageSrc}
                        alt={`${cert.title} — ${cert.issuer}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => markImageFailed(cert.id)}
                        className="w-full h-full object-contain rounded-sm transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-slate-100 dark:bg-slate-900 rounded-lg">
                        <Award className="w-8 h-8 text-slate-400 mb-2" />
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {cert.title}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {cert.issuer}
                        </span>
                      </div>
                    )}

                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-slate-950/85 text-white rounded-md opacity-90 group-hover:opacity-100 transition-opacity border border-slate-700/60">
                      <Maximize2 className="w-3 h-3" />
                      Inspect
                    </span>
                  </button>

                  {/* Unboxed Metadata */}
                  <div
                    style={{ transform: 'translateZ(12px)' }}
                    className="p-5 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                        <span>{cert.category}</span>
                        <span className="font-mono tabular-nums">{cert.date}</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold tracking-tight text-slate-950 dark:text-white mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-white transition-colors whitespace-nowrap"
                      >
                        View Credential →
                      </button>

                      {cert.pdfSrc && (
                        <a
                          href={cert.pdfSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
                        >
                          Open PDF
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Sleek 4-Column Compact Leadership Grid */}
        <div>
          <h3 className="text-sm font-semibold text-slate-950 dark:text-slate-100 mb-5">
            Leadership Roles &amp; Initiatives
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEADERSHIP_ITEMS.map((item) => {
              const linkedCert = CERTIFICATES.find((c) => c.id === item.certificateId);
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                      <span className="truncate">{item.organization}</span>
                      {item.period && (
                        <span className="tabular-nums shrink-0">{item.period}</span>
                      )}
                    </div>
                    <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white mb-1.5">
                      {item.role}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {item.detail}
                    </p>
                  </div>

                  {linkedCert && (
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(linkedCert)}
                      className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-left text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-white transition-colors"
                    >
                      Certificate →
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
