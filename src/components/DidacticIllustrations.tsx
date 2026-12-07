import React from 'react';
import { TipoDiscapacidad } from '../data/cartillaData';

export const ChocoGeometricBorder: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 1200 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-5"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 20 }).map((_, idx) => {
        const x = idx * 60;
        return (
          <g key={idx} transform={`translate(${x}, 0)`}>
            <polygon points="30,2 56,14 30,26 4,14" className="fill-emerald-700/15 dark:fill-emerald-400/15 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.5" />
            <polygon points="30,7 44,14 30,21 16,14" className="fill-amber-500/25 dark:fill-amber-400/25 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.2" />
            <circle cx="30" cy="14" r="3" className="fill-emerald-800 dark:fill-emerald-300" />
          </g>
        );
      })}
    </svg>
  </div>
);

export const DisabilityTypeIllustration: React.FC<{
  tipo: TipoDiscapacidad['iconoTipo'];
  className?: string;
}> = ({ tipo, className = 'w-16 h-16' }) => {
  switch (tipo) {
    case 'fisica':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-emerald-50 dark:fill-emerald-950/60" />
          <circle cx="42" cy="20" r="6" className="fill-emerald-700 dark:fill-emerald-300" />
          <path
            d="M40 30v14h14l6 14M34 38a14 14 0 1 0 14 18"
            className="stroke-emerald-700 dark:stroke-emerald-300"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16 66L64 56" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'visual':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-sky-50 dark:fill-sky-950/60" />
          <circle cx="34" cy="20" r="6" className="fill-sky-700 dark:fill-sky-300" />
          <path
            d="M34 30v20l-8 14M34 48l10 16M34 34l12 8"
            className="stroke-sky-700 dark:stroke-sky-300"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M46 42l16 22" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" strokeLinecap="round" />
          <circle cx="62" cy="64" r="2.5" className="fill-red-600 dark:fill-red-400" />
        </svg>
      );
    case 'auditiva':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-amber-50 dark:fill-amber-950/60" />
          <path
            d="M28 46V28a3 3 0 0 1 6 0v10M34 34V24a3 3 0 0 1 6 0v14M40 35V26a3 3 0 0 1 6 0v14M46 38v-8a3 3 0 0 1 6 0v18c0 9-7 15-15 15s-14-6-14-14v-6a3 3 0 0 1 5-2"
            className="stroke-amber-700 dark:stroke-amber-300"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M56 22c4 4 4 10 0 14M61 18c7 7 7 15 0 22" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'intelectual':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-purple-50 dark:fill-purple-950/60" />
          <path
            d="M28 54v-6c-5-3-8-8-8-14a18 18 0 0 1 36 0c0 6-3 11-8 14v6H28Z"
            className="stroke-purple-700 dark:stroke-purple-300"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 60h12M38 26v12M32 32h12" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'psicosocial':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-teal-50 dark:fill-teal-950/60" />
          <path
            d="M40 58s-18-10.5-18-23a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12.5-18 23-18 23Z"
            className="stroke-teal-700 dark:stroke-teal-300"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 37h6l3-5 4 9 3-4h4" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sordoceguera':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-indigo-50 dark:fill-indigo-950/60" />
          <circle cx="28" cy="28" r="5" className="fill-indigo-700 dark:fill-indigo-300" />
          <circle cx="52" cy="28" r="5" className="fill-emerald-700 dark:fill-emerald-300" />
          <path
            d="M22 46c4-6 12-6 16 0l4 4c4-6 12-6 16 0"
            className="stroke-indigo-700 dark:stroke-indigo-300"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="34" cy="58" r="2.5" className="fill-amber-600 dark:fill-amber-400" />
          <circle cx="40" cy="58" r="2.5" className="fill-amber-600 dark:fill-amber-400" />
          <circle cx="46" cy="58" r="2.5" className="fill-amber-600 dark:fill-amber-400" />
        </svg>
      );
    case 'multiple':
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="16" className="fill-rose-50 dark:fill-rose-950/60" />
          <circle cx="28" cy="24" r="5" className="fill-rose-700 dark:fill-rose-300" />
          <circle cx="52" cy="24" r="5" className="fill-emerald-700 dark:fill-emerald-300" />
          <path
            d="M20 48c0-6 5-11 11-11h18c6 0 11 5 11 11v8H20v-8Z"
            className="stroke-rose-700 dark:stroke-rose-300"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="48" r="5" className="fill-amber-500" />
        </svg>
      );
  }
};
