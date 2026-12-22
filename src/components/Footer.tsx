import React from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { MFR_INFO, PageId } from '../data/mfrData';
import { MfrLogo } from './MfrLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#101820] text-[#EDE6DC] border-t border-[#222C36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Colonne Identité — Logo obligatoirement sur fond blanc */}
          <div className="lg:col-span-4 space-y-5">
            <MfrLogo />
            <p className="text-sm leading-relaxed text-[#CBD4DD]">
              Établissement associatif de formation par alternance sous contrat avec le ministère de l’Agriculture, Centre de Formation d’Apprentis (CFA) et Institut de Formation d’Auxiliaires de Puériculture (IFAP) au cœur de la Manche.
            </p>
            <div className="flex flex-wrap gap-2">
              {MFR_INFO.labels.map((label) => (
                <span
                  key={label.name}
                  title={label.detail}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white border border-white/10"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#CEAB5D]" aria-hidden="true" />
                  {label.name}
                </span>
              ))}
            </div>
          </div>

          {/* Colonne Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-base font-bold text-white">Navigation</h2>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'accueil' as PageId, label: 'Accueil' },
                { id: 'formations' as PageId, label: 'Nos Formations' },
                { id: 'vie-mfr' as PageId, label: 'La Vie à la MFR' },
                { id: 'entreprises' as PageId, label: 'Espace Entreprises' },
                { id: 'contact' as PageId, label: 'Contact & Pré-inscription' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#CBD4DD] hover:text-[#ECC747] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne Filières */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-base font-bold text-white">Nos parcours</h2>
            <ul className="space-y-2 text-sm text-[#CBD4DD]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="hover:text-[#ECC747] transition-colors text-left cursor-pointer"
                >
                  4e & 3e d’Orientation (DNB)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="hover:text-[#ECC747] transition-colors text-left cursor-pointer"
                >
                  Bac Pro SAPAT — Services aux Personnes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="hover:text-[#ECC747] transition-colors text-left cursor-pointer"
                >
                  CAP AEPE — Petite Enfance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="hover:text-[#ECC747] transition-colors text-left cursor-pointer"
                >
                  DE Auxiliaire de Puériculture (IFAP)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('formations')}
                  className="hover:text-[#ECC747] transition-colors text-left cursor-pointer"
                >
                  Formation Continue, IPERIA, VAE & Tutorat
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne Coordonnées réelles */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-base font-bold text-white">Nous trouver</h2>
            <address className="not-italic space-y-3 text-sm text-[#CBD4DD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#CEAB5D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-white block">{MFR_INFO.name}</strong>
                  {MFR_INFO.addressLine}
                  <br />
                  {MFR_INFO.postalCity}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#CEAB5D] shrink-0" aria-hidden="true" />
                <a href={MFR_INFO.phoneHref} className="hover:text-[#ECC747] transition-colors font-medium text-white">
                  {MFR_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#CEAB5D] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${MFR_INFO.email}`}
                  className="hover:text-[#ECC747] transition-colors break-all"
                >
                  {MFR_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#CEAB5D] shrink-0" aria-hidden="true" />
                <span>{MFR_INFO.hours}</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bas de pied de page */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9EAFC1]">
          <p>
            © {new Date().getFullYear()} {MFR_INFO.name} — Association loi 1901 membre du Mouvement des Maisons Familiales Rurales.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('mentions-legales')}
              className="hover:text-white transition-colors underline underline-offset-2 cursor-pointer"
            >
              Mentions légales &amp; Confidentialité (RGPD)
            </button>
            <a
              href="https://www.mfr.fr/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              Union Nationale des MFR
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <span>Accessibilité : conforme aux bonnes pratiques RGAA</span>
            <span>Accessibilité handicap : référent dédié sur demande</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
