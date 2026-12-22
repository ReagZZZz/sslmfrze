import React from 'react';
import {
  BedDouble,
  Clock,
  Compass,
  Globe2,
  Heart,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { PartnerLogos } from '../components/PartnerLogos';

interface VieMfrPageProps {
  onGoToContact: () => void;
}

const DAILY_SCHEDULE = [
  { time: '07h15 – 08h15', title: 'Réveil & petit-déjeuner', detail: 'Un démarrage calme autour d’un petit-déjeuner équilibré préparé à la MFR.' },
  { time: '08h30 – 12h15', title: 'Cours & ateliers pratiques', detail: 'En groupes de 15 à 20 élèves : matières générales, mises en commun de stage et travaux pratiques.' },
  { time: '12h15 – 13h30', title: 'Déjeuner cuisiné sur place', detail: 'Repas chauds élaborés par notre équipe de cuisine avec des produits locaux de la Manche.' },
  { time: '13h30 – 17h15', title: 'Projets professionnels & sorties', detail: 'Interventions de professionnels, visites de terrain, ateliers petite enfance ou sport.' },
  { time: '17h30 – 19h00', title: 'Étude accompagnée & détente', detail: 'Temps calme d’aide aux devoirs encadré par un formateur, suivi d’un moment au foyer.' },
  { time: '19h15 – 22h00', title: 'Dîner, veillées & coucher', detail: 'Animations sportives, jeux de société, soirées thématiques puis retour au calme dans les chambres.' },
];

export const VieMfrPage: React.FC<VieMfrPageProps> = ({ onGoToContact }) => {
  return (
    <div className="bg-white">
      {/* En-tête */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Un lieu de vie autant qu’un lieu d’apprentissage
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820] leading-tight">
              La vie à la MFR de Saint-Sauveur-Villages
            </h1>
            <p className="text-base sm:text-lg text-[#222C36] leading-relaxed">
              Située au calme dans le bocage de la Manche, entre Coutances et Saint-Lô, notre Maison accueille les jeunes et les adultes dans une ambiance familiale, bienveillante et responsabilisante.
            </p>
            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors cursor-pointer"
            >
              Venir visiter l’établissement
            </button>
          </div>

          <figure className="lg:col-span-6">
            <img
              src="/images/mfr-vie-campus.jpg"
              alt="Jeunes réunis dans un espace de vie lumineux de la MFR pour échanger en petit groupe"
              className="w-full aspect-[4/3] object-cover rounded-3xl border border-[#DFD7CD] shadow-md"
            />
            <figcaption className="text-xs text-[#4A5562] mt-2">
              Espaces de vie collective et temps d’échange dans un cadre familial au cœur de la Manche
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4 piliers de la vie quotidienne avec visuels issus de la charte MFR */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: BedDouble,
              badge: 'Internat résidentiel',
              title: 'Un internat rassurant pour gagner en autonomie',
              text: 'Les semaines à la MFR, les élèves peuvent vivre à l’internat (chambres partagées lumineuses, foyer convivial, espaces de travail). Encadrée chaque soir par notre équipe éducative, la vie résidentielle forge des amitiés solides et apprend le respect du collectif.',
              tone: 'bg-[#EDF5F0] text-[#224B38]',
              image: '/images/mfr-veillees-internat.jpg',
              imageAlt: 'Élèves partageant une partie de cartes lors d’une veillée conviviale à l’internat',
            },
            {
              icon: UtensilsCrossed,
              badge: 'Cadre d’études & restauration',
              title: 'Des espaces lumineux et des repas cuisinés sur place',
              text: 'Notre cuisine interne privilégie les produits de saison et les producteurs normands. Entre les cours en petits groupes et les repas pris ensemble, chacun trouve un cadre structurant et chaleureux loin des grandes structures anonymes.',
              tone: 'bg-[#FBF7EE] text-[#6E4F14]',
              image: '/images/mfr-salle-classe.jpg',
              imageAlt: 'Salle de travail lumineuse en bois propice aux cours et projets en petits groupes',
            },
            {
              icon: Globe2,
              badge: 'Ouverture & Erasmus+',
              title: 'Projets pédagogiques, sorties et mobilité européenne',
              text: 'Visites de structures professionnelles, actions solidaires intergénérationnelles, voyages d’étude et stages européens soutenus par Erasmus+ : chaque promotion vit des expériences concrètes qui élargissent ses horizons.',
              tone: 'bg-[#ECF2F7] text-[#203B50]',
              image: '/images/mfr-mobilite-erasmus.jpg',
              imageAlt: 'Groupe de jeunes consultant un plan lors d’un voyage d’étude et d’une mobilité Erasmus+',
            },
            {
              icon: Heart,
              badge: 'Encadrement humain',
              title: 'Une équipe proche des jeunes et des familles',
              text: 'Formateurs moniteurs, maîtresses de maison, personnel de vie résidentielle et direction : toute l’équipe travaille main dans la main avec les parents. Chaque élève est écouté, encouragé et accompagné dans ses réussites comme dans ses questionnements.',
              tone: 'bg-[#FBF0EC] text-[#7E341D]',
              image: '/images/mfr-etudiants-echanges.jpg',
              imageAlt: 'Jeunes discutant avec enthousiasme autour d’une table entre deux activités',
            },
          ].map(({ icon: Icon, badge, title, text, tone, image, imageAlt }) => (
            <article
              key={title}
              className="rounded-3xl bg-white border border-[#DFD7CD] overflow-hidden shadow-xs flex flex-col"
            >
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="w-full aspect-[16/9] object-cover"
              />
              <div className="p-6 sm:p-7 space-y-3.5 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${tone}`}>{badge}</span>
                  <Icon className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#101820]">{title}</h2>
                <p className="text-sm sm:text-base text-[#4A5562] leading-relaxed">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Journée type à la MFR */}
      <section className="py-16 bg-[#F7F4EF] border-y border-[#EDE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Repères concrets pour les familles
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101820]">
              Une journée type en semaine à la MFR
            </h2>
            <p className="text-sm sm:text-base text-[#4A5562]">
              Un rythme structuré qui équilibre apprentissages, temps de partage et repos.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DAILY_SCHEDULE.map((slot) => (
              <li
                key={slot.time}
                className="rounded-2xl bg-white border border-[#DFD7CD] p-5 space-y-2.5"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E4F14] bg-[#FBF7EE] px-2.5 py-1 rounded-lg border border-[#E6D19F]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {slot.time}
                </div>
                <h3 className="font-display text-base font-bold text-[#101820]">{slot.title}</h3>
                <p className="text-sm text-[#4A5562] leading-relaxed">{slot.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Plateaux techniques & Labels qualité */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-5">
            <img
              src="/images/mfr-sapat-accompagnement.jpg"
              alt="Accompagnement bienveillant auprès d’une personne âgée en situation professionnelle"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-3xl border border-[#DFD7CD]"
            />
            <figcaption className="text-xs text-[#4A5562] mt-2">
              Plateaux techniques dédiés et mises en situation concrètes dans les métiers de l’humain
            </figcaption>
          </figure>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
                Qualité, RSE & Engagement territorial
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101820]">
                Des équipements métiers dédiés et des engagements certifiés
              </h2>
              <p className="text-base text-[#4A5562] leading-relaxed">
                Nos locaux disposent de salles spécialisées (puériculture, soins d’hygiène, cuisine pédagogique, espaces numériques) permettant aux élèves et stagiaires de s’exercer en conditions réelles avant d’intervenir sur le terrain.
              </p>
            </div>

            <PartnerLogos variant="detailed" />

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#222C36]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Users className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                Classes de 15 à 20 apprenants
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Compass className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                Location de salles possible le week-end
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Sparkles className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                Réseau national de 430 MFR
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
