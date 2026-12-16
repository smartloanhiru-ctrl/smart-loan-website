import React from 'react';
import { ArrowUpRight, Briefcase, Car, Check, Coins, FileCheck2, Home, ShieldCheck, Sparkles, Zap } from 'lucide-react';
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
  const { primaryColor, accentColor } = config.theme;

  const handleBookProduct = (prod: LoanProduct) => {
    setSelectedLoanNote(`Inquiry about ${t(prod.title)}`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Loan products */}
      <section id="services" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p
                className="font-heading text-xs font-bold uppercase tracking-[0.25em]"
                style={{ color: accentColor }}
              >
                01 — {labels.eyebrow}
              </p>
              <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                {labels.heading}
              </h2>
              <p className="mt-4 text-sm text-slate-600 sm:text-base">{labels.subheading}</p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <span>{labels.inquireBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {config.loanProducts.map((product) => (
              <div
                key={product.id}
                className="sr-lift flex flex-col justify-between rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-sm"
                      style={{ background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})` }}
                    >
                      {renderProductIcon(product.icon)}
                    </div>
                    <div
                      className="rounded-2xl px-4 py-2.5 text-right text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                        {labels.rangeLabel}
                      </div>
                      <div className="font-heading text-sm font-extrabold">
                        LKR {product.minAmountLkr.toLocaleString()} – {product.maxAmountLkr.toLocaleString()}
                      </div>
                      <div className="text-xs font-medium text-white/70">
                        {labels.termLabel}: {product.minMonths}–{product.maxMonths} months
                      </div>
                    </div>
                  </div>

                  <h3 className="font-heading mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {t(product.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t(product.summary)}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {labels.highlightsTitle}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {product.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: accentColor }}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                      <FileCheck2 className="h-4 w-4 text-emerald-600" />
                      <span>{labels.docsTitle}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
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
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                  style={{ backgroundColor: primaryColor }}
                >
                  <span>{labels.inquireBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us: dark band */}
      <section className="relative overflow-hidden py-16 text-white sm:py-20" style={{ backgroundColor: primaryColor }}>
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-heading text-center text-3xl font-extrabold sm:text-4xl">{labels.whyTitle}</h3>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {config.about.whyChoose.map((item, idx) => {
              const Icon = idx === 0 ? Zap : idx === 1 ? ShieldCheck : Sparkles;
              return (
                <div key={item.id} className="sr-glass sr-lift rounded-[28px] p-7">
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading mt-5 text-xl font-bold">{t(item.title)}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t(item.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
