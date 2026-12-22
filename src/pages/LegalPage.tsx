import React from 'react';
import {
  Accessibility,
  ArrowLeft,
  Building2,
  Cookie,
  ExternalLink,
  FileText,
  Lock,
  Mail,
  Phone,
  Scale,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { MFR_INFO, PageId } from '../data/mfrData';

interface LegalPageProps {
  onNavigate: (page: PageId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  // Défilement vers une section sans modifier le hash (réservé au routage des pages).
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white">
      {/* En-tête */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6E4F14] hover:text-[#101820] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Retour à l’accueil
          </button>

          <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
            Transparence & Conformité LCEN / RGPD
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820]">
            Mentions légales & Politique de confidentialité
          </h1>
          <p className="text-base text-[#222C36] max-w-3xl leading-relaxed">
            Retrouvez l’ensemble des informations légales relatives à l’éditeur, à l’hébergement du site et au traitement de vos données personnelles par la {MFR_INFO.name}.
          </p>

          <nav aria-label="Sommaire des informations légales" className="flex flex-wrap gap-2.5 pt-2">
            {[
              { id: 'editeur', label: 'Mentions légales (LCEN)' },
              { id: 'confidentialite', label: 'Données personnelles (RGPD)' },
              { id: 'cookies', label: 'Cookies & traceurs' },
              { id: 'accessibilite', label: 'Accessibilité & handicap' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="inline-flex items-center px-3.5 py-2 rounded-xl bg-white border border-[#DFD7CD] hover:border-[#CEAB5D] text-xs font-bold text-[#101820] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {/* 1. Mentions légales (LCEN) */}
        <section id="editeur" className="scroll-mt-32 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBF7EE] border border-[#E6D19F] flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#101820]">
              1. Mentions légales
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#F7F4EF] border border-[#EDE6DC] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                Éditeur du site
              </h3>
              <p className="text-sm text-[#222C36] leading-relaxed">
                <strong>{MFR_INFO.name}</strong>
                <br />
                Association loi 1901 — Maison Familiale Rurale, CFA et IFAP sous contrat avec le ministère de l’Agriculture.
                <br />
                {MFR_INFO.addressLine}
                <br />
                {MFR_INFO.postalCity}, France
              </p>
              <div className="space-y-1.5 text-sm text-[#222C36] pt-1">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#8B651B] shrink-0" aria-hidden="true" />
                  <a href={MFR_INFO.phoneHref} className="font-medium hover:underline">
                    {MFR_INFO.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#8B651B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${MFR_INFO.email}`} className="font-medium hover:underline break-all">
                    {MFR_INFO.email}
                  </a>
                </p>
              </div>
              <p className="text-xs text-[#4A5562] pt-2 border-t border-[#DFD7CD]">
                <strong>Direction de la publication :</strong> La Présidence et la Direction de l’association {MFR_INFO.name}.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F4EF] border border-[#EDE6DC] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <Server className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
                Hébergement
              </h3>
              <p className="text-sm text-[#222C36] leading-relaxed">
                <strong>Cloudflare, Inc.</strong>
                <br />
                Cloudflare Workers &amp; Static Assets
                <br />
                101 Townsend Street, San Francisco, CA 94107, États-Unis
              </p>
              <p className="text-xs text-[#4A5562] leading-relaxed">
                Le site est diffusé via le réseau mondial Cloudflare disposant de points de présence en Union européenne, avec chiffrement HTTPS systématique.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DFD7CD] p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Propriété intellectuelle &amp; responsabilité
            </h3>
            <p className="text-sm text-[#222C36] leading-relaxed">
              L’ensemble des contenus présents sur ce site (textes, visuels, photographies, graphismes, plaquettes de formation et identité visuelle MFR) est protégé par le droit d’auteur et demeure la propriété de la {MFR_INFO.name} ou de l’Union Nationale des Maisons Familiales Rurales (UNMFREO). Toute reproduction ou représentation sans autorisation préalable est interdite.
            </p>
            <p className="text-sm text-[#222C36] leading-relaxed">
              La MFR veille à l’exactitude et à la mise à jour régulière des informations publiées (formations, dates de rentrée, Portes Ouvertes). Les informations diffusées ont toutefois un caractère indicatif et peuvent évoluer ; n’hésitez pas à contacter le secrétariat pour confirmation.
            </p>
          </div>
        </section>

        {/* 2. Politique de confidentialité (RGPD) */}
        <section id="confidentialite" className="scroll-mt-32 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBF7EE] border border-[#E6D19F] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#101820]">
              2. Politique de confidentialité (RGPD)
            </h2>
          </div>

          <div className="space-y-4 text-sm text-[#222C36] leading-relaxed">
            <p>
              La <strong>{MFR_INFO.name}</strong> est responsable du traitement des données personnelles collectées via ce site, conformément au Règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés.
            </p>

            <div className="rounded-2xl border border-[#DFD7CD] divide-y divide-[#EDE6DC]">
              <div className="p-5 space-y-1.5">
                <h3 className="font-display font-bold text-[#101820]">
                  Données collectées et finalités
                </h3>
                <p>
                  Seules les informations que vous saisissez volontairement dans nos formulaires sont collectées :
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Formulaire de contact, Portes Ouvertes et pré-inscription</strong> : motif, profil, formation visée, régime envisagé, nom, prénom, adresse email, téléphone et message libre — utilisés uniquement pour vous répondre, organiser votre visite ou suivre votre demande d’inscription.
                  </li>
                  <li>
                    <strong>Formulaire Espace Entreprises</strong> : nom de la structure, commune, nom du référent, email professionnel, téléphone, type de contrat, formation ciblée et description des missions — utilisés uniquement pour traiter et diffuser votre offre auprès de nos apprenants.
                  </li>
                </ul>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-display font-bold text-[#101820]">Base légale</h3>
                <p>
                  Le traitement repose sur votre consentement (article 6.1.a du RGPD) et sur l’exécution de mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).
                </p>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-display font-bold text-[#101820]">
                  Destinataires et sous-traitants techniques
                </h3>
                <p>
                  Vos données sont réservées à l’équipe administrative et pédagogique de la {MFR_INFO.name}. Elles ne sont jamais vendues ni cédées à des tiers commerciaux. Pour le fonctionnement technique du site, elles transitent uniquement par :
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Brevo (Sendinblue SAS, société française hébergée en Union européenne)</strong> : acheminement sécurisé des emails générés par les formulaires vers la boîte de la MFR.
                  </li>
                  <li>
                    <strong>Cloudflare</strong> : hébergement du site et protection technique contre les envois abusifs (compteur temporaire de limitation de débit par adresse IP ou préfixe IPv6 /64, sans profilage).
                  </li>
                  <li>
                    <strong>Google Maps / Routes</strong> : uniquement si la carte interactive est activée ou si vous choisissez d’ouvrir l’itinéraire externe dans Google Maps.
                  </li>
                </ul>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-display font-bold text-[#101820]">Durée de conservation</h3>
                <p>
                  Les demandes de renseignements, d’inscription aux Portes Ouvertes et les offres partenaires sont conservées pendant le temps nécessaire au traitement de votre demande, puis au maximum <strong>3 ans</strong> à compter du dernier échange, sauf obligation légale différente en cas d’inscription administrative effective.
                </p>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-display font-bold text-[#101820]">Vos droits</h3>
                <p>
                  Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de retrait de votre consentement à tout moment. Pour l’exercer, écrivez à{' '}
                  <a href={`mailto:${MFR_INFO.email}`} className="font-bold text-[#6E4F14] hover:underline">
                    {MFR_INFO.email}
                  </a>{' '}
                  ou par courrier postal à l’adresse de l’établissement.
                </p>
                <p>
                  Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la{' '}
                  <a
                    href="https://www.cnil.fr/fr/plaintes"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#6E4F14] hover:underline"
                  >
                    CNIL (cnil.fr)
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Cookies & traceurs */}
        <section id="cookies" className="scroll-mt-32 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBF7EE] border border-[#E6D19F] flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#101820]">
              3. Cookies &amp; traceurs
            </h2>
          </div>

          <div className="rounded-2xl bg-[#EDF5F0] border border-[#C6DFCF] p-6 space-y-2 text-sm text-[#1E3F2F] leading-relaxed">
            <p className="font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2F634A] shrink-0" aria-hidden="true" />
              Navigation sans suivi publicitaire
            </p>
            <p>
              Ce site ne dépose <strong>aucun cookie publicitaire, aucun traceur de réseaux sociaux et aucun outil de mesure d’audience tiers</strong>. Les polices de caractères sont hébergées directement avec le site afin qu’aucune donnée de navigation ne soit transmise à un fournisseur externe lors de la consultation des pages.
            </p>
          </div>
        </section>

        {/* 4. Accessibilité & Handicap */}
        <section id="accessibilite" className="scroll-mt-32 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBF7EE] border border-[#E6D19F] flex items-center justify-center shrink-0">
              <Accessibility className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#101820]">
              4. Accessibilité numérique &amp; accueil handicap
            </h2>
          </div>

          <div className="rounded-2xl border border-[#DFD7CD] p-6 space-y-3 text-sm text-[#222C36] leading-relaxed">
            <p>
              La {MFR_INFO.name} s’engage à rendre son site accessible conformément aux bonnes pratiques du Référentiel Général d’Amélioration de l’Accessibilité (RGAA) : navigation au clavier, lien d’évitement, contrastes renforcés et structure sémantique. Si vous rencontrez une difficulté d’accès à un contenu ou un formulaire, contactez-nous au{' '}
              <a href={MFR_INFO.phoneHref} className="font-bold text-[#6E4F14] hover:underline">
                {MFR_INFO.phone}
              </a>
              .
            </p>
            <p>
              Concernant l’accueil en formation des personnes en situation de handicap, un <strong>référent handicap</strong> est disponible à la MFR pour étudier les adaptations pédagogiques, matérielles ou d’examen nécessaires.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
