import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronDown,
  GraduationCap,
  HeartHandshake,
  Home as HomeIcon,
  Quote,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FORMATIONS,
  Formation,
  FormationLevel,
  KEY_FIGURES,
  NEWS_EVENTS,
  PROFILE_GUIDANCE,
  PageId,
  TESTIMONIALS,
  UserProfile,
} from '../data/mfrData';
import { AlternanceVisual } from '../components/AlternanceVisual';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FormationCard } from '../components/FormationCard';
import { PartnerLogos } from '../components/PartnerLogos';

interface HomePageProps {
  selectedProfile: UserProfile;
  onSelectProfile: (profile: UserProfile) => void;
  onNavigate: (page: PageId, filterLevel?: FormationLevel) => void;
  onSelectFormation: (formation: Formation) => void;
}

const HOME_FORMATION_ORDER = [
  '4e-3e',
  'cap-aepe',
  'bac-pro-sapat',
  'de-auxiliaire-puericulture',
  'bts-reseau-normandie',
  'formation-continue',
];

const ORDERED_HOME_FORMATIONS = [...FORMATIONS].sort((a, b) => {
  const idxA = HOME_FORMATION_ORDER.indexOf(a.id);
  const idxB = HOME_FORMATION_ORDER.indexOf(b.id);
  return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
});

