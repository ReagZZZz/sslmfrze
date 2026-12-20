import React, { useState } from 'react';
import { BookOpen, Briefcase, CheckCircle2, Compass, Home, Users } from 'lucide-react';
import { FORMATIONS } from '../data/mfrData';

const PEDAGOGY_STEPS = [
  {
    step: '01',
    title: 'Préparation à la MFR',
    subtitle: 'Comprendre avant d’agir',
    icon: BookOpen,
    description:
      'En petits groupes de 15 à 20 élèves, on acquiert les bases théoriques, les gestes professionnels sur nos plateaux techniques et on prépare ensemble les objectifs concrets du prochain stage.',
    highlight: 'Cours concrets, ateliers pratiques et préparation du plan d’étude.',
  },
  {
    step: '02',
    title: 'Immersion en entreprise',
    subtitle: 'Apprendre sur le terrain',
    icon: Briefcase,
    description:
      'Pendant 1 à 2 semaines (ou en contrat d’apprentissage), le jeune rejoint une structure partenaire de la Manche (crèche, école, EHPAD, entreprise…) accompagné par un maître de stage attentif.',
    highlight: 'Visite régulière du formateur MFR sur le lieu de stage ou d’apprentissage.',
  },
  {
    step: '03',
    title: 'Mise en commun & analyse',
    subtitle: 'Transformer le vécu en savoirs',
    icon: Users,
    description:
      'De retour à Saint-Sauveur-Villages, chaque élève partage ses découvertes de terrain. Les formateurs relient directement ces situations réelles aux cours généraux et professionnels.',
    highlight: 'L’expérience de terrain devient le moteur des progrès scolaires.',
  },
  {
    step: '04',
    title: 'Suivi individuel & vie de groupe',
    subtitle: 'Grandir dans un cadre rassurant',
    icon: Home,
    description:
      'Entretiens réguliers avec la famille, études accompagnées le soir à l’internat, projets collectifs et sorties : chaque jeune gagne en autonomie, en confiance et construit un vrai projet d’avenir.',
    highlight: 'Lien permanent Famille • Jeune • Entreprise • Formateur.',
  },
];

export const AlternanceVisual: React.FC = () => {
  const selectableFormations = FORMATIONS.slice(0, 4);
  const [selectedFormationId, setSelectedFormationId] = useState(selectableFormations[0].id);
  const [activeStep, setActiveStep] = useState(0);

  const selectedFormation =
    selectableFormations.find((f) => f.id === selectedFormationId) ?? selectableFormations[0];

  const currentStep = PEDAGOGY_STEPS[activeStep];
  const StepIcon = currentStep.icon;

  return (
    <div className="space-y-10">
      {/* Bloc 1 : Frise interactive du rythme d'alternance */}
      <div className="rounded-3xl bg-white border border-[#DFD7CD] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#EDE6DC]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8B651B] mb-1">
              Visualiser un trimestre type
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101820]">
              Comment s’organisent les semaines à la MFR et en entreprise ?
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Choisir une formation pour visualiser son rythme d'alternance"
            className="flex flex-wrap gap-2"
          >
            {selectableFormations.map((formation) => {
              const isSelected = formation.id === selectedFormation.id;
              return (
                <button
                  key={formation.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFormationId(formation.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#101820] text-white shadow-xs'
                      : 'bg-[#F7F4EF] text-[#222C36] hover:bg-[#EDE6DC]'
                  }`}
                >
                  {formation.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frise visuelle de 12 semaines */}
        <div className="pt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="font-semibold text-[#101820]">{selectedFormation.scheduleLabel}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#4A5562]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#CEAB5D] inline-block" aria-hidden="true" />
                Semaine à la MFR ({selectedFormation.mfrSharePercent} %)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#2B4C65] inline-block" aria-hidden="true" />
                Semaine en entreprise ({selectedFormation.companySharePercent} %)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#DFD7CD] inline-block" aria-hidden="true" />
                Vacances / Congés
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-6 sm:grid-cols-12 gap-2"
            aria-label={`Exemple de calendrier sur 12 semaines pour ${selectedFormation.shortTitle}`}
          >
            {selectedFormation.termPattern.map((slot, index) => {
              const styles =
                slot === 'mfr'
                  ? 'bg-[#CEAB5D] text-[#101820] border-[#BFA051]'
                  : slot === 'entreprise'
                  ? 'bg-[#2B4C65] text-white border-[#203B50]'
                  : 'bg-[#EDE6DC] text-[#4A5562] border-[#DFD7CD]';
              const label = slot === 'mfr' ? 'MFR' : slot === 'entreprise' ? 'Entr.' : 'Congés';

              return (
                <div
                  key={`${selectedFormation.id}-w-${index}`}
                  className={`rounded-xl border px-2 py-3 text-center transition-transform duration-200 hover:-translate-y-0.5 ${styles}`}
                >
                  <div className="text-[10px] font-bold opacity-80">S{index + 1}</div>
                  <div className="text-xs font-bold mt-1">{label}</div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#4A5562] flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#8B651B] shrink-0" aria-hidden="true" />
            <span>
              <strong>Bon à savoir :</strong> {selectedFormation.internshipWindow}. Un calendrier annuel précis est remis dès l’entretien de pré-inscription.
            </span>
          </p>
        </div>
      </div>

      {/* Bloc 2 : Timeline pédagogique interactive en 4 temps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-5 flex flex-col gap-2.5"
          role="tablist"
          aria-label="Les 4 étapes de la pédagogie MFR"
        >
          {PEDAGOGY_STEPS.map((item, idx) => {
            const active = idx === activeStep;
            const Icon = item.icon;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left rounded-2xl p-4 border transition-all flex items-center gap-4 cursor-pointer ${
                  active
                    ? 'bg-[#101820] text-white border-[#101820] shadow-md'
                    : 'bg-white text-[#101820] border-[#DFD7CD] hover:border-[#CEAB5D] hover:bg-[#FBF7EE]'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-display font-bold text-sm ${
                    active ? 'bg-[#CEAB5D] text-[#101820]' : 'bg-[#F7F4EF] text-[#8B651B]'
                  }`}
                >
                  {item.step}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-base leading-snug">{item.title}</div>
                  <div className={`text-xs mt-0.5 ${active ? 'text-[#CBD4DD]' : 'text-[#4A5562]'}`}>
                    {item.subtitle}
                  </div>
                </div>
                <Icon
                  className={`w-5 h-5 shrink-0 ${active ? 'text-[#ECC747]' : 'text-[#8B651B]'}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="lg:col-span-7 rounded-3xl bg-[#FBF7EE] border border-[#E6D19F] p-6 sm:p-8 flex flex-col justify-between gap-6 animate-fade-up"
          key={currentStep.step}
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 border border-[#E6D19F] text-xs font-bold text-[#6E4F14]">
              <StepIcon className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Étape {currentStep.step} sur 04 — Le cycle pédagogique MFR
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101820]">
              {currentStep.title}
            </h3>
            <p className="text-base leading-relaxed text-[#222C36]">{currentStep.description}</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#DFD7CD] p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2F634A] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-[#101820]">
              <span className="font-bold">Ce que ça change concrètement : </span>
              {currentStep.highlight}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
