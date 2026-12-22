import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Coins,
  Handshake,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { INTERNSHIP_CALENDAR, MFR_INFO } from '../data/mfrData';

interface SubmittedOffer {
  reference: string;
  companyName: string;
  contractType: string;
  formationTarget: string;
  city: string;
}

interface EntreprisesPageProps {
  onOpenLegal?: () => void;
}

export const EntreprisesPage: React.FC<EntreprisesPageProps> = ({ onOpenLegal }) => {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [contractType, setContractType] = useState('Apprentissage');
  const [formationTarget, setFormationTarget] = useState('CAP AEPE Petite Enfance');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOffer, setSubmittedOffer] = useState<SubmittedOffer | null>(null);

  // Défilement vers une section sans modifier le hash (réservé au routage des pages).
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/offres', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          city,
          contractType,
          formationTarget,
          description,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || 'Impossible d’enregistrer votre offre pour le moment.');
      }
      setSubmittedOffer({
        reference: data.reference,
        companyName,
        contractType,
        formationTarget,
        city,
      });
      setCompanyName('');
      setContactName('');
      setEmail('');
      setPhone('');
      setCity('');
      setDescription('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur réseau est survenue.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* En-tête Espace Entreprises */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
              Partenaires, Employeurs & Maîtres de stage
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820] leading-tight">
              Espace Entreprises : formons ensemble les professionnels de demain
            </h1>
            <p className="text-base sm:text-lg text-[#222C36] leading-relaxed">
              Crèches, écoles, EHPAD, structures d’aide à domicile, collectivités ou entreprises locales de la Manche : notre MFR-CFA vous accompagne gratuitement du recrutement jusqu’au diplôme.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#deposer-offre"
                onClick={(e) => scrollToSection(e, 'deposer-offre')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                Déposer une offre de stage / apprentissage
              </a>
              <a
                href="#taxe-apprentissage"
                onClick={(e) => scrollToSection(e, 'taxe-apprentissage')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101820] hover:bg-[#222C36] text-white font-bold text-sm transition-colors"
              >
                <Coins className="w-4 h-4 text-[#ECC747]" aria-hidden="true" />
                Taxe d’apprentissage (SOLTéA)
              </a>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <img
              src="/images/mfr-entreprise-tutorat.jpg"
              alt="Un tuteur accompagnant un groupe de jeunes alternants autour d'un projet professionnel"
              className="w-full aspect-[4/3] object-cover object-top rounded-3xl border border-[#DFD7CD] shadow-md"
            />
            <figcaption className="text-xs text-[#4A5562] mt-2">
              Transmission des savoir-faire entre maître d’apprentissage et alternants
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Pourquoi accueillir un stagiaire / apprenti */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
            Un partenariat gagnant-gagnant
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101820]">
            Pourquoi accueillir un jeune de la MFR de Saint-Sauveur-Villages ?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Handshake,
              title: 'Un accompagnement clé en main',
              text: 'Nous vous aidons à cibler le bon profil, à monter le contrat d’apprentissage (OPCO, aides à l’embauche) et nous assurons des visites régulières de suivi sur place.',
            },
            {
              icon: Building2,
              title: 'Des compétences adaptées au terrain',
              text: 'Grâce à nos plateaux techniques et aux retours d’expérience en cours, les jeunes progressent vite en autonomie, posture professionnelle et esprit d’équipe.',
            },
            {
              icon: ShieldCheck,
              title: 'Formation de vos tuteurs sur place',
              text: 'Notre MFR propose également des sessions dédiées à la Formation au Tutorat / Maître d’apprentissage pour valoriser et outiller vos salariés référents.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl bg-[#F7F4EF] border border-[#EDE6DC] p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-[#E6D19F] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#101820]">{title}</h3>
              <p className="text-sm text-[#4A5562] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Calendrier prévisionnel des stages */}
      <section className="py-16 bg-[#F7F4EF] border-y border-[#EDE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8B651B]">
                Anticiper vos besoins d’équipe
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101820] mt-1">
                Calendrier des stages et contrats d’alternance
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A5562] bg-white px-3.5 py-2 rounded-xl border border-[#DFD7CD]">
              <CalendarDays className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Année scolaire 2026–2027
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#DFD7CD] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#101820] text-white">
                  <th className="py-3.5 px-4 font-display font-bold">Formation</th>
                  <th className="py-3.5 px-4 font-display font-bold">Rythme type</th>
                  <th className="py-3.5 px-4 font-display font-bold">Période</th>
                  <th className="py-3.5 px-4 font-display font-bold">Structures d’accueil</th>
                  <th className="py-3.5 px-4 font-display font-bold">Cadre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE6DC]">
                {INTERNSHIP_CALENDAR.map((row) => (
                  <tr key={row.formation} className="hover:bg-[#FBF7EE]/60 transition-colors">
                    <td className="py-4 px-4 font-bold text-[#101820]">{row.formation}</td>
                    <td className="py-4 px-4 text-[#6E4F14] font-semibold">{row.rhythm}</td>
                    <td className="py-4 px-4 text-[#222C36]">{row.period}</td>
                    <td className="py-4 px-4 text-[#4A5562]">{row.sectors}</td>
                    <td className="py-4 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-[#F7F4EF] text-xs font-semibold text-[#222C36]">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Taxe d'apprentissage SOLTéA */}
      <section id="taxe-apprentissage" className="scroll-mt-32 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#101820] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ECC747]">
              Investir dans la jeunesse de la Manche
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Soutenez nos formations grâce au solde de la Taxe d’Apprentissage
            </h2>
            <p className="text-sm sm:text-base text-[#CBD4DD] leading-relaxed">
              En affectant le solde de votre taxe d’apprentissage (13 %) à la MFR de Saint-Sauveur-Villages sur la plateforme nationale <strong>SOLTéA</strong>, vous financez concrètement nos mannequins et équipements de puériculture, nos outils numériques et nos projets de mobilité pour les jeunes du territoire.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white/8 border border-white/15 p-6 space-y-3 text-sm">
            <div className="font-display font-bold text-base text-[#ECC747]">
              Comment flécher votre versement en 3 minutes ?
            </div>
            <ol className="space-y-2.5 text-[#EDE6DC] list-decimal list-inside">
              <li>Connectez-vous sur <strong>soltea.education.gouv.fr</strong> avec vos identifiants Net-Entreprises.</li>
              <li>Recherchez <strong>« MFR Saint-Sauveur-Villages »</strong> (50490 — Saint-Sauveur-Lendelin).</li>
              <li>Indiquez le pourcentage souhaité et validez. Aucun chèque ni virement direct à faire !</li>
            </ol>
            <p className="text-xs text-[#9EAFC1] pt-2 border-t border-white/10">
              Besoin de notre code UAI ou SIRET ? Appelez-nous au <strong className="text-white">{MFR_INFO.phone}</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Formulaire de dépôt d'offre */}
      <section id="deposer-offre" className="scroll-mt-32 py-16 bg-[#FBF7EE] border-t border-[#E6D19F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="font-mfr-accent text-sm text-[#8B651B]">
                Recruter un stagiaire ou un apprenti
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101820]">
                Déposer une offre de stage ou d’apprentissage
              </h2>
              <p className="text-sm sm:text-base text-[#4A5562]">
                Transmettez votre besoin en 2 minutes : notre coordinateur alternance diffuse votre offre auprès des candidats motivés et vous recontacte sous 48 heures ouvrées.
              </p>
            </div>
            <img
              src="/images/illustrations/mfr-gravure-ordi.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="hidden sm:block h-20 w-auto object-contain opacity-80 shrink-0"
            />
          </div>

          {submittedOffer ? (
            <div
              role="status"
              className="rounded-3xl bg-white border-2 border-[#2F634A] p-7 space-y-4 animate-fade-up"
            >
              <div className="flex items-center gap-3 text-[#2F634A]">
                <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#101820]">
                  Merci ! Votre offre a bien été transmise à la MFR
                </h3>
              </div>
              <p className="text-sm text-[#222C36] leading-relaxed">
                Référence de suivi : <strong>{submittedOffer.reference}</strong>. Notre équipe alternance prend connaissance de votre proposition pour{' '}
                <strong>{submittedOffer.companyName}</strong> ({submittedOffer.contractType} —{' '}
                {submittedOffer.formationTarget}, secteur {submittedOffer.city}) et vous répond rapidement.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedOffer(null)}
                className="px-4 py-2.5 rounded-xl bg-[#101820] text-white text-sm font-bold cursor-pointer"
              >
                Déposer une autre offre
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleOfferSubmit}
              className="rounded-3xl bg-white border border-[#DFD7CD] p-6 sm:p-8 shadow-xs space-y-5"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#FBF0EC] border border-[#ECC8BC] text-[#7E341D] px-4 py-3 text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="offer-company" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Nom de la structure / entreprise *
                  </label>
                  <input
                    id="offer-company"
                    maxLength={150}
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex. Crèche Les P'tits Normands, EHPAD…"
                    className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                  />
                </div>
                <div>
                  <label htmlFor="offer-city" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Commune (Manche / Normandie) *
                  </label>
                  <input
                    id="offer-city"
                    maxLength={100}
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex. Coutances, Saint-Lô, Périers…"
                    className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="offer-contact" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Nom du référent *
                  </label>
                  <input
                    id="offer-contact"
                    maxLength={100}
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Prénom Nom"
                    className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                  />
                </div>
                <div>
                  <label htmlFor="offer-email" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Email professionnel *
                  </label>
                  <input
                    id="offer-email"
                    maxLength={254}
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@structure.fr"
                    className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                  />
                </div>
                <div>
                  <label htmlFor="offer-phone" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Téléphone *
                  </label>
                  <input
                    id="offer-phone"
                    maxLength={30}
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="02 33 …"
                    className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="offer-type" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Type d’accueil *
                  </label>
                  <select
                    id="offer-type"
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                  >
                    <option value="Apprentissage">Contrat d’apprentissage</option>
                    <option value="Stage scolaire">Stage scolaire (4e/3e ou Bac Pro)</option>
                    <option value="Contrat de professionnalisation">Contrat de professionnalisation</option>
                    <option value="Emploi / CDD / CDI">Offre d’emploi pour nos diplômés</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="offer-formation" className="block text-sm font-bold text-[#101820] mb-1.5">
                    Profil / Formation ciblée *
                  </label>
                  <select
                    id="offer-formation"
                    value={formationTarget}
                    onChange={(e) => setFormationTarget(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                  >
                    <option value="4e / 3e d'Orientation">4e / 3e d’Orientation</option>
                    <option value="Bac Pro SAPAT">Bac Pro SAPAT</option>
                    <option value="CAP AEPE Petite Enfance">CAP AEPE Petite Enfance</option>
                    <option value="DE Auxiliaire de Puériculture">DE Auxiliaire de Puériculture</option>
                    <option value="Formation continue / Adultes">Formation continue / Adultes</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="offer-desc" className="block text-sm font-bold text-[#101820] mb-1.5">
                  Missions proposées & période souhaitée *
                </label>
                <textarea
                  id="offer-desc"
                  maxLength={3000}
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez brièvement les missions confiées au jeune, la date de début souhaitée et les horaires…"
                  className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#687584]">
                  Vos informations sont utilisées uniquement par la MFR de Saint-Sauveur-Villages pour traiter votre offre (conformité RGPD).
                  {onOpenLegal && (
                    <>
                      {' '}
                      <button
                        type="button"
                        onClick={onOpenLegal}
                        className="font-bold text-[#6E4F14] underline hover:text-[#101820] cursor-pointer"
                      >
                        Politique de confidentialité
                      </button>
                    </>
                  )}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] disabled:opacity-60 text-[#101820] font-bold text-sm shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Envoi en cours…' : 'Publier mon offre auprès de la MFR'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
