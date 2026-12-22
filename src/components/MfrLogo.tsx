import React from 'react';

interface MfrLogoProps {
  compact?: boolean;
  variant?: 'ocre' | 'blanc';
  className?: string;
}

/**
 * Logotype officiel MFR — Cultivons les réussites.
 * En version « ocre », respecte la charte graphique MFR avec cartouche blanc et zone de protection.
 */
export const MfrLogo: React.FC<MfrLogoProps> = ({
  compact = false,
  variant = 'ocre',
  className = '',
}) => {
  const isBlanc = variant === 'blanc';
  const src = isBlanc ? '/images/logos/mfr-logo-blanc.png' : '/images/logos/mfr-logo-ocre.png';

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl px-3 py-2 ${
        isBlanc
          ? 'bg-transparent'
          : 'bg-white border border-[#DFD7CD]/80 shadow-xs'
      } ${className}`}
    >
      <img
        src={src}
        alt="MFR — Cultivons les réussites"
        className={`${compact ? 'h-8' : 'h-10'} w-auto object-contain shrink-0`}
      />
      {!compact && (
        <div
          className={`pl-3 border-l leading-tight text-left ${
            isBlanc ? 'border-white/25' : 'border-[#DFD7CD]'
          }`}
        >
          <div
            className={`font-display text-xs sm:text-sm font-bold ${
              isBlanc ? 'text-white' : 'text-[#101820]'
            }`}
          >
            Saint-Sauveur-Villages{' '}
            <span className={isBlanc ? 'text-[#ECC747]' : 'text-[#8B651B]'}>(50)</span>
          </div>
          <div
            className={`text-[11px] font-bold uppercase tracking-wider mt-0.5 ${
              isBlanc ? 'text-[#CBD4DD]' : 'text-[#6E4F14]'
            }`}
          >
            CFA • IFAP
          </div>
        </div>
      )}
    </div>
  );
};
