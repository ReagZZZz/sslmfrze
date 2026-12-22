import React, { useEffect, useState } from 'react';
import { Formation, FormationLevel, PageId, UserProfile } from './data/mfrData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FormationDetailModal } from './components/FormationDetailModal';
import { HomePage } from './pages/HomePage';
import { FormationsPage } from './pages/FormationsPage';
import { VieMfrPage } from './pages/VieMfrPage';
import { EntreprisesPage } from './pages/EntreprisesPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const PAGE_TITLES: Record<PageId, string> = {
  accueil: 'MFR de Saint-Sauveur-Villages | Formation par alternance dans la Manche (50)',
  formations: 'Nos Formations par alternance | MFR de Saint-Sauveur-Villages (50)',
  'vie-mfr': 'La Vie à la MFR — Internat & Projets | MFR de Saint-Sauveur-Villages',
  entreprises: 'Espace Entreprises & Taxe d’Apprentissage | MFR de Saint-Sauveur-Villages',
  contact: 'Contact, Accès & Pré-inscription | MFR de Saint-Sauveur-Villages (50)',
  'mentions-legales': 'Mentions légales & Politique de confidentialité | MFR de Saint-Sauveur-Villages',
};

function isPageId(value: string): value is PageId {
  return Object.prototype.hasOwnProperty.call(PAGE_TITLES, value);
}

// Renvoie la page désignée par le hash, `accueil` si le hash est vide, ou null
// si le hash est une ancre interne (ex. #deposer-offre) qui ne doit pas changer de page.
function parseHashPage(): PageId | null {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return 'accueil';
  return isPageId(hash) ? hash : null;
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashPage() ?? 'accueil' : 'accueil'
  );
  const [selectedProfile, setSelectedProfile] = useState<UserProfile>('eleve');
  const [formationFilterLevel, setFormationFilterLevel] = useState<FormationLevel | 'Tous'>('Tous');
  const [activeFormationModal, setActiveFormationModal] = useState<Formation | null>(null);
  const [preselectedFormationTitle, setPreselectedFormationTitle] = useState<string>('');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    const onHashChange = () => {
      const page = parseHashPage();
      if (page) setCurrentPage(page);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [currentPage]);

  const navigateTo = (page: PageId, filterLevel?: FormationLevel) => {
    if (filterLevel) {
      setFormationFilterLevel(filterLevel);
    } else if (page === 'formations') {
      setFormationFilterLevel('Tous');
    }
    setCurrentPage(page);
    window.location.hash = page === 'accueil' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePreRegisterFromFormation = (formation: Formation) => {
    setPreselectedFormationTitle(formation.title);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101820]">
      <a
        href="#contenu-principal"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('contenu-principal');
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Aller directement au contenu principal
      </a>

      <Navbar
        currentPage={currentPage}
        onNavigate={(p) => navigateTo(p)}
        onOpenRegistration={() => navigateTo('contact')}
      />

      <main id="contenu-principal" tabIndex={-1} className="flex-1 focus:outline-none">
        {currentPage === 'accueil' && (
          <HomePage
            selectedProfile={selectedProfile}
            onSelectProfile={setSelectedProfile}
            onNavigate={navigateTo}
            onSelectFormation={(f) => setActiveFormationModal(f)}
          />
        )}

        {currentPage === 'formations' && (
          <FormationsPage
            key={formationFilterLevel}
            initialLevel={formationFilterLevel}
            onSelectFormation={(f) => setActiveFormationModal(f)}
            onGoToContact={() => navigateTo('contact')}
          />
        )}

        {currentPage === 'vie-mfr' && (
          <VieMfrPage onGoToContact={() => navigateTo('contact')} />
        )}

        {currentPage === 'entreprises' && (
          <EntreprisesPage onOpenLegal={() => navigateTo('mentions-legales')} />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            preselectedFormation={preselectedFormationTitle}
            onOpenLegal={() => navigateTo('mentions-legales')}
          />
        )}

        {currentPage === 'mentions-legales' && <LegalPage onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={(p) => navigateTo(p)} />

      <FormationDetailModal
        formation={activeFormationModal}
        onClose={() => setActiveFormationModal(null)}
        onPreRegister={handlePreRegisterFromFormation}
      />
    </div>
  );
};

export default App;
