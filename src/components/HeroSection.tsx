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
  const { primaryColor, accentColor } = config.theme;

  // Marquee words come from your own config, nothing hard-coded.
  const marqueeItems = [
    ...config.loanProducts.map((p) => t(p.title)),
    ...config.branches.map((b) => t(b.name)),
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden text-white"
      style={{ backgroundColor: primaryColor, ['--sr-accent' as string]: accentColor }}
    >
      <div className="sr-hero-glow" aria-hidden="true" />
      <div className="sr-hero-grid" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Left: copy */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <div className="sr-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
            </span>
            <ShieldCheck className="h-4 w-4" />
            <span>{t(config.hero.badge)}</span>
          </div>

          <p className="font-heading mt-6 text-sm font-bold uppercase tracking-[0.3em] text-white/60">
            {config.theme.brandName || 'SMART LOAN'}
          </p>

          <h1 className="font-heading mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            {t(config.hero.headline)}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
            {t(config.hero.subheadline)}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#services"
              className="sr-glow-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
              style={{ backgroundColor: accentColor }}
            >
              <span>{t(config.hero.primaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="sr-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <span>{t(config.hero.secondaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/75 sm:text-sm lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" style={{ color: accentColor }} />
              No Hidden Fees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" style={{ color: accentColor }} />
              24–48 Hr Branch Approval
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" style={{ color: accentColor }} />
              Gampaha • Kirindiwela • Nittambuwa • Kadawatha
            </span>
          </div>
        </div>

        {/* Right: 3D logo + snapshot */}
        <div className="flex flex-col items-center gap-6 lg:col-span-5">
          {!logoFailed && (
            <div className="sr-glass flex h-48 w-48 items-center justify-center rounded-full p-5 sm:h-60 sm:w-60">
              <img
                src={logoSrc}
                alt={config.theme.brandName}
                onError={() => setLogoFailed(true)}
                className="sr-spin3d h-36 w-36 object-contain sm:h-44 sm:w-44"
              />
            </div>
          )}

          <div className="sr-glass w-full rounded-[28px] p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Quick Loan Snapshot
                </p>
                <p className="font-heading mt-0.5 text-lg font-bold">Vehicle &amp; Business Finance</p>
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                LKR
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {config.loanProducts.slice(0, 2).map((product) => (
                <a
                  key={product.id}
                  href="#services"
                  className="block rounded-2xl border border-white/15 bg-white/5 p-3.5 transition hover:bg-white/15"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold">{t(product.title)}</span>
                    <ArrowRight className="h-4 w-4" style={{ color: accentColor }} />
                  </div>
                  <p className="mt-1 text-xs text-white/65">
                    LKR {product.minAmountLkr.toLocaleString()} – {product.maxAmountLkr.toLocaleString()} •{' '}
                    {product.minMonths}–{product.maxMonths} months
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {config.hero.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-white/15 bg-white/5 px-3.5 py-3 text-center"
                >
                  <div className="font-heading text-lg font-extrabold sm:text-xl">{stat.value}</div>
                  <div className="mt-0.5 text-xs text-white/65">{t(stat.label)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      {marqueeItems.length > 0 && (
        <div
          className="sr-marquee relative overflow-hidden border-y border-white/10 py-3.5"
          aria-hidden="true"
        >
          <div className="sr-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {marqueeItems.map((item, i) => (
                  <React.Fragment key={`${dup}-${i}`}>
                    <span className="font-heading px-6 text-sm font-bold uppercase tracking-wider text-white/80">
                      {item}
                    </span>
                    <em className="not-italic" style={{ color: accentColor }}>
                      ✦
                    </em>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
