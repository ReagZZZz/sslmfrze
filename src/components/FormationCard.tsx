import React from 'react';
import { ArrowRight, Clock, Layers } from 'lucide-react';
import { ACCENT_STYLES, Formation } from '../data/mfrData';

interface FormationCardProps {
  formation: Formation;
  onSelect: (formation: Formation) => void;
}

export const FormationCard: React.FC<FormationCardProps> = ({ formation, onSelect }) => {
  const accent = ACCENT_STYLES[formation.accent];

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#DFD7CD] hover:border-[#CEAB5D] shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className={`h-1.5 w-full ${accent.bar}`} aria-hidden="true" />

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${accent.badge}`}
            >
              {formation.level}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5562]">
              <Clock className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
              {formation.duration}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-[#101820] leading-snug group-hover:text-[#6E4F14] transition-colors">
            {formation.title}
          </h3>

          <p className="text-sm text-[#4A5562] leading-relaxed">{formation.tagline}</p>
        </div>

        {/* Mini barre visuelle du rythme d'alternance */}
        <div className="space-y-2 pt-3 border-t border-[#EDE6DC]">
          <div className="flex items-center justify-between text-xs font-medium text-[#222C36]">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
              Rythme d’alternance
            </span>
            <span className="font-bold">
              {formation.mfrSharePercent} % MFR / {formation.companySharePercent} % Terrain
            </span>
          </div>
          <div
            className="h-2.5 w-full rounded-full bg-[#EDE6DC] overflow-hidden flex"
            role="img"
            aria-label={`${formation.mfrSharePercent} pour cent à la MFR et ${formation.companySharePercent} pour cent en entreprise`}
          >
            <div
              className="bg-[#CEAB5D] h-full"
              style={{ width: `${formation.mfrSharePercent}%` }}
            />
            <div
              className="bg-[#2B4C65] h-full"
              style={{ width: `${formation.companySharePercent}%` }}
            />
          </div>
          <p className="text-xs text-[#4A5562]">{formation.rhythmSummary}</p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {formation.status.slice(0, 1).map((st) => (
              <span
                key={st}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F7F4EF] text-[#222C36]"
              >
                {st}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(formation)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6E4F14] hover:text-[#101820] transition-colors shrink-0 cursor-pointer"
          >
            Voir la fiche
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
