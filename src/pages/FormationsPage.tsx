import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
} from 'lucide-react';
import {
  ACCENT_STYLES,
  FORMATIONS,
  Formation,
  FormationLevel,
} from '../data/mfrData';

interface FormationsPageProps {
  initialLevel?: FormationLevel | 'Tous';
  onSelectFormation: (formation: Formation) => void;
  onGoToContact: () => void;
}

// Ordre pédagogique progressif des formations (du collège aux adultes).
const FORMATION_ORDER = [
  '4e-3e',
  'cap-aepe',
  'bac-pro-sapat',
  'de-auxiliaire-puericulture',
  'bts-reseau-normandie',
  'formation-continue',
];

const ORDERED_FORMATIONS: Formation[] = [...FORMATIONS].sort((a, b) => {
  const idxA = FORMATION_ORDER.indexOf(a.id);
  const idxB = FORMATION_ORDER.indexOf(b.id);
  return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
});

function initialFormationId(level: FormationLevel | 'Tous'): string {
  if (level === 'Tous') return 'toutes';
  return ORDERED_FORMATIONS.find((f) => f.level === level)?.id ?? 'toutes';
}

export const FormationsPage: React.FC<FormationsPageProps> = ({
  initialLevel = 'Tous',
  onSelectFormation,
  onGoToContact,
}) => {
  const [selectedId, setSelectedId] = useState<string>(() => initialFormationId(initialLevel));

  const activeFormation = useMemo(
    () => (selectedId === 'toutes' ? null : ORDERED_FORMATIONS.find((f) => f.id === selectedId) ?? null),
    [selectedId]
  );

  return (
    <div className="bg-white">
      {/* En-tête éditorial épuré */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-10 lg:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
            Catalogue officiel — MFR • CFA • IFAP Saint-Sauveur-Villages
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820]">
            Nos formations par alternance
          </h1>
          <p className="text-base text-[#4A5562] max-w-2xl leading-relaxed">
            Sélectionnez une formation pour consulter l’essentiel en un coup d’œil, ou parcourez l’ensemble de nos parcours du collège aux adultes.
          </p>
        </div>
      </section>

      {/* Barre unique de tri direct par formation */}
      <section
        aria-label="Sélectionner une formation"
        className="py-5 bg-[#F7F4EF] border-b border-[#EDE6DC]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div role="tablist" aria-label="Trier par formation" className="flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'toutes'}
              onClick={() => setSelectedId('toutes')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                selectedId === 'toutes'
                  ? 'bg-[#101820] text-white border-[#101820]'
                  : 'bg-white text-[#222C36] border-[#DFD7CD] hover:border-[#CEAB5D]'
              }`}
            >
              Toutes ({ORDERED_FORMATIONS.length})
            </button>

            {ORDERED_FORMATIONS.map((formation) => {
              const active = selectedId === formation.id;
              return (
                <button
                  key={formation.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(formation.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#101820] text-white border-[#101820]'
                      : 'bg-white text-[#222C36] border-[#DFD7CD] hover:border-[#CEAB5D]'
                  }`}
                >
                  {formation.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contenu principal — lecture aérée */}
      <section className="py-10 lg:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {activeFormation ? (
            /* Vue détaillée et ciblée sur la formation choisie */
            (() => {
              const accent = ACCENT_STYLES[activeFormation.accent];
              return (
                <article
                  key={activeFormation.id}
                  className="rounded-3xl bg-white border border-[#DFD7CD] overflow-hidden shadow-xs animate-fade-up"
                >
                  <div className={`h-1.5 w-full ${accent.bar}`} aria-hidden="true" />

                  <div className="p-6 sm:p-9 space-y-7">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-7 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold border ${accent.badge}`}
                            >
                              {activeFormation.level}
                            </span>
                            <span className="text-xs font-medium text-[#4A5562]">
                              {activeFormation.code}
                              {activeFormation.rncp ? ` · ${activeFormation.rncp}` : ''}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedId('toutes')}
                            className="text-xs font-bold text-[#6E4F14] hover:underline cursor-pointer"
                          >
                            Afficher toutes les formations
                          </button>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101820] leading-tight">
                          {activeFormation.title}
                        </h2>
                        <p className="text-base text-[#222C36] leading-relaxed">
                          {activeFormation.description}
                        </p>
                      </div>

                      <figure className="lg:col-span-5">
                        <img
                          src={activeFormation.image}
                          alt={activeFormation.imageCaption}
                          className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#DFD7CD]"
                        />
                        <figcaption className="text-xs text-[#4A5562] mt-1.5">
                          {activeFormation.imageCaption}
                        </figcaption>
                      </figure>
                    </div>

                    {/* 3 repères clés essentiels */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-[#F7F4EF] p-4 space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6E4F14]">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          Durée &amp; rythme
                        </div>
                        <p className="text-sm font-bold text-[#101820]">{activeFormation.duration}</p>
                        <p className="text-xs text-[#4A5562]">
                          {activeFormation.mfrSharePercent} % MFR · {activeFormation.companySharePercent} % Terrain
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F7F4EF] p-4 space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6E4F14]">
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          Diplôme visé
                        </div>
                        <p className="text-sm font-semibold text-[#101820] leading-snug">
                          {activeFormation.diploma}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F7F4EF] p-4 space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6E4F14]">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          Prochaine rentrée
                        </div>
                        <p className="text-sm font-semibold text-[#101820] leading-snug">
                          {activeFormation.nextIntake}
                        </p>
                      </div>
                    </div>

                    {/* Aperçu synthétique : Accès & Débouchés */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#EDE6DC]">
                      <div className="space-y-2.5">
                        <h3 className="font-display text-sm font-bold text-[#101820] flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                          Conditions d’accès
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#222C36]">
                          {activeFormation.prerequisites.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[#2F634A] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-display text-sm font-bold text-[#101820] flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                          Débouchés principaux
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#222C36]">
                          {activeFormation.careers.slice(0, 3).map((career) => (
                            <li key={career} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[#8B651B] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{career}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#EDE6DC]">
                      <button
                        type="button"
                        onClick={() => onSelectFormation(activeFormation)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101820] hover:bg-[#222C36] text-white font-bold text-sm transition-colors cursor-pointer"
                      >
                        Voir la fiche complète &amp; plaquette
                        <ArrowRight className="w-4 h-4 text-[#ECC747]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={onGoToContact}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors cursor-pointer"
                      >
                        Prendre RDV / Pré-inscription
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()
          ) : (
            /* Liste claire et espacée de toutes les formations, triées par parcours */
            <div className="space-y-4">
              {ORDERED_FORMATIONS.map((formation) => {
                const accent = ACCENT_STYLES[formation.accent];
                return (
                  <article
                    key={formation.id}
                    className="group relative rounded-2xl bg-white border border-[#DFD7CD] hover:border-[#CEAB5D] transition-all overflow-hidden flex"
                  >
                    <div className={`w-1.5 shrink-0 ${accent.bar}`} aria-hidden="true" />

                    <div className="p-5 sm:p-6 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="space-y-2 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-md font-bold border ${accent.badge}`}
                          >
                            {formation.level}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#4A5562] font-medium">
                            <Clock className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
                            {formation.duration}
                          </span>
                          <span className="text-[#687584]">·</span>
                          <span className="text-[#4A5562] font-medium">
                            {formation.mfrSharePercent} % MFR / {formation.companySharePercent} % Terrain
                          </span>
                        </div>

                        <h2 className="font-display text-lg sm:text-xl font-bold text-[#101820] leading-snug group-hover:text-[#6E4F14] transition-colors">
                          {formation.title}
                        </h2>

                        <p className="text-sm text-[#4A5562] leading-relaxed">
                          {formation.tagline}
                        </p>
                      </div>

                      <div className="flex flex-wrap md:flex-col items-center md:items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectFormation(formation)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FBF7EE] hover:bg-[#CEAB5D] border border-[#E6D19F] text-sm font-bold text-[#101820] transition-colors cursor-pointer"
                        >
                          Voir la fiche
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedId(formation.id)}
                          className="text-xs font-semibold text-[#4A5562] hover:text-[#6E4F14] hover:underline cursor-pointer"
                        >
                          Aperçu rapide
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Encadré discret d'aide à l'orientation & accessibilité handicap */}
          <div className="rounded-3xl bg-[#101820] text-white p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mfr-accent text-sm text-[#ECC747]">
                Besoin d’un conseil personnalisé ?
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Hésitation entre deux parcours ou aménagement spécifique ?
              </h2>
              <p className="text-sm text-[#CBD4DD] leading-relaxed">
                Toutes nos formations sont accessibles aux personnes en situation de handicap : notre référent handicap étudie avec vous les adaptations possibles dès l’entretien.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToContact}
              className="px-6 py-3.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors shrink-0 self-start lg:self-center cursor-pointer"
            >
              Prendre un rendez-vous
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
