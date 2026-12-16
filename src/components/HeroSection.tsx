import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const HeroSection: React.FC = () => {
  const { config, t } = useSite();
  const { primaryColor, accentColor, secondaryAccent } = config.theme;

  return (
    <section
      id="home"
      className="relative overflow-hidden py-14 text-white sm:py-20 lg:py-24"
      style={{
        background: `radial-gradient(circle at 82% 18%, rgba(56, 189, 248, 0.28) 0%, transparent 45%), radial-gradient(circle at 12% 85%, ${accentColor}44 0%, transparent 45%), linear-gradient(135deg, #030b1c 0%, ${primaryColor} 45%, #0e3a8a 80%, ${accentColor} 100%)`,
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-200 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-sky-300" />
            <span>{t(config.hero.badge)}</span>
          </div>

          <h1 className="font-heading mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
            {t(config.hero.headline)}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t(config.hero.subheadline)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              style={{
                background: `linear-gradient(90deg, ${accentColor}, #0284c7)`,
              }}
            >
              <span>{t(config.hero.primaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <span>{t(config.hero.secondaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              No Hidden Fees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              24–48 Hr Branch Approval
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sky-300" />
              Gampaha • Kirindiwela • Nittambuwa • Kadawatha
            </span>
          </div>
        </div>

        {/* Right Visual Card (Uploaded image OR crisp interactive summary card) */}
        <div className="lg:col-span-5">
          {config.hero.heroImageUrl ? (
            <div className="sl-card-radius overflow-hidden border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-md">
              <img
                src={config.hero.heroImageUrl}
                alt={config.theme.brandName}
                className="sl-card-radius h-80 w-full object-cover sm:h-96"
              />
            </div>
          ) : (
            <div className="sl-card-radius border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Quick Loan Snapshot
                  </p>
                  <p className="font-heading mt-0.5 text-xl font-bold text-white">
                    Vehicle & Business Finance
                  </p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold text-white"
                  style={{ background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})` }}
                >
                  LKR
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {config.loanProducts.slice(0, 2).map((product) => (
                  <a
                    key={product.id}
                    href="#services"
                    className="block rounded-xl border border-white/15 bg-slate-900/40 p-4 transition hover:border-sky-400/60 hover:bg-slate-900/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-white">{t(product.title)}</span>
                      <ArrowRight className="h-4 w-4 text-sky-300" />
                    </div>
                    <p className="mt-1 text-xs text-slate-300">
                      LKR {product.minAmountLkr.toLocaleString()} – {product.maxAmountLkr.toLocaleString()} • {product.minMonths}–{product.maxMonths} months
                    </p>
                  </a>
                ))}
              </div>

              {/* Stats Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 pt-2">
                {config.hero.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-center"
                  >
                    <div className="font-heading text-xl font-extrabold text-white sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">{t(stat.label)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Stats Strip when custom hero image is active */}
      {config.hero.heroImageUrl && (
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:grid-cols-4">
            {config.hero.stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="font-heading text-2xl font-extrabold text-white">{stat.value}</div>
                <div className="mt-0.5 text-xs text-slate-200">{t(stat.label)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
