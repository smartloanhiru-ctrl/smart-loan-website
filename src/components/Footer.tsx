import React, { useState } from 'react';
import { Facebook, Lock, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';
import { BrandLogo } from './BrandLogo';

type PolicyType = 'privacy' | 'terms' | 'scam' | null;

export const Footer: React.FC = () => {
  const { config, language, t, openAdminPortal } = useSite();
  const labels = UI_LABELS[language].footer;
  const navLabels = UI_LABELS[language].nav;
  const [policyModal, setPolicyModal] = useState<PolicyType>(null);
  const { primaryColor, accentColor } = config.theme;

  return (
    <footer className="relative text-white/80" style={{ backgroundColor: primaryColor }}>
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }} />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo inverted />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{t(config.about.intro)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={config.contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="sr-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <button
                type="button"
                onClick={openAdminPortal}
                className="sr-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white/80 transition hover:bg-white/20"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{labels.customizeHint}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: '#services', label: navLabels.services },
                { href: '#about', label: navLabels.about },
                { href: '#news', label: navLabels.news },
                { href: '#branches', label: navLabels.branches },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">Branch Hotlines</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {config.branches.map((b) => (
                <li key={b.id} className="flex justify-between gap-2 border-b border-white/10 pb-2">
                  <span className="text-white/70">{t(b.name)}</span>
                  <a
                    href={`tel:${b.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-white hover:underline"
                  >
                    {b.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {config.theme.brandName}. {labels.rights}
          </p>
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={() => setPolicyModal('privacy')} className="hover:text-white">
              {labels.privacy}
            </button>
            <button type="button" onClick={() => setPolicyModal('terms')} className="hover:text-white">
              {labels.terms}
            </button>
            <button type="button" onClick={() => setPolicyModal('scam')} className="hover:text-white">
              {labels.scamPolicy}
            </button>
          </div>
        </div>
      </div>

      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="relative max-w-lg rounded-[28px] bg-white p-7 text-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-heading text-xl font-extrabold text-slate-900">
              {policyModal === 'privacy'
                ? labels.privacy
                : policyModal === 'terms'
                ? labels.terms
                : labels.scamPolicy}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {policyModal === 'scam'
                ? t(config.securityNotice.message)
                : policyModal === 'privacy'
                ? 'Customer inquiry details submitted on this website are used solely to arrange requested callbacks and branch consultations. SMART LOAN does not sell or share personal information with unauthorized third parties.'
                : 'Final loan approval, rates, and repayment agreements are executed in person at authorized SMART LOAN branches subject to collateral inspection and verification.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
