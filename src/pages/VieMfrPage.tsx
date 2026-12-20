import React from 'react';
import {
  BedDouble,
  Clock,
  Compass,
  Globe2,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { MFR_INFO } from '../data/mfrData';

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
              alt="Salle commune et foyer lumineux de la MFR donnant sur la campagne normande, où les élèves échangent autour d'une grande table en bois"
              className="w-full aspect-[4/3] object-cover rounded-3xl border border-[#DFD7CD] shadow-md"
            />
            <figcaption className="text-xs text-[#687584] mt-2">
              Photographie illustrative — Espaces de vie collective et salles d’étude donnant sur le bocage manchois
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4 piliers de la vie quotidienne */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: BedDouble,
              badge: 'Internat résidentiel',
              title: 'Un internat rassurant pour gagner en autonomie',
              text: 'Les semaines à la MFR, les élèves peuvent vivre à l’internat (chambres partagées lumineuses, foyer convivial, espaces de travail). Encadrée chaque soir par notre équipe éducative, la vie résidentielle forge des amitiés solides et apprend le respect du collectif.',
              tone: 'bg-[#EDF5F0] text-[#224B38]',
            },
            {
              icon: UtensilsCrossed,
              badge: 'Restauration maison',
              title: 'Des repas préparés sur place, frais et équilibrés',
              text: 'Notre cuisine interne privilégie les produits de saison et les producteurs normands. Les repas sont pris ensemble, favorisant le dialogue entre jeunes et formateurs dans un esprit convivial loin des grandes cantines anonymes.',
              tone: 'bg-[#FBF7EE] text-[#6E4F14]',
            },
            {
              icon: Globe2,
              badge: 'Ouverture & Erasmus+',
              title: 'Projets pédagogiques, sorties et mobilité européenne',
              text: 'Visites de structures professionnelles, actions solidaires intergénérationnelles, voyages d’étude et stages européens soutenus par Erasmus+ : chaque promotion vit des expériences concrètes qui élargissent ses horizons.',
              tone: 'bg-[#ECF2F7] text-[#203B50]',
            },
            {
              icon: Heart,
              badge: 'Encadrement humain',
              title: 'Une équipe proche des jeunes et des familles',
              text: 'Formateurs moniteurs, maîtresses de maison, personnel de vie résidentielle et direction : toute l’équipe travaille main dans la main avec les parents. Chaque élève est écouté, encouragé et accompagné dans ses réussites comme dans ses questionnements.',
              tone: 'bg-[#FBF0EC] text-[#7E341D]',
            },
          ].map(({ icon: Icon, badge, title, text, tone }) => (
            <article
              key={title}
              className="rounded-3xl bg-white border border-[#DFD7CD] p-6 sm:p-8 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold ${tone}`}>{badge}</span>
                <Icon className="w-6 h-6 text-[#8B651B]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#101820]">{title}</h2>
              <p className="text-sm sm:text-base text-[#4A5562] leading-relaxed">{text}</p>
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
              src="/images/mfr-petite-enfance.jpg"
              alt="Atelier pédagogique petite enfance équipé de matériel d'éveil en bois naturel"
              className="w-full aspect-[4/3] object-cover rounded-3xl border border-[#DFD7CD]"
            />
            <figcaption className="text-xs text-[#687584] mt-2">
              Photographie illustrative — Plateaux techniques dédiés à la petite enfance et aux services aux personnes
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MFR_INFO.labels.map((label) => (
                <div
                  key={label.name}
                  className="rounded-2xl bg-[#F7F4EF] border border-[#EDE6DC] p-4 flex items-start gap-3"
                >
                  <ShieldCheck className="w-5 h-5 text-[#2F634A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-display font-bold text-sm text-[#101820]">{label.name}</div>
                    <div className="text-xs text-[#4A5562] mt-0.5">{label.detail}</div>
                  </div>
                </div>
              ))}
            </div>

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
