import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SITE_TEMPLATES } from '../config/templates';
import { Logo3DShowcase } from './Logo3DShowcase';

const POPPINS_FONT = {
  fontFamily: "'Poppins', 'Noto Sans Sinhala', 'Noto Sans Tamil', sans-serif",
};

export const HeroSection: React.FC = () => {
  const { config, t } = useSite();
  const templateId = config.theme.templateId || 'royal-executive';
  const templateMeta = SITE_TEMPLATES.find((tpl) => tpl.id === templateId) || SITE_TEMPLATES[0];
  const isDarkHero = templateMeta.isDarkHero;

  const { primaryColor, accentColor, secondaryAccent } = config.theme;

  const heroBackground =
    templateId === 'royal-executive'
      ? `radial-gradient(circle at 82% 18%, rgba(56, 189, 248, 0.28) 0%, transparent 45%), radial-gradient(circle at 12% 85%, ${accentColor}44 0%, transparent 45%), linear-gradient(135deg, #030b1c 0%, ${primaryColor} 45%, #0e3a8a 80%, ${accentColor} 100%)`
      : templateId === 'emerald-trust'
      ? `radial-gradient(circle at 84% 18%, rgba(245, 158, 11, 0.22) 0%, transparent 42%), radial-gradient(circle at 10% 85%, rgba(16, 185, 129, 0.32) 0%, transparent 48%), linear-gradient(135deg, #022c22 0%, ${primaryColor} 48%, #047857 85%, #0d9488 100%)`
      : templateId === 'midnight-luxury'
      ? `radial-gradient(circle at 80% 18%, rgba(56, 189, 248, 0.24) 0%, transparent 44%), radial-gradient(circle at 14% 82%, rgba(129, 140, 248, 0.24) 0%, transparent 46%), linear-gradient(135deg, #050811 0%, #0f172a 50%, #1e1b4b 100%)`
      : undefined;

  const brandTitle = isDarkHero ? (
    <span
      className="font-heading block text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl xl:text-7xl"
      style={{
        fontFamily: "'Outfit', sans-serif",
        backgroundImage: `linear-gradient(90deg, #ffffff 0%, #bae6fd 55%, ${secondaryAccent} 100%)`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
      }}
    >
      {config.theme.brandName || 'SMART LOAN'}
    </span>
  ) : (
    <span
      className="sl-title-3d block text-5xl uppercase leading-none sm:text-6xl xl:text-7xl"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {config.theme.brandName || 'SMART LOAN'}
    </span>
  );

  return (
    <section
      id="home"
      className={`relative overflow-hidden py-14 sm:py-20 lg:py-24 ${
        isDarkHero ? 'text-white' : 'sl-hero-white text-slate-900'
      }`}
      style={heroBackground ? { background: heroBackground } : undefined}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Side */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Mobile: Animated Logo උඩින්ම, ඊට යටින් SMART LOAN */}
          <div className="mt-6 flex flex-col items-center gap-4 lg:hidden">
            <Logo3DShowcase darkStage={isDarkHero} />
            <div>{brandTitle}</div>
          </div>

          {/* Desktop: SMART LOAN */}
          <div className="mt-5 hidden lg:block">{brandTitle}</div>

          {/* Badge under SMART LOAN */}
          <div className="mt-4">
            <div
              className={
                isDarkHero
                  ? 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-200 backdrop-blur-sm'
                  : 'sl-hero-badge'
              }
              style={POPPINS_FONT}
            >
              <ShieldCheck className={`h-4 w-4 ${isDarkHero ? 'text-sky-300' : 'text-pink-600'}`} />
              <span>{t(config.hero.badge)}</span>
            </div>
          </div>

          <h1
            className={`mt-4 text-2xl font-light leading-snug tracking-normal sm:text-3xl lg:text-[2.15rem] lg:leading-snug ${
              isDarkHero ? 'text-slate-100' : 'text-slate-800'
            }`}
            style={POPPINS_FONT}
          >
            {t(config.hero.headline)}
          </h1>

          <p
            className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg lg:mx-0 ${
              isDarkHero ? 'text-slate-200' : 'text-slate-600'
            }`}
            style={POPPINS_FONT}
          >
            {t(config.hero.subheadline)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#services"
              className="sl-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md"
              style={
                isDarkHero
                  ? {
                      ...POPPINS_FONT,
                      background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})`,
                    }
                  : POPPINS_FONT
              }
            >
              <span>{t(config.hero.primaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className={
                isDarkHero
                  ? 'inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20'
                  : 'sl-btn-fusion inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md'
              }
              style={POPPINS_FONT}
            >
              <span>{t(config.hero.secondaryCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div
            className={`mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium sm:text-sm lg:justify-start ${
              isDarkHero ? 'text-slate-300' : 'text-slate-600'
            }`}
            style={POPPINS_FONT}
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className={`h-4 w-4 ${isDarkHero ? 'text-emerald-400' : 'text-blue-600'}`}
              />
              No Hidden Fees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className={`h-4 w-4 ${isDarkHero ? 'text-emerald-400' : 'text-purple-600'}`}
              />
              24–48 Hr Branch Approval
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className={`h-4 w-4 ${isDarkHero ? 'text-sky-300' : 'text-pink-600'}`} />
              Gampaha • Kirindiwela • Nittambuwa • Kadawatha
            </span>
          </div>
        </div>

        {/* Right Side: Desktop 3D Logo Stage + Loan Snapshot Card (Mobile: Snapshot Card only) */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6">
          <div className="hidden w-full lg:flex lg:justify-center">
            <Logo3DShowcase darkStage={isDarkHero} />
          </div>

          {config.hero.heroImageUrl ? (
            <div className="sl-card-radius w-full overflow-hidden border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-md">
              <img
                src={config.hero.heroImageUrl}
                alt={config.theme.brandName}
                className="sl-card-radius h-64 w-full object-cover"
              />
            </div>
          ) : (
            <div
              className={`sl-card-radius w-full p-6 shadow-xl ${
                isDarkHero
                  ? 'border border-white/15 bg-white/10 text-white backdrop-blur-md'
                  : 'sl-card-editorial sl-card-fusion'
              }`}
              style={POPPINS_FONT}
            >
              <div
                className={`flex items-center justify-between border-b pb-4 ${
                  isDarkHero ? 'border-white/15' : 'border-slate-200'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isDarkHero ? 'text-sky-300' : 'text-purple-700'
                    }`}
                  >
                    Quick Loan Snapshot
                  </p>
                  <p
                    className={`mt-0.5 text-lg font-medium ${
                      isDarkHero ? 'text-white' : 'text-slate-900'
                    }`}
                    style={POPPINS_FONT}
                  >
                    Vehicle &amp; Business Finance
                  </p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold text-white shadow-xs"
                  style={{
                    background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})`,
                  }}
                >
                  LKR
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {config.loanProducts.slice(0, 2).map((product) => (
                  <a
                    key={product.id}
                    href="#services"
                    className={`block rounded-xl border p-3.5 transition ${
                      isDarkHero
                        ? 'border-white/15 bg-slate-950/35 hover:border-sky-400/60 hover:bg-slate-950/55'
                        : 'border-slate-200 bg-slate-50/80 hover:border-blue-400 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-medium ${
                          isDarkHero ? 'text-white' : 'text-slate-900'
                        }`}
                        style={POPPINS_FONT}
                      >
                        {t(product.title)}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 ${isDarkHero ? 'text-sky-300' : 'text-blue-600'}`}
                      />
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        isDarkHero ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      LKR {product.minAmountLkr.toLocaleString()} –{' '}
                      {product.maxAmountLkr.toLocaleString()} • {product.minMonths}–
                      {product.maxMonths} months
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
                {config.hero.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className={`rounded-xl border px-3.5 py-2.5 text-center ${
                      isDarkHero
                        ? 'border-white/10 bg-white/5 text-white'
                        : 'border-slate-200 bg-white text-slate-900 shadow-2xs'
                    }`}
                  >
                    <div
                      className={`text-lg font-semibold sm:text-xl ${
                        isDarkHero ? 'text-white' : 'text-blue-700'
                      }`}
                      style={POPPINS_FONT}
                    >
                      {stat.value}
                    </div>
                    <div
                      className={`mt-0.5 text-xs ${
                        isDarkHero ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {t(stat.label)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};