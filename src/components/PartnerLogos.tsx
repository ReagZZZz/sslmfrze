import React from 'react';
import { MFR_INFO } from '../data/mfrData';

interface PartnerLogosProps {
  variant?: 'strip' | 'detailed';
  dark?: boolean;
}

/**
 * Logos officiels des certifications, labels et partenaires institutionnels de la MFR.
 * Toujours présentés sur fond blanc pour respecter l'intégrité graphique de chaque marque
 * (dont Qualiopi avec ses mentions réglementaires).
 */
export const PartnerLogos: React.FC<PartnerLogosProps> = ({
  variant = 'strip',
  dark = false,
}) => {
  if (variant === 'detailed') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MFR_INFO.labels.map((partner) => (
          <div
            key={partner.name}
            className="rounded-2xl bg-white border border-[#DFD7CD] p-4 flex flex-col justify-between gap-3"
          >
            <div className="h-20 flex items-center justify-center px-2">
              <img
                src={partner.logo}
                alt={partner.alt}
                loading="lazy"
                className="max-h-20 max-w-full w-auto object-contain"
              />
            </div>
            <div className="pt-2.5 border-t border-[#EDE6DC] text-center">
              <div className="font-display font-bold text-xs text-[#101820]">{partner.name}</div>
              <div className="text-[11px] text-[#4A5562] mt-0.5 leading-snug">{partner.detail}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {MFR_INFO.labels.map((partner) => (
        <div
          key={partner.name}
          title={`${partner.name} — ${partner.detail}`}
          className={`rounded-xl bg-white px-3 py-2.5 h-20 flex items-center justify-center ${
            dark ? 'border border-white/15' : 'border border-[#DFD7CD]'
          }`}
        >
          <img
            src={partner.logo}
            alt={partner.alt}
            loading="lazy"
            className="max-h-16 max-w-full w-auto object-contain"
          />
        </div>
      ))}
    </div>
  );
};
