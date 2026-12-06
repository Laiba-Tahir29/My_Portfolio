import { useState } from 'react';

interface ProjectVisualProps {
  projectId: string;
  imageSrc?: string;
  title?: string;
}

export function ProjectVisual({ projectId, imageSrc, title }: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageSrc && !imgError) {
    const isSquareBoard = projectId === 'chess-game';
    return (
      <div
        className={`w-full h-44 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden relative ${
          isSquareBoard ? 'bg-[#1a1816] p-1.5' : 'bg-slate-900'
        }`}
      >
        <img
          src={imageSrc}
          alt={title ? `${title} interface screenshot` : 'Project interface screenshot'}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isSquareBoard ? 'object-contain rounded-lg' : 'object-cover object-top'
          }`}
        />
      </div>
    );
  }

  if (projectId === 'dermascan') {
    return (
      <div className="w-full h-44 bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between gap-4 overflow-hidden">
        <svg
          viewBox="0 0 280 96"
          className="w-full h-full"
          role="img"
          aria-label="DermaScan dual-CNN pipeline diagram"
        >
          <rect
            x="4"
            y="18"
            width="54"
            height="60"
            rx="8"
            className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <circle cx="31" cy="44" r="13" className="fill-[#2563EB]/15 stroke-[#2563EB]" strokeWidth="1.5" />
          <circle cx="31" cy="44" r="5" className="fill-[#2563EB]" />
          <text x="31" y="70" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">
            INPUT
          </text>
          <path d="M62 48 H82" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="82,45 88,48 82,51" className="fill-[#2563EB]" />
          <rect
            x="92"
            y="22"
            width="64"
            height="52"
            rx="8"
            className="fill-white dark:fill-slate-900 stroke-[#2563EB]"
            strokeWidth="1.5"
          />
          <text x="124" y="44" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-semibold">
            MobileNetV2
          </text>
          <text x="124" y="58" textAnchor="middle" className="fill-[#2563EB] dark:fill-[#60A5FA] text-[8px] font-mono">
            SKIN GATE
          </text>
          <path d="M160 48 H180" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="180,45 186,48 180,51" className="fill-[#2563EB]" />
          <rect
            x="190"
            y="14"
            width="86"
            height="68"
            rx="8"
            className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="200" y="29" className="fill-slate-900 dark:fill-white text-[8.5px] font-semibold">
            EfficientNetB3
          </text>
          <rect x="200" y="38" width="64" height="6" rx="3" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="200" y="38" width="48" height="6" rx="3" className="fill-[#2563EB]" />
          <rect x="200" y="50" width="64" height="6" rx="3" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="200" y="50" width="28" height="6" rx="3" className="fill-[#60A5FA]" />
          <text x="200" y="72" className="fill-slate-500 dark:fill-slate-400 text-[7.5px] font-mono">
            23 CLASSES + RAG
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'clinical-ai') {
    return (
      <div className="w-full h-44 bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 280 96"
          className="w-full h-full"
          role="img"
          aria-label="Clinical AI SHAP attribution and risk visual"
        >
          <text x="8" y="16" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">
            SHAP FEATURE ATTRIBUTION
          </text>
          <line x1="120" y1="24" x2="120" y2="86" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          <text x="8" y="37" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-medium">
            Systolic BP
          </text>
          <rect x="120" y="29" width="96" height="9" rx="3" className="fill-[#2563EB]" />
          <text x="222" y="37" className="fill-[#2563EB] dark:fill-[#60A5FA] text-[8px] font-mono">
            +0.34
          </text>
          <text x="8" y="56" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-medium">
            LDL Profile
          </text>
          <rect x="120" y="48" width="66" height="9" rx="3" className="fill-[#3B82F6]" />
          <text x="192" y="56" className="fill-[#3B82F6] dark:fill-[#93C5FD] text-[8px] font-mono">
            +0.21
          </text>
          <text x="8" y="75" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-medium">
            Observed HDL
          </text>
          <rect x="78" y="67" width="42" height="9" rx="3" className="fill-emerald-500/80" />
          <text x="48" y="75" className="fill-emerald-600 dark:fill-emerald-400 text-[8px] font-mono">
            -0.14
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'flyrank-scoring') {
    return (
      <div className="w-full h-44 bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 280 96"
          className="w-full h-full"
          role="img"
          aria-label="Random Forest versus baseline ranking comparison"
        >
          <text x="8" y="16" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">
            PRECISION@20 BENCHMARK (79M WAREHOUSE)
          </text>
          <text x="8" y="42" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-medium">
            Rule Baseline
          </text>
          <rect x="92" y="33" width="144" height="12" rx="4" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="92" y="33" width="32" height="12" rx="4" className="fill-slate-400 dark:fill-slate-600" />
          <text x="244" y="43" className="fill-slate-600 dark:fill-slate-400 text-[9px] font-mono">
            20%
          </text>
          <text x="8" y="70" className="fill-slate-900 dark:fill-white text-[9px] font-semibold">
            Random Forest
          </text>
          <rect x="92" y="61" width="144" height="12" rx="4" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="92" y="61" width="122" height="12" rx="4" className="fill-[#2563EB]" />
          <text x="244" y="71" className="fill-[#2563EB] dark:fill-[#60A5FA] text-[9px] font-mono font-semibold">
            85%
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-44 bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 280 96"
        className="w-full h-full"
        role="img"
        aria-label="GRU sequence anomaly spike detection waveform"
      >
        <text x="8" y="16" className="fill-slate-500 dark:fill-slate-400 text-[8px] font-mono">
          SEQUENCE SURPRISAL / ANOMALY THRESHOLD
        </text>
        <line
          x1="8"
          y1="42"
          x2="272"
          y2="42"
          className="stroke-amber-500/70"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x="218" y="38" className="fill-amber-600 dark:fill-amber-400 text-[7.5px] font-mono">
          THRESHOLD
        </text>
        <polyline
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          points="10,74 34,68 58,72 82,63 106,70 130,24 154,67 178,73 202,59 226,28 250,71 270,66"
        />
        <circle cx="130" cy="24" r="4.5" className="fill-rose-500" />
        <circle cx="226" cy="28" r="4.5" className="fill-rose-500" />
      </svg>
    </div>
  );
}
