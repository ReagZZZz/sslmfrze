import React from 'react';

interface MfrLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Emblème identitaire MFR respectant la charte graphique officielle :
 * fond blanc obligatoire autour du logotype avec zone de protection,
 * couleur Ocre MFR (#CEAB5D), typographie Roboto Slab Bold.
 * Remplaçable à l'identique par le fichier officiel MFR_logo2020_ocre_RVB.svg.
 */
export const MfrLogo: React.FC<MfrLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl bg-white px-3 py-2 border border-[#DFD7CD]/80 shadow-xs ${className}`}
      aria-label="Logo MFR de Saint-Sauveur-Villages — Cultivons les réussites"
    >
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="48" height="48" rx="10" fill="#CEAB5D" />
        {/* Silo / Maison stylisée évoquant l'ancrage territorial et l'ouverture */}
        <path
          d="M11 24.5L24 13L37 24.5"
          stroke="#101820"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 22.5V35H32.5V22.5"
          stroke="#101820"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 35V27.5C21 26.4 21.9 25.5 23 25.5H25C26.1 25.5 27 26.4 27 27.5V35"
          fill="#FFFFFF"
        />
        <circle cx="35.5" cy="12.5" r="3" fill="#ECC747" />
      </svg>
      <div className="leading-tight text-left">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#101820]">
            MFR
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B651B]">
            CFA • IFAP
          </span>
        </div>
        {!compact && (
          <div className="text-xs font-medium text-[#4A5562]">
            Saint-Sauveur-Villages <span className="text-[#8B651B]">(50)</span>
          </div>
        )}
      </div>
    </div>
  );
};