export const HomePage: React.FC<HomePageProps> = ({
  selectedProfile,
  onSelectProfile,
  onNavigate,
  onSelectFormation,
}) => {
  const [selectedFormationId, setSelectedFormationId] = useState<string>('toutes');
  const [faqCategory, setFaqCategory] = useState<'Toutes' | 'Général' | 'Alternance' | 'Inscription' | 'Internat'>('Toutes');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const profileData = PROFILE_GUIDANCE[selectedProfile];

  const visibleFormations =
    selectedFormationId === 'toutes'
      ? ORDERED_HOME_FORMATIONS
      : ORDERED_HOME_FORMATIONS.filter((f) => f.id === selectedFormationId);

  const visibleFaq =
    faqCategory === 'Toutes'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === faqCategory);

  return (
    <div className="space-y-0">
      {/* =================================================================
          1. HERO SECTION LUMINEUSE + PARCOURS GUIDÉ WEB 5.0 (« JE SUIS… »)
         ================================================================= */}
      <section className="relative bg-gradient-to-b from-[#FBF7EE] via-[#F7F4EF]/65 to-white pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-[#EDE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Colonne texte & CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mfr-accent text-sm sm:text-base text-[#8B651B] tracking-wide">
                  Cultivons les réussites
                </span>
                <span className="text-[#DFD7CD]" aria-hidden="true">•</span>
                <p className="text-xs font-bold uppercase tracking-widest text-[#4A5562]">
                  MFR • CFA • IFAP — Manche (50)
                </p>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#101820] leading-[1.15]">
                Réussir autrement par l’alternance à Saint-Sauveur-Villages
              </h1>

              <p className="text-base sm:text-lg text-[#222C36] leading-relaxed max-w-xl">
                De la 4e au Diplôme d’État et en formation continue, la Maison Familiale Rurale vous accompagne dans un établissement chaleureux à taille humaine, où chaque semaine sur le terrain éclaire votre avenir.
              </p>

              {/* Double CTA principal */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm sm:text-base shadow-sm transition-all cursor-pointer"
                >
                  Découvrir nos formations
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#101820] hover:bg-[#222C36] text-white font-bold text-sm sm:text-base shadow-sm transition-all cursor-pointer"
                >
                  Portes Ouvertes / Pré-inscription
                </button>
              </div>
            </div>

            {/* Colonne Photographie authentique MFR */}
            <div className="lg:col-span-6">
              <figure className="relative">
                <div className="overflow-hidden rounded-3xl border border-[#DFD7CD] shadow-lg bg-white">
                  <img
                    src="/images/mfr-hero-students.jpg"
                    alt="Groupe de jeunes en formation par alternance avançant ensemble sous l'emblème MFR"
                    className="w-full aspect-[16/10] object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs text-[#4A5562] px-1">
                  <span>L’esprit MFR — Des promotions à taille humaine tournées vers l’avenir</span>
                  <span className="font-semibold text-[#8B651B] shrink-0">Saint-Sauveur-Villages (50)</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* ===============================================================
              SÉLECTEUR RAPIDE WEB 5.0 « JE SUIS… » (ÉLÈVE / PARENT / ENTREPRISE)
             =============================================================== */}
          <div
            aria-label="Parcours personnalisé selon votre profil"
            className="mt-12 rounded-3xl bg-white border border-[#DFD7CD] shadow-md p-5 sm:p-7"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#EDE6DC]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8B651B]">
                  Parcours guidé — Accès direct en 1 clic
                </p>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#101820]">
                  Pour aller à l’essentiel, qui êtes-vous ?
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Sélectionner votre profil"
                className="inline-flex flex-wrap gap-2 bg-[#F7F4EF] p-1.5 rounded-2xl border border-[#EDE6DC]"
              >
                {(
                  [
                    { id: 'eleve', label: 'Élève / Jeune', icon: GraduationCap },
                    { id: 'parent', label: 'Parent', icon: Users },
                    { id: 'entreprise', label: 'Entreprise', icon: Building2 },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = selectedProfile === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectProfile(id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#101820] text-white shadow-xs'
                          : 'text-[#222C36] hover:bg-white'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${active ? 'text-[#ECC747]' : 'text-[#8B651B]'}`}
                        aria-hidden="true"
                      />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contenu adapté dynamiquement */}
            <div
              role="tabpanel"
              key={selectedProfile}
              className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-fade-up"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#8B651B]">
                  {profileData.eyebrow}
                </div>
                <h3 className="font-display text-xl font-bold text-[#101820] leading-snug">
                  {profileData.headline}
                </h3>
                <p className="text-sm text-[#4A5562] leading-relaxed">
                  {profileData.description}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(profileData.primaryCta.target, profileData.primaryCta.filterLevel)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors cursor-pointer"
                  >
                    {profileData.primaryCta.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(profileData.secondaryCta.target)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F7F4EF] hover:bg-[#EDE6DC] text-[#101820] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {profileData.secondaryCta.label}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {profileData.quickLinks.map((ql) => (
                  <button
                    key={ql.title}
                    type="button"
                    onClick={() => onNavigate(ql.target, ql.filterLevel)}
                    className="group text-left rounded-2xl bg-[#F7F4EF] hover:bg-[#FBF7EE] border border-[#EDE6DC] hover:border-[#CEAB5D] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="font-display text-sm font-bold text-[#101820] group-hover:text-[#6E4F14]">
                        {ql.title}
                      </div>
                      <p className="text-xs text-[#4A5562] leading-relaxed">{ql.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8B651B]">
                      Accéder
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. CHIFFRES CLÉS ANIMÉS (FOND ANTHRACITE OFFICIEL #101820)
         ================================================================= */}
      <section aria-labelledby="chiffres-cles-title" className="bg-[#101820] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#ECC747]">
                Résultats & Engagement Qualiopi
              </p>
              <h2
                id="chiffres-cles-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
              >
                La preuve par l’accompagnement au quotidien
              </h2>
            </div>
            <p className="text-sm text-[#CBD4DD] max-w-md">
              Des indicateurs transparents, issus du suivi annuel de nos promotions et de nos entreprises partenaires dans la Manche.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KEY_FIGURES.map((fig) => (
              <div
                key={fig.label}
                className="rounded-2xl bg-white/6 border border-white/10 p-6 space-y-2"
              >
                <div className="font-display text-4xl font-extrabold text-[#ECC747]">
                  <AnimatedCounter value={fig.value} prefix={fig.prefix} suffix={fig.suffix} />
                </div>
                <div className="text-base font-bold text-white">{fig.label}</div>
                <p className="text-xs text-[#CBD4DD] leading-relaxed">{fig.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          3. APERÇU DES FILIÈRES FILTRABLES
         ================================================================= */}
      <section aria-labelledby="filieres-title" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
                Explorateur de formations
              </p>
              <h2
                id="filieres-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#101820]"
              >
                Des parcours concrets, du collège au Diplôme d’État et aux adultes
              </h2>
              <p className="text-base text-[#4A5562]">
                Sélectionnez une formation pour aller à l’essentiel ou comparez l’ensemble de nos parcours.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('formations')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F7F4EF] hover:bg-[#EDE6DC] text-[#101820] font-bold text-sm self-start lg:self-end transition-colors cursor-pointer"
            >
              Voir tout le catalogue détaillé
              <ArrowRight className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
            </button>
          </div>

          {/* Tri direct par formation */}
          <div
            role="tablist"
            aria-label="Trier par formation"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFormationId === 'toutes'}
              onClick={() => setSelectedFormationId('toutes')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                selectedFormationId === 'toutes'
                  ? 'bg-[#101820] text-white border-[#101820]'
                  : 'bg-white text-[#222C36] border-[#DFD7CD] hover:border-[#CEAB5D] hover:bg-[#FBF7EE]'
              }`}
            >
              Toutes ({ORDERED_HOME_FORMATIONS.length})
            </button>
            {ORDERED_HOME_FORMATIONS.map((formation) => {
              const active = selectedFormationId === formation.id;
              return (
                <button
                  key={formation.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFormationId(formation.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#101820] text-white border-[#101820]'
                      : 'bg-white text-[#222C36] border-[#DFD7CD] hover:border-[#CEAB5D] hover:bg-[#FBF7EE]'
                  }`}
                >
                  {formation.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Grille aérée des formations (2 colonnes max pour rester lisible) */}
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleFormations.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'
            }`}
          >
            {visibleFormations.map((formation) => (
              <FormationCard
                key={formation.id}
                formation={formation}
                onSelect={onSelectFormation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. COMMENT FONCTIONNE LA MFR ? (PÉDAGOGIE VISUELLE DE L'ALTERNANCE)
         ================================================================= */}
      <section
        id="pedagogie-mfr"
        aria-labelledby="pedagogie-title"
        className="py-16 lg:py-20 bg-[#F7F4EF] border-y border-[#EDE6DC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              La pédagogie MFR expliquée simplement
            </p>
            <h2
              id="pedagogie-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#101820]"
            >
              Comment fonctionne une année à la MFR ?
            </h2>
            <p className="text-base text-[#222C36] leading-relaxed">
              À la MFR de Saint-Sauveur-Villages, on n’apprend pas uniquement dans des livres. L’alternance relie ce que le jeune vit en stage ou en entreprise aux cours de la semaine, dans un climat de confiance partagé avec les familles.
            </p>
          </div>

          <AlternanceVisual />

          {/* 3 piliers humains */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {[
              {
                icon: UserCheck,
                title: 'Un suivi vraiment individualisé',
                text: 'Chaque élève bénéficie d’un formateur référent, de bilans réguliers avec ses parents et d’un accompagnement concret dans la recherche de stages et de contrats.',
              },
              {
                icon: HomeIcon,
                title: 'Internat chaleureux & vie de groupe',
                text: 'Cuisinés sur place, les repas, les études accompagnées et les veillées sportives ou culturelles aident chaque jeune à gagner en autonomie et à se faire de vrais amis.',
              },
              {
                icon: HeartHandshake,
                title: 'Une association familiale de proximité',
                text: 'Administrée par des parents et des professionnels du territoire, notre MFR est à l’écoute des besoins réels de la Manche depuis des générations.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-white border border-[#DFD7CD] p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FBF7EE] border border-[#E6D19F] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#101820]">{title}</h3>
                <p className="text-sm text-[#4A5562] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* Galerie photo issue du territoire graphique MFR */}
          <div className="pt-4 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-mfr-accent text-sm text-[#8B651B]">Place à l’esprit de famille !</p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101820] mt-0.5">
                  La vie en MFR et sur le terrain en images
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('vie-mfr')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6E4F14] hover:text-[#101820] transition-colors self-start sm:self-end cursor-pointer"
              >
                Découvrir la vie à la MFR
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  src: '/images/mfr-vie-campus.jpg',
                  alt: 'Jeunes réunis dans un espace commun lumineux pour échanger et travailler ensemble',
                  caption: 'Vie collective & espaces d’échange',
                },
                {
                  src: '/images/mfr-sapat-accompagnement.jpg',
                  alt: 'Jeune en formation accompagnant une personne âgée dans un moment convivial',
                  caption: 'Services aux personnes & lien humain',
                },
                {
                  src: '/images/mfr-veillees-internat.jpg',
                  alt: 'Élèves partageant une partie de cartes autour d’une grande table en bois à l’internat',
                  caption: 'Internat & veillées éducatives',
                },
                {
                  src: '/images/mfr-mobilite-erasmus.jpg',
                  alt: 'Groupe de jeunes consultant un plan lors d’un voyage d’étude et de mobilité européenne',
                  caption: 'Sorties, voyages & Erasmus+',
                },
              ].map((photo) => (
                <figure
                  key={photo.src}
                  className="rounded-2xl overflow-hidden bg-white border border-[#DFD7CD] shadow-xs"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs font-medium text-[#222C36]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. TÉMOIGNAGES AUTHENTIQUES (ÉLÈVES, PARENTS, MAÎTRES DE STAGE)
         ================================================================= */}
      <section aria-labelledby="temoignages-title" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Paroles vraies
            </p>
            <h2
              id="temoignages-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#101820]"
            >
              Ce qu’en disent nos jeunes, les familles et les professionnels
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, index) => {
              const isDark = index === 0 || index === 3;
              return (
                <figure
                  key={t.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 border ${
                    isDark
                      ? 'bg-[#101820] text-white border-[#222C36]'
                      : 'bg-[#FBF7EE] text-[#101820] border-[#E6D19F]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Quote
                        className={`w-7 h-7 ${isDark ? 'text-[#CEAB5D]' : 'text-[#8B651B]'}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-lg ${
                          isDark
                            ? 'bg-white/10 text-[#ECC747]'
                            : 'bg-white text-[#6E4F14] border border-[#E6D19F]'
                        }`}
                      >
                        {t.formationTag}
                      </span>
                    </div>
                    <blockquote className="text-base leading-relaxed font-normal">
                      « {t.quote} »
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-current/10">
                    <div className="font-display font-bold text-base">{t.author}</div>
                    <div className={`text-xs mt-0.5 ${isDark ? 'text-[#CBD4DD]' : 'text-[#4A5562]'}`}>
                      {t.role}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          6. ACTUALITÉS & PROCHAINES PORTES OUVERTES
         ================================================================= */}
      <section
        aria-labelledby="actus-title"
        className="py-16 lg:py-20 bg-[#FBF7EE] border-t border-[#E6D19F]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mfr-accent text-sm text-[#8B651B]">
                Portes Ouvertes &amp; Agenda
              </p>
              <h2
                id="actus-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#101820] mt-1"
              >
                Actualités &amp; Prochaines Portes Ouvertes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors self-start md:self-end cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Réserver ma visite aux Portes Ouvertes
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {NEWS_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-4 border ${
                  ev.highlight
                    ? 'bg-[#101820] text-white border-[#101820] shadow-md'
                    : 'bg-white text-[#101820] border-[#DFD7CD]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span
                      className={`px-2.5 py-1 rounded-lg ${
                        ev.highlight
                          ? 'bg-[#CEAB5D] text-[#101820]'
                          : 'bg-[#F7F4EF] text-[#6E4F14]'
                      }`}
                    >
                      {ev.type}
                    </span>
                    <span className={ev.highlight ? 'text-[#ECC747]' : 'text-[#8B651B]'}>
                      {ev.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug">{ev.title}</h3>
                  <p className={`text-sm leading-relaxed ${ev.highlight ? 'text-[#CBD4DD]' : 'text-[#4A5562]'}`}>
                    {ev.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-current/10 text-xs">
                  <span className={ev.highlight ? 'text-[#EDE6DC]' : 'text-[#687584]'}>
                    {ev.time ? `Horaires : ${ev.time}` : 'MFR Saint-Sauveur-Villages'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(ev.type === 'Portes Ouvertes' ? 'contact' : 'vie-mfr')}
                    className={`inline-flex items-center gap-1 font-bold cursor-pointer ${
                      ev.highlight
                        ? 'text-[#ECC747] hover:text-white'
                        : 'text-[#6E4F14] hover:text-[#101820]'
                    }`}
                  >
                    {ev.type === 'Portes Ouvertes' ? 'S’inscrire' : 'En savoir plus'}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          7. QUESTIONS FRÉQUENTES (SYNCHRONISÉES AVEC LE JSON-LD FAQPage)
         ================================================================= */}
      <section aria-labelledby="faq-title" className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Réponses claires & sans jargon
            </p>
            <h2
              id="faq-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#101820]"
            >
              Questions fréquentes sur la MFR
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {(['Toutes', 'Général', 'Alternance', 'Inscription', 'Internat'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    faqCategory === cat
                      ? 'bg-[#101820] text-white border-[#101820]'
                      : 'bg-[#F7F4EF] text-[#222C36] border-[#EDE6DC] hover:border-[#CEAB5D]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="space-y-3">
            {visibleFaq.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#DFD7CD] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7F4EF]/60 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-bold text-base text-[#101820]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8B651B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#222C36] leading-relaxed border-t border-[#EDE6DC] pt-3.5 bg-[#FBF7EE]/50">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Appel à l'action final rassurant avec illustration gravure MFR */}
          <div className="rounded-3xl bg-[#F7F4EF] border border-[#DFD7CD] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-center gap-5">
              <img
                src="/images/illustrations/mfr-gravure-pouce.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="hidden sm:block h-16 w-auto object-contain opacity-85 shrink-0"
              />
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B651B]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Une question précise sur votre parcours ?
                </div>
                <h3 className="font-display text-xl font-bold text-[#101820]">
                  Parlons-en simplement lors d’un échange individuel
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm shrink-0 transition-colors cursor-pointer"
            >
              Contacter la MFR
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. LABELS, CERTIFICATIONS & PARTENAIRES INSTITUTIONNELS
         ================================================================= */}
      <section
        aria-labelledby="partenaires-title"
        className="py-12 lg:py-16 bg-[#F7F4EF] border-t border-[#EDE6DC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Gages de qualité &amp; ancrage territorial
            </p>
            <h2
              id="partenaires-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#101820]"
            >
              Nos certifications, labels &amp; partenaires institutionnels
            </h2>
          </div>
          <PartnerLogos variant="strip" />
        </div>
      </section>
    </div>
  );
};
