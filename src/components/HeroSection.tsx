import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';

function getHeroLogoUrl(): string {
  if (typeof window === 'undefined') return '/logo.png';
  const match = window.location.pathname.match(/^(\/[^/]+)\//);
  const base = match && match[1] !== '/src' ? `${match[1]}/` : '/';
  return `${base}logo.png`;
}

export const HeroSection: React.FC = () => {
  const { config, t } = useSite();
  const [logoFailed, setLogoFailed] = useState(false);

  const logoSrc = config.theme.logoDataUrl || getHeroLogoUrl();

  return (
    <section
      id="home"
      className="sl-hero-white relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Side: Big 3D SMART LOAN Name + Copy & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="sl-hero-badge">
            <ShieldCheck className="h-4 w-4 text-pink-600" />
            <span>{t(config.hero.badge)}</span>
          </div>

          {/* Big 3D Brand Title */}
          <div className="mt-5">
            <span className="sl-title-3d block text-5xl uppercase sm:text-6xl xl:text-7xl">
              {config.theme.brandName || 'SMART LOAN'}
            </span>
          </div>

          <h1 className="font-heading mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]">
            {t(config.hero.headline)}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            {t(config.hero.subheadline)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#services"
              className="sl-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md"
            >
              <span>{t(config.hero.primaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="sl-btn-fusion inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md"
            >
              <span>{t(config.hero.secondaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              No Hidden Fees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-purple-600" />
              24–48 Hr Branch Approval
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-pink-600" />
              Gampaha • Kirindiwela • Nittambuwa • Kadawatha
            </span>
          </div>
        </div>

        {/* Right Side: Big Spinning Smart Logo + Editorial Snapshot Card */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6">
          {/* Big Spinning Logo Stage */}
          {!logoFailed && (
            <div className="sl-logo-stage h-52 w-52 sm:h-64 sm:w-64 p-5">
              <img
                src={logoSrc}
                alt={config.theme.brandName}
                onError={() => setLogoFailed(true)}
                className="sl-logo-spin-big h-40 w-40 sm:h-48 sm:w-48 object-contain"
              />
            </div>
          )}

          {/* White Editorial Snapshot & Stats Card */}
          <div className="sl-card-editorial sl-card-fusion w-full p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                  Quick Loan Snapshot
                </p>
                <p className="font-heading mt-0.5 text-lg font-bold text-slate-900">
                  Vehicle &amp; Business Finance
                </p>
              </div>
              <span className="sl-pill-pink rounded-full px-3 py-1 text-xs font-bold shadow-xs">
                LKR
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {config.loanProducts.slice(0, 2).map((product) => (
                <a
                  key={product.id}
                  href="#services"
                  className="block rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 transition hover:border-blue-400 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-slate-900">
                      {t(product.title)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-blue-600" />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    LKR {product.minAmountLkr.toLocaleString()} –{' '}
                    {product.maxAmountLkr.toLocaleString()} • {product.minMonths}–
                    {product.maxMonths} months
                  </p>
                </a>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
              {config.hero.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-center shadow-2xs"
                >
                  <div className="font-heading text-lg font-extrabold text-blue-700 sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">{t(stat.label)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};