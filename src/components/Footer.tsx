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

  return (
    <footer
      className="border-t border-slate-800 text-slate-300"
      style={{ backgroundColor: config.theme.primaryColor }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t(config.about.intro)}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={config.contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <button
                type="button"
                onClick={openAdminPortal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-sky-200 hover:bg-white/20"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{labels.customizeHint}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white">
                  {navLabels.services}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  {navLabels.about}
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white">
                  {navLabels.news}
                </a>
              </li>
              <li>
                <a href="#branches" className="hover:text-white">
                  {navLabels.branches}
                </a>
              </li>
              <li>
                <a href="#directors" className="hover:text-white">
                  {UI_LABELS[language].directors.navLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Branch Hotlines
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              {config.branches.map((b) => (
                <li key={b.id} className="flex justify-between gap-2">
                  <span className="text-slate-300">{t(b.name)}</span>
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="sl-card-radius relative max-w-lg bg-white p-6 text-slate-800 shadow-2xl"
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
