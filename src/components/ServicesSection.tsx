import React from 'react';
import { Briefcase, Car, Check, Coins, FileCheck2, Home, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';
import type { LoanProduct } from '../types/site';

function renderProductIcon(icon: LoanProduct['icon']) {
  switch (icon) {
    case 'car':
      return <Car className="h-6 w-6" />;
    case 'briefcase':
      return <Briefcase className="h-6 w-6" />;
    case 'home':
      return <Home className="h-6 w-6" />;
    default:
      return <Coins className="h-6 w-6" />;
  }
}

export const ServicesSection: React.FC = () => {
  const { config, language, t, setSelectedLoanNote } = useSite();
  const labels = UI_LABELS[language].services;

  const handleBookProduct = (prod: LoanProduct) => {
    setSelectedLoanNote(`Inquiry about ${t(prod.title)}`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: `${config.theme.accentColor}1a`,
              color: config.theme.primaryColor,
            }}
          >
            {labels.eyebrow}
          </span>
          <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {labels.heading}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{labels.subheading}</p>
        </div>

        {/* Loan Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {config.loanProducts.map((product) => (
            <div
              key={product.id}
              className="sl-card-radius flex flex-col justify-between border border-slate-200 bg-slate-50/60 p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
                    }}
                  >
                    {renderProductIcon(product.icon)}
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {labels.rangeLabel}
                    </div>
                    <div className="font-heading text-sm font-extrabold text-slate-900">
                      LKR {product.minAmountLkr.toLocaleString()} – {product.maxAmountLkr.toLocaleString()}
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {labels.termLabel}: {product.minMonths}–{product.maxMonths} months
                    </div>
                  </div>
                </div>

                <h3 className="font-heading mt-5 text-2xl font-extrabold text-slate-900">
                  {t(product.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{t(product.summary)}</p>

                {/* Highlights */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {labels.highlightsTitle}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: config.theme.accentColor }}
                        />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Required Documents */}
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <FileCheck2 className="h-4 w-4 text-emerald-600" />
                    <span>{labels.docsTitle}</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {product.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{t(doc)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleBookProduct(product)}
                className="mt-6 w-full rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: config.theme.primaryColor }}
              >
                {labels.inquireBtn}
              </button>
            </div>
          ))}
        </div>

        {/* Why Choose Smart Loan */}
        <div className="mt-16">
          <h3 className="font-heading text-center text-2xl font-extrabold text-slate-900">
            {labels.whyTitle}
          </h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {config.about.whyChoose.map((item, idx) => {
              const Icon = idx === 0 ? Zap : idx === 1 ? ShieldCheck : Sparkles;
              return (
                <div
                  key={item.id}
                  className="sl-card-radius border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: config.theme.accentColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading mt-4 text-lg font-bold text-slate-900">
                    {t(item.title)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(item.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
