import React, { useEffect, useRef } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  GraduationCap,
  Printer,
  X,
} from 'lucide-react';
import { ACCENT_STYLES, Formation, MFR_INFO } from '../data/mfrData';

interface FormationDetailModalProps {
  formation: Formation | null;
  onClose: () => void;
  onPreRegister: (formation: Formation) => void;
}

function downloadFormationPlaquette(formation: Formation) {
  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Plaquette — ${formation.title} | ${MFR_INFO.name}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #101820; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
    .banner { border-left: 6px solid #CEAB5D; padding-left: 16px; margin-bottom: 24px; }
    h1 { font-size: 24px; margin: 4px 0 8px; }
    h2 { font-size: 16px; margin-top: 24px; color: #6E4F14; border-bottom: 1px solid #DFD7CD; padding-bottom: 4px; }
    .meta { background: #F7F4EF; padding: 14px 18px; border-radius: 8px; margin: 16px 0; font-size: 14px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 6px; }
    .footer { margin-top: 32px; padding-top: 14px; border-top: 2px solid #CEAB5D; font-size: 13px; color: #4A5562; }
  </style>
</head>
<body>
  <div class="banner">
    <div style="font-weight:bold;color:#8B651B;font-size:13px;">${MFR_INFO.name} — ${formation.code}</div>
    <h1>${formation.title}</h1>
    <div>${formation.tagline}</div>
  </div>
  <div class="meta">
    <strong>Durée :</strong> ${formation.duration}<br />
    <strong>Rythme d'alternance :</strong> ${formation.scheduleLabel} (${formation.mfrSharePercent} % MFR / ${formation.companySharePercent} % Entreprise)<br />
    <strong>Diplôme / Certification :</strong> ${formation.diploma}${formation.rncp ? ` (${formation.rncp})` : ''}<br />
    <strong>Statuts :</strong> ${formation.status.join(' • ')}<br />
    <strong>Prochaine rentrée :</strong> ${formation.nextIntake}
  </div>
  <p>${formation.description}</p>
  <h2>Prérequis & Conditions d'accès</h2>
  <ul>${formation.prerequisites.map((p) => `<li>${p}</li>`).join('')}</ul>
  <h2>Objectifs & Compétences développées</h2>
  <ul>${formation.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
  <h2>Débouchés métiers</h2>
  <ul>${formation.careers.map((c) => `<li>${c}</li>`).join('')}</ul>
  <h2>Poursuites d'études</h2>
  <ul>${formation.furtherStudies.map((s) => `<li>${s}</li>`).join('')}</ul>
  <div class="footer">
    <strong>${MFR_INFO.name}</strong> — ${MFR_INFO.fullAddress}<br />
    Tél. : ${MFR_INFO.phone} • Email : ${MFR_INFO.email} • ${MFR_INFO.hours}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Plaquette-MFR-Saint-Sauveur-${formation.slug}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const FormationDetailModal: React.FC<FormationDetailModalProps> = ({
  formation,
  onClose,
  onPreRegister,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const isOpen = formation !== null;

  // Focus : placé sur le bouton Fermer à l'ouverture, piégé dans la fenêtre (Tab / Maj+Tab),
  // puis rendu à l'élément déclencheur à la fermeture.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [isOpen]);

  if (!formation) return null;

  const accent = ACCENT_STYLES[formation.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101820]/65 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-formation-title"
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="print-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#DFD7CD] animate-fade-up">
        {/* En-tête fiche */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#EDE6DC] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${accent.badge}`}>
                {formation.level}
              </span>
              <span className="text-xs font-semibold text-[#4A5562]">{formation.domain}</span>
              {formation.rncp && (
                <span className="text-xs font-medium text-[#687584]">• {formation.rncp}</span>
              )}
            </div>
            <h2
              id="modal-formation-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#101820]"
            >
              {formation.title}
            </h2>
          </div>

          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Fermer la fiche formation"
            className="no-print p-2 rounded-xl border border-[#DFD7CD] text-[#222C36] hover:bg-[#F7F4EF] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corps fiche */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Visuel + Résumé clé */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <figure className="md:col-span-5">
              <img
                src={formation.image}
                alt={formation.imageCaption}
                className="w-full h-48 object-cover rounded-2xl border border-[#DFD7CD]"
              />
              <figcaption className="text-[11px] text-[#687584] mt-1.5">
                {formation.imageCaption}
              </figcaption>
            </figure>

            <div className="md:col-span-7 space-y-4">
              <p className="text-base text-[#222C36] leading-relaxed">{formation.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-[#F7F4EF] p-3.5 border border-[#EDE6DC]">
                  <div className="text-xs text-[#687584] font-medium">Durée & Statut</div>
                  <div className="font-bold text-[#101820] mt-0.5">{formation.duration}</div>
                  <div className="text-xs text-[#4A5562] mt-0.5">
                    {formation.status.join(' • ')}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF7EE] p-3.5 border border-[#E6D19F]">
                  <div className="text-xs text-[#6E4F14] font-medium">Diplôme préparé</div>
                  <div className="font-bold text-[#101820] mt-0.5">{formation.diploma}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Schéma visuel du rythme d'alternance */}
          <div className="rounded-2xl bg-[#F7F4EF] border border-[#DFD7CD] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#101820]">
                Schéma du rythme d’alternance (sur 12 semaines types)
              </h3>
              <span className="text-xs font-bold text-[#6E4F14]">{formation.scheduleLabel}</span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
              {formation.termPattern.map((slot, i) => (
                <div
                  key={`modal-slot-${i}`}
                  className={`rounded-lg py-2 px-1 text-center text-[11px] font-bold ${
                    slot === 'mfr'
                      ? 'bg-[#CEAB5D] text-[#101820]'
                      : slot === 'entreprise'
                      ? 'bg-[#2B4C65] text-white'
                      : 'bg-[#DFD7CD] text-[#4A5562]'
                  }`}
                >
                  <div>S{i + 1}</div>
                  <div className="text-[10px] font-medium opacity-90">
                    {slot === 'mfr' ? 'MFR' : slot === 'entreprise' ? 'Entr.' : 'Pause'}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#4A5562] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8B651B] shrink-0" aria-hidden="true" />
              {formation.nextIntake} — {formation.internshipWindow}.
            </p>
          </div>

          {/* 4 blocs détaillés */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-[#EDE6DC] p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#2F634A]" aria-hidden="true" />
                Prérequis & Accès
              </h3>
              <ul className="space-y-2 text-sm text-[#222C36]">
                {formation.prerequisites.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#8B651B] font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#EDE6DC] p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
                Objectifs & Compétences
              </h3>
              <ul className="space-y-2 text-sm text-[#222C36]">
                {formation.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#8B651B] font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#EDE6DC] p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#2B4C65]" aria-hidden="true" />
                Débouchés métiers
              </h3>
              <ul className="space-y-2 text-sm text-[#222C36]">
                {formation.careers.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#2B4C65] font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#EDE6DC] p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#101820] flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#5A3F6B]" aria-hidden="true" />
                Poursuites d’études
              </h3>
              <ul className="space-y-2 text-sm text-[#222C36]">
                {formation.furtherStudies.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#5A3F6B] font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Barre d'actions pied de fiche */}
        <div className="no-print sticky bottom-0 bg-[#F7F4EF] border-t border-[#DFD7CD] px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadFormationPlaquette(formation)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#DFD7CD] hover:border-[#101820] text-sm font-semibold text-[#101820] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Télécharger la plaquette
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#DFD7CD] hover:border-[#101820] text-sm font-semibold text-[#101820] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#8B651B]" aria-hidden="true" />
              Imprimer / PDF
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onPreRegister(formation);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] font-bold text-sm shadow-xs transition-colors cursor-pointer"
          >
            Demander un RDV / Pré-inscription
          </button>
        </div>
      </div>
    </div>
  );
};
