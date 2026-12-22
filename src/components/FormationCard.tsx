import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { ACCENT_STYLES, Formation } from '../data/mfrData';

interface FormationCardProps {
  formation: Formation;
  onSelect: (formation: Formation) => void;
}

export const FormationCard: React.FC<FormationCardProps> = ({ formation, onSelect }) => {
  const accent = ACCENT_STYLES[formation.accent];

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#DFD7CD] hover:border-[#CEAB5D] shadow-xs hover:shadow-sm transition-all duration-200 overflow-hidden">
      <div className={`h-1 w-full ${accent.bar}`} aria-hidden="true" />

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold border ${accent.badge}`}
            >
              {formation.level}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5562]">
              <Clock className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
              {formation.duration}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-[#101820] leading-snug group-hover:text-[#6E4F14] transition-colors">
            {formation.title}
          </h3>

          <p className="text-sm text-[#4A5562] leading-relaxed">{formation.tagline}</p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#EDE6DC]">
          <span className="text-xs font-medium text-[#4A5562]">
            {formation.mfrSharePercent} % MFR · {formation.companySharePercent} % Terrain
          </span>

          <button
            type="button"
            onClick={() => onSelect(formation)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6E4F14] hover:text-[#101820] transition-colors shrink-0 cursor-pointer"
          >
            Voir la fiche
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
};
