import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FORMATIONS, MFR_INFO } from '../data/mfrData';
import { MfrInteractiveMap } from '../components/MfrInteractiveMap';

interface ContactPageProps {
  preselectedFormation?: string;
  onOpenLegal?: () => void;
}

interface ConfirmationReceipt {
  reference: string;
  requestType: string;
  fullName: string;
  formation: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedFormation = '',
  onOpenLegal,
}) => {
  const [step, setStep] = useState<1 | 2>(1);

  // Étape 1 : Projet & Profil
  const [requestType, setRequestType] = useState<'portes-ouvertes' | 'pre-inscription' | 'question'>(
    preselectedFormation ? 'pre-inscription' : 'portes-ouvertes'
  );
  const [profile, setProfile] = useState<'Parent' | 'Élève / Jeune' | 'Adulte en reconversion' | 'Entreprise'>(
    'Parent'
  );
  const [formation, setFormation] = useState<string>(
    preselectedFormation || FORMATIONS[0].title
  );
  const [boarding, setBoarding] = useState<'Internat' | 'Demi-pension' | 'À définir ensemble'>(
    'À définir ensemble'
  );
  const [jpoDate, setJpoDate] = useState('Samedi 23 janvier 2027 (9h – 17h)');

  // Étape 2 : Coordonnées
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ConfirmationReceipt | null>(null);

  useEffect(() => {
    if (preselectedFormation) {
      setFormation(preselectedFormation);
      setRequestType('pre-inscription');
    }
  }, [preselectedFormation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!consent) {
      setErrorMsg('Merci de confirmer votre accord pour le traitement de votre demande.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/inscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType,
          profile,
          formation,
          boarding,
          jpoDate: requestType === 'portes-ouvertes' ? jpoDate : undefined,
          firstName,
          lastName,
          email,
          phone,
          message,
        }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok) {
        throw new Error(data?.error || 'Impossible d’enregistrer votre demande pour le moment.');
      }

      setReceipt({
        reference: data.reference,
        requestType:
          requestType === 'portes-ouvertes'
            ? `Inscription Portes Ouvertes (${jpoDate})`
            : requestType === 'pre-inscription'
            ? 'Demande de pré-inscription / RDV individuel'
            : 'Demande de renseignements',
        fullName: `${firstName} ${lastName}`,
        formation,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur réseau est survenue.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* En-tête */}
      <section className="bg-gradient-to-b from-[#FBF7EE] to-white border-b border-[#EDE6DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4">
            <p className="font-mfr-accent text-sm text-[#8B651B]">
              Échange direct &amp; sans engagement
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101820]">
              Contact, Accès &amp; Pré-inscription
            </h1>
            <p className="text-base sm:text-lg text-[#222C36] max-w-3xl leading-relaxed">
              Inscrivez-vous aux prochaines Portes Ouvertes, demandez un rendez-vous individuel en famille ou posez-nous simplement vos questions. Notre équipe vous répond sous 24 à 48 heures ouvrées.
            </p>
          </div>
          <img
            src="/images/illustrations/mfr-gravure-main-crayon.png"
            alt=""
            aria-hidden="true"
            className="hidden md:block h-24 w-auto object-contain opacity-85 shrink-0"
          />
        </div>
      </section>

      {/* Grille principale : Formulaire 2 étapes + Coordonnées réelles */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Colonne Formulaire en 2 étapes */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div
                role="status"
                className="rounded-3xl bg-[#EDF5F0] border-2 border-[#2F634A] p-7 sm:p-9 space-y-5 animate-fade-up"
              >
                <div className="flex items-center gap-3 text-[#2F634A]">
                  <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[#101820]">
                    Votre demande est bien enregistrée !
                  </h2>
                </div>
                <p className="text-base text-[#222C36] leading-relaxed">
                  Merci <strong>{receipt.fullName}</strong>. Nous avons bien reçu votre{' '}
                  <strong>{receipt.requestType}</strong> concernant{' '}
                  <strong>{receipt.formation}</strong>.
                </p>
                <div className="rounded-2xl bg-white border border-[#C5DFD0] p-4 text-sm text-[#101820] space-y-1">
                  <div>
                    Numéro de suivi : <strong className="text-[#2F634A]">{receipt.reference}</strong>
                  </div>
                  <div className="text-xs text-[#4A5562]">
                    Une personne de la MFR de Saint-Sauveur-Villages vous recontactera par téléphone ou email aux horaires d’ouverture ({MFR_INFO.hours}).
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setStep(1);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#101820] text-white text-sm font-bold cursor-pointer"
                >
                  Effectuer une nouvelle demande
                </button>
              </div>
            ) : (
              <div className="rounded-3xl bg-white border border-[#DFD7CD] shadow-sm overflow-hidden">
                {/* Barre de progression 2 étapes */}
                <div className="bg-[#F7F4EF] border-b border-[#EDE6DC] px-6 sm:px-8 py-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8B651B]">
                        Étape {step} sur 2
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#101820]">
                        {step === 1
                          ? 'Votre projet & motif de prise de contact'
                          : 'Vos coordonnées pour vous recontacter'}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2" aria-hidden="true">
                      <span
                        className={`h-2.5 w-10 rounded-full transition-colors ${
                          step >= 1 ? 'bg-[#CEAB5D]' : 'bg-[#DFD7CD]'
                        }`}
                      />
                      <span
                        className={`h-2.5 w-10 rounded-full transition-colors ${
                          step === 2 ? 'bg-[#101820]' : 'bg-[#DFD7CD]'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FBF0EC] border border-[#ECC8BC] text-[#7E341D] px-4 py-3 text-sm font-medium"
                    >
                      {errorMsg}
                    </div>
                  )}

                  {step === 1 ? (
                    <div className="space-y-6 animate-fade-up">
                      {/* Motif */}
                      <fieldset className="space-y-2.5">
                        <legend className="text-sm font-bold text-[#101820]">
                          Que souhaitez-vous faire ? *
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {(
                            [
                              {
                                id: 'portes-ouvertes',
                                title: 'Portes Ouvertes',
                                sub: 'Visiter la MFR & l’internat',
                              },
                              {
                                id: 'pre-inscription',
                                title: 'Pré-inscription / RDV',
                                sub: 'Entretien en famille',
                              },
                              {
                                id: 'question',
                                title: 'Poser une question',
                                sub: 'Orientation, bourses, stages',
                              },
                            ] as const
                          ).map((opt) => {
                            const active = requestType === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setRequestType(opt.id)}
                                aria-pressed={active}
                                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                                  active
                                    ? 'bg-[#FBF7EE] border-[#CEAB5D] ring-2 ring-[#CEAB5D]/40'
                                    : 'bg-white border-[#DFD7CD] hover:border-[#CEAB5D]'
                                }`}
                              >
                                <div className="font-display font-bold text-sm text-[#101820]">
                                  {opt.title}
                                </div>
                                <div className="text-xs text-[#4A5562] mt-1">{opt.sub}</div>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {requestType === 'portes-ouvertes' && (
                        <div>
                          <label
                            htmlFor="contact-jpo-date"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Date de Portes Ouvertes souhaitée
                          </label>
                          <select
                            id="contact-jpo-date"
                            value={jpoDate}
                            onChange={(e) => setJpoDate(e.target.value)}
                            className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                          >
                            <option value="Samedi 23 janvier 2027 (9h – 17h)">
                              Samedi 23 janvier 2027 (9h – 17h)
                            </option>
                            <option value="Samedi 13 mars 2027 (9h – 17h)">
                              Samedi 13 mars 2027 (9h – 17h)
                            </option>
                            <option value="Visite individuelle sur rendez-vous en semaine">
                              Visite individuelle sur rendez-vous en semaine
                            </option>
                          </select>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-profile"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Vous êtes *
                          </label>
                          <select
                            id="contact-profile"
                            value={profile}
                            onChange={(e) =>
                              setProfile(
                                e.target.value as
                                  | 'Parent'
                                  | 'Élève / Jeune'
                                  | 'Adulte en reconversion'
                                  | 'Entreprise'
                              )
                            }
                            className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                          >
                            <option value="Parent">Parent / Responsable légal</option>
                            <option value="Élève / Jeune">Élève / Jeune</option>
                            <option value="Adulte en reconversion">Adulte / Formation continue</option>
                            <option value="Entreprise">Entreprise / Structure partenaire</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-boarding"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Régime envisagé
                          </label>
                          <select
                            id="contact-boarding"
                            value={boarding}
                            onChange={(e) =>
                              setBoarding(
                                e.target.value as
                                  | 'Internat'
                                  | 'Demi-pension'
                                  | 'À définir ensemble'
                              )
                            }
                            className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                          >
                            <option value="À définir ensemble">À définir ensemble</option>
                            <option value="Internat">Internat (semaines à la MFR)</option>
                            <option value="Demi-pension">Demi-pension</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-formation"
                          className="block text-sm font-bold text-[#101820] mb-1.5"
                        >
                          Formation concernée *
                        </label>
                        <select
                          id="contact-formation"
                          value={formation}
                          onChange={(e) => setFormation(e.target.value)}
                          className="w-full rounded-xl border border-[#DFD7CD] bg-white px-3.5 py-2.5 text-sm text-[#101820]"
                        >
                          {FORMATIONS.map((f) => (
                            <option key={f.id} value={f.title}>
                              {f.title}
                            </option>
                          ))}
                          <option value="Je souhaite être conseillé sur mon orientation">
                            Je ne sais pas encore — je souhaite être conseillé
                          </option>
                        </select>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm transition-colors cursor-pointer"
                        >
                          Étape suivante : Mes coordonnées
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5 animate-fade-up">
                      {/* Rappel synthétique étape 1 */}
                      <div className="rounded-xl bg-[#F7F4EF] border border-[#EDE6DC] px-4 py-3 text-xs text-[#222C36] flex flex-wrap items-center justify-between gap-2">
                        <span>
                          <strong>Sélection :</strong> {profile} • {formation}
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-[#6E4F14] font-bold hover:underline cursor-pointer"
                        >
                          Modifier
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-firstname"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Prénom *
                          </label>
                          <input
                            id="contact-firstname"
                            maxLength={100}
                            required
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Votre prénom"
                            className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-lastname"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Nom *
                          </label>
                          <input
                            id="contact-lastname"
                            maxLength={100}
                            required
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Votre nom"
                            className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Adresse email *
                          </label>
                          <input
                            id="contact-email"
                            maxLength={254}
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nom@exemple.fr"
                            className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-sm font-bold text-[#101820] mb-1.5"
                          >
                            Téléphone *
                          </label>
                          <input
                            id="contact-phone"
                            maxLength={30}
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="06 … ou 02 33 …"
                            className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-bold text-[#101820] mb-1.5"
                        >
                          Précisions sur votre situation ou vos disponibilités (facultatif)
                        </label>
                        <textarea
                          id="contact-message"
                          maxLength={2000}
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Classe actuelle, questions sur l’internat, créneau préféré pour être rappelé…"
                          className="w-full rounded-xl border border-[#DFD7CD] px-3.5 py-2.5 text-sm text-[#101820]"
                        />
                      </div>

                      <label className="flex items-start gap-3 text-xs text-[#4A5562] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          required
                          className="mt-0.5 rounded border-[#DFD7CD] text-[#8B651B]"
                        />
                        <span>
                          J’accepte que mes informations soient traitées par la MFR de Saint-Sauveur-Villages uniquement pour répondre à ma demande d’inscription ou d’information (conformité RGPD).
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
                        </span>
                      </label>

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F7F4EF] hover:bg-[#EDE6DC] text-sm font-bold text-[#101820] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          Retour
                        </button>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] disabled:opacity-60 text-[#101820] font-bold text-sm transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" aria-hidden="true" />
                          {submitting ? 'Envoi en cours…' : 'Valider ma demande'}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>

          {/* Colonne Coordonnées officielles */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#101820] text-white overflow-hidden">
              <img
                src="/images/mfr-territoire-bocage.jpg"
                alt="Paysage rural lumineux évoquant le bocage de la Manche autour de Saint-Sauveur-Villages"
                loading="lazy"
                className="w-full h-36 object-cover opacity-90"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#ECC747]">
                    Coordonnées directes
                  </p>
                  <h2 className="font-display text-xl font-bold text-white mt-1">
                    {MFR_INFO.name}
                  </h2>
                  <p className="text-xs text-[#9EAFC1] mt-0.5">Saint-Sauveur-Lendelin — Manche (50)</p>
                </div>

                <address className="not-italic space-y-4 text-sm text-[#EDE6DC]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#CEAB5D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white block">Adresse postale</strong>
                      {MFR_INFO.addressLine}
                      <br />
                      {MFR_INFO.postalCity}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#CEAB5D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white block">Téléphone</strong>
                      <a
                        href={MFR_INFO.phoneHref}
                        className="text-base font-bold text-[#ECC747] hover:underline"
                      >
                        {MFR_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#CEAB5D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white block">Email</strong>
                      <a
                        href={`mailto:${MFR_INFO.email}`}
                        className="hover:text-[#ECC747] transition-colors break-all"
                      >
                        {MFR_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#CEAB5D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white block">Accueil &amp; Secrétariat</strong>
                      {MFR_INFO.hours}
                    </div>
                  </div>
                </address>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FBF7EE] border border-[#E6D19F] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#6E4F14] font-display font-bold text-base">
                <CalendarCheck className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
                Prochaines Portes Ouvertes
              </div>
              <ul className="space-y-2 text-sm text-[#222C36]">
                <li>
                  • <strong>Samedi 23 janvier 2027</strong> — de 9h00 à 17h00
                </li>
                <li>
                  • <strong>Samedi 13 mars 2027</strong> — de 9h00 à 17h00
                </li>
              </ul>
              <p className="text-xs text-[#4A5562]">
                Entrée libre ou visite personnalisée sur créneau réservé. Parking gratuit sur place.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Carte interactive & itinéraire */}
      <section aria-label="Carte et itinéraire vers la MFR" className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MfrInteractiveMap />
      </section>
    </div>
  );
};
