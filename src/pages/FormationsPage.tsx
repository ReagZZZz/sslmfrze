import React, { useMemo, useState } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  FORMATIONS,
  Formation,
  FormationDomain,
  FormationLevel,
} from '../data/mfrData';
import { FormationCard } from '../components/FormationCard';

interface FormationsPageProps {
  initialLevel?: FormationLevel | 'Tous';
  onSelectFormation: (formation: Formation) => void;
  onGoToContact: () => void;
}

const LEVELS: Array<'Tous' | FormationLevel> = [
  'Tous',
  '4e/3e',
  'CAP',
  'Bac Pro',
  'Post-Bac / DE',
  'BTS',
  'Formation continue',
];

const DOMAINS: Array<'Tous' | FormationDomain> = [
  'Tous',
  'Orientation & Découverte',
  'Services aux personnes & Territoires',
  'Petite enfance & Santé',
  'Adultes, VAE & Tutorat',
];

export const FormationsPage: React.FC<FormationsPageProps> = ({
  initialLevel = 'Tous',
  onSelectFormation,
  onGoToContact,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<'Tous' | FormationLevel>(initialLevel);
  const [selectedDomain, setSelectedDomain] = useState<'Tous' | FormationDomain>('Tous');
  const [query, setQuery] = useState('');

  const filteredFormations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMATIONS.filter((f) => {
      if (selectedLevel !== 'Tous' && f.level !== selectedLevel) return false;
      if (selectedDomain !== 'Tous' && f.domain !== selectedDomain) return false;
      if (!q) return true;
      const haystack = `${f.title} ${f.tagline} ${f.description} ${f.careers.join(' ')} ${f.status.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedLevel, selectedDomain, query]);

  const hasFilters = selectedLevel !== 'Tous' || selectedDomain !== 'Tous' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedLevel('Tous');
    setSelectedDomain('Tous');
    setQuery('');
  };

  return (
    <div className="bg-white">
      {/* En-tête éditorial */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
            Catalogue officiel — MFR • CFA • IFAP Saint-Sauveur-Villages
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820]">
            Nos formations par alternance
          </h1>
          <p className="text-base sm:text-lg text-[#222C36] max-w-3xl leading-relaxed">
            Explorez nos parcours diplômants et certifiants de la 4e aux adultes. Chaque fiche présente le rythme précis entre la MFR et l’entreprise, les prérequis, les débouchés et une plaquette téléchargeable.
          </p>
        </div>
      </section>

      {/* Barre de recherche & filtres instantanés */}
      <section aria-label="Filtres de recherche des formations" className="py-8 bg-[#F7F4EF] border-b border-[#EDE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5 relative">
              <label htmlFor="formation-search" className="sr-only">
                Rechercher une formation ou un métier
              </label>
              <Search
                className="w-4 h-4 text-[#687584] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="formation-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un métier, diplôme (ex. crèche, SAPAT, VAE…)"
                className="w-full rounded-xl bg-white border border-[#DFD7CD] pl-11 pr-4 py-3 text-sm text-[#101820] placeholder:text-[#687584] focus:border-[#8B651B]"
              />
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4A5562] mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
                Niveau :
              </span>
              {LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#101820] text-white border-[#101820]'
                        : 'bg-white text-[#222C36] border-[#DFD7CD] hover:border-[#CEAB5D]'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DFD7CD]/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4A5562] mr-1">
                <Filter className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
                Domaine :
              </span>
              {DOMAINS.map((dom) => {
                const active = selectedDomain === dom;
                return (
                  <button
                    key={dom}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedDomain(dom)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#CEAB5D] text-[#101820] border-[#BFA051]'
                        : 'bg-white text-[#4A5562] border-[#DFD7CD] hover:text-[#101820]'
                    }`}
                  >
                    {dom}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-[#4A5562]">
              <span aria-live="polite">
                <strong>{filteredFormations.length}</strong> formation
                {filteredFormations.length > 1 ? 's' : ''} trouvée
                {filteredFormations.length > 1 ? 's' : ''}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[#6E4F14] font-bold hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Réinitialiser
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Résultats du catalogue */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredFormations.length === 0 ? (
            <div className="rounded-3xl bg-[#FBF7EE] border border-[#E6D19F] p-10 text-center space-y-4">
              <h2 className="font-display text-xl font-bold text-[#101820]">
                Aucune formation ne correspond exactement à ces critères
              </h2>
              <p className="text-sm text-[#4A5562] max-w-md mx-auto">
                Essayez d’élargir vos filtres ou contactez notre équipe : nous construisons aussi des passerelles personnalisées au sein du réseau MFR de la Manche.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2.5 rounded-xl bg-[#101820] text-white text-sm font-bold cursor-pointer"
                >
                  Afficher toutes les formations
                </button>
                <button
                  type="button"
                  onClick={onGoToContact}
                  className="px-4 py-2.5 rounded-xl bg-[#CEAB5D] text-[#101820] text-sm font-bold cursor-pointer"
                >
                  Être conseillé par l’équipe
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFormations.map((formation) => (
                <FormationCard
                  key={formation.id}
                  formation={formation}
                  onSelect={onSelectFormation}
                />
              ))}
            </div>
          )}

          {/* Encadré d'aide à l'orientation & accessibilité handicap */}
          <div className="rounded-3xl bg-[#101820] text-white p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ECC747]">
                Besoin d’un conseil personnalisé ?
              </p>
              <h2 className="font-display text-2xl font-bold text-white">
                Hésitation entre deux diplômes, reconversion ou aménagement spécifique ?
              </h2>
              <p className="text-sm text-[#CBD4DD] leading-relaxed">
                Toutes nos formations sont accessibles aux personnes en situation de handicap : notre référent handicap étudie avec vous les adaptations pédagogiques et matérielles possibles dès l’entretien.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onGoToContact}
                className="px-6 py-3.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors cursor-pointer"
              >
                Prendre un rendez-vous d’orientation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
