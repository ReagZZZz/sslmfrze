import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { MFR_INFO, PageId } from '../data/mfrData';
import { MfrLogo } from './MfrLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenRegistration: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'formations', label: 'Nos Formations' },
  { id: 'vie-mfr', label: 'La Vie à la MFR' },
  { id: 'entreprises', label: 'Espace Entreprises' },
  { id: 'contact', label: 'Contact & Accès' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenRegistration,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#DFD7CD]'
          : 'bg-white border-b border-[#EDE6DC]'
      }`}
    >
      {/* Bandeau d'information institutionnelle discret */}
      <div className="bg-[#101820] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="text-[#EDE6DC]">
            <span className="font-bold text-[#ECC747]">Prochaines Portes Ouvertes :</span> Samedi 23 janvier 2027 (9h – 17h) • Route de la Rondehaye, Saint-Sauveur-Villages
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={MFR_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#ECC747] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#CEAB5D]" aria-hidden="true" />
              {MFR_INFO.phone}
            </a>
            <span className="text-[#9EAFC1]">{MFR_INFO.hours}</span>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('accueil')}
            className="rounded-xl text-left focus-visible:outline-offset-4 cursor-pointer"
            aria-label="Retour à l'accueil — MFR de Saint-Sauveur-Villages"
          >
            <MfrLogo compact={false} />
          </button>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FBF7EE] text-[#6E4F14] font-bold'
                      : 'text-[#222C36] hover:bg-[#F7F4EF] hover:text-[#101820]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={MFR_INFO.phoneHref}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DFD7CD] text-sm font-medium text-[#101820] hover:bg-[#F7F4EF]"
            >
              <Phone className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{MFR_INFO.phone}</span>
            </a>
            <button
              type="button"
              onClick={onOpenRegistration}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm shadow-xs transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Portes Ouvertes / RDV</span>
            </button>
          </div>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-[#DFD7CD] text-[#101820] hover:bg-[#F7F4EF]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#EDE6DC] bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#FBF7EE] text-[#6E4F14] font-bold border border-[#E6D19F]'
                      : 'text-[#101820] hover:bg-[#F7F4EF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#EDE6DC] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRegistration();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#CEAB5D] text-[#101820] font-bold text-sm"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              S’inscrire aux Portes Ouvertes / Prendre RDV
            </button>
            <a
              href={MFR_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F7F4EF] text-[#101820] font-medium text-sm"
            >
              <Phone className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Appeler le {MFR_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
