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

/* Animated finance backdrop: growth chart, bars and floating coins in the logo colours */
const FINANCE_CSS = `
@keyframes fin-float { 0%,100% { transform: translateY(0) rotate(-6deg) } 50% { transform: translateY(-18px) rotate(8deg) } }
@keyframes fin-bar { 0%,100% { transform: scaleY(.55) } 50% { transform: scaleY(1) } }
@keyframes fin-draw { 0% { stroke-dashoffset: 1; opacity: 1 } 60%,88% { stroke-dashoffset: 0; opacity: 1 } 100% { stroke-dashoffset: 0; opacity: 0 } }
@keyframes fin-drift { 0%,100% { transform: translate(0,0) } 50% { transform: translate(40px,26px) } }
@keyframes fin-shine { to { background-position: 200% center } }
.fin-coin { position:absolute; border-radius:9999px; color:#fff; font-weight:800;
  box-shadow: inset 0 0 0 4px rgba(255,255,255,.35), 0 14px 26px -10px rgba(76,29,149,.55); animation: fin-float 6s ease-in-out infinite; }
.fin-bar { transform-origin: bottom; transform-box: fill-box; animation: fin-bar 3.6s ease-in-out infinite; }
.fin-line { stroke-dasharray: 1; animation: fin-draw 7s ease-in-out infinite; }
.fin-blob { position:absolute; border-radius:9999px; filter: blur(70px); animation: fin-drift 14s ease-in-out infinite; }
.fin-title { background-image: linear-gradient(90deg,#1d4ed8,#7e22ce,#db2777,#7e22ce,#1d4ed8); background-size:200% auto;
  -webkit-background-clip:text; background-clip:text; color:transparent; animation: fin-shine 7s linear infinite; }
@media (prefers-reduced-motion: reduce) { .fin-coin,.fin-bar,.fin-line,.fin-blob,.fin-title { animation: none } }
`;

const COINS = [
  { text: 'Rs', pos: 'left-1 top-2 md:left-[6%] md:top-16', size: 'h-16 w-16 text-xl', from: '#7e22ce', to: '#db2777', delay: '0s' },
  { text: '%', pos: 'left-1 top-64 md:left-[15%]', size: 'h-11 w-11 text-lg', from: '#1d4ed8', to: '#38bdf8', delay: '-2s' },
  { text: 'Rs', pos: 'right-1 top-4 md:right-[7%] md:top-24', size: 'h-14 w-14 text-lg', from: '#1d4ed8', to: '#7e22ce', delay: '-3s' },
  { text: '%', pos: 'right-1 top-60 md:right-[16%] md:top-72', size: 'h-12 w-12 text-xl', from: '#db2777', to: '#f472b6', delay: '-1s' },
];

const FinanceBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-x-0 top-0 h-[430px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_88%,transparent)]" aria-hidden="true">
    <style>{FINANCE_CSS}</style>
    <div className="fin-blob -left-20 top-0 h-72 w-72 bg-purple-400/30" />
    <div className="fin-blob -right-16 top-10 h-80 w-80 bg-pink-400/25" style={{ animationDelay: '-5s' }} />
    <div className="fin-blob left-1/3 top-72 h-64 w-64 bg-blue-400/20" style={{ animationDelay: '-9s' }} />

    <svg className="absolute inset-0 h-full w-full max-sm:opacity-40" viewBox="0 0 1440 430" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="fin-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="50%" stopColor="#7e22ce" />
          <stop offset="100%" stopColor="#db2777" />
        </linearGradient>
      </defs>
      {[100, 190, 280, 370].map((y) => (
        <line key={y} x1="0" x2="1440" y1={y} y2={y} stroke="#6366f1" strokeOpacity="0.1" strokeDasharray="4 8" />
      ))}
      <path
        className="fin-line"
        pathLength={1}
        d="M0 380 L150 320 L270 350 L420 270 L600 310 L760 240 L900 270 L1060 170 L1200 200 L1440 40"
        stroke="url(#fin-grad)"
        strokeWidth="4"
        strokeOpacity="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    {['left-4', 'right-4'].map((side) => (
      <svg key={side} className={`absolute bottom-6 h-20 w-24 lg:h-44 lg:w-56 ${side}`} viewBox="0 0 224 176">
        {[50, 78, 68, 112, 150].map((h, i) => (
          <rect
            key={i}
            className="fin-bar"
            x={10 + i * 42}
            y={176 - h}
            width="26"
            height={h}
            rx="7"
            fill={['#1d4ed8', '#4f46e5', '#7e22ce', '#a21caf', '#db2777'][i]}
            fillOpacity="0.4"
            style={{ animationDelay: `${i * -0.45}s` }}
          />
        ))}
      </svg>
    ))}

    {COINS.map((c, i) => (
      <span
        key={i}
        className={`fin-coin flex items-center justify-center max-md:[scale:.65] ${c.pos} ${c.size}`}
        style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})`, animationDelay: c.delay }}
      >
        {c.text}
      </span>
    ))}
  </div>
);

/* 3D glass card: tilts toward the pointer, with a light spot that follows it */
const WHY_CSS = `
.why-wrap { perspective: 1100px; }
.why-card { position:relative; height:100%; transform-style:preserve-3d;
  transform: rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--lift,0px));
  transition: transform .18s ease-out, box-shadow .25s ease;
  background: linear-gradient(145deg, rgba(255,255,255,.20), rgba(255,255,255,.07));
  border:1px solid rgba(255,255,255,.28); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 10px 0 -4px rgba(30,10,80,.45), 0 26px 40px -18px rgba(10,5,45,.75); }
.why-card:hover { --lift:-10px; box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 14px 0 -5px rgba(30,10,80,.5), 0 44px 60px -22px rgba(10,5,45,.85); }
.why-glow { position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .25s ease;
  background: radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.28), transparent 65%); }
.why-card:hover .why-glow { opacity:1; }
.why-pop { transition: transform .25s ease; }
.why-card:hover .why-pop { transform: translateZ(38px); }
.why-card:hover .why-icon { transform: translateZ(60px) rotate(-8deg) scale(1.12); }
@keyframes why-sway { 0%,100% { transform: rotateX(5deg) rotateY(-7deg) translateY(0) } 50% { transform: rotateX(-4deg) rotateY(7deg) translateY(-8px) } }
@keyframes why-sweep { 0%,100% { background-position: 0% 0% } 50% { background-position: 100% 100% } }
@media (hover: none) {
  .why-card { animation: why-sway 5s ease-in-out infinite; }
  .why-wrap:nth-child(2) .why-card { animation-delay: -1.7s; }
  .why-wrap:nth-child(3) .why-card { animation-delay: -3.4s; }
  .why-glow { opacity:1; background: linear-gradient(135deg, transparent 35%, rgba(255,255,255,.22) 50%, transparent 65%);
    background-size: 300% 300%; animation: why-sweep 6s ease-in-out infinite; }
}
@media (prefers-reduced-motion: reduce) { .why-card { transform:none !important; animation:none } .why-glow { animation:none } }
`;

const TiltCard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--rx', `${(0.5 - y) * 16}deg`);
    card.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget.firstElementChild as HTMLElement;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };
  return (
    <div className="why-wrap" onPointerMove={move} onPointerLeave={leave}>
      <div className="why-card rounded-3xl p-7">
        <span className="why-glow" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
};

export const ServicesSection: React.FC = () => {
  const { config, language, t, setSelectedLoanNote } = useSite();
  const labels = UI_LABELS[language].services;

  const handleBookProduct = (prod: LoanProduct) => {
    setSelectedLoanNote(`Inquiry about ${t(prod.title)}`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative border-t border-slate-200/80 bg-white pt-16 sm:pt-20">
      <FinanceBackdrop />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-[40px] px-2 text-center [background:radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.7)_60%,transparent)]">
          <span className="inline-block rounded-full bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
            {labels.eyebrow}
          </span>
          <h2 className="fin-title font-heading mt-3 pb-1 text-3xl font-extrabold leading-snug sm:text-5xl sm:leading-snug">
            {labels.heading}
          </h2>
          <p className="mt-2 text-sm font-semibold text-slate-800 sm:text-lg">{labels.subheading}</p>
        </div>

        {/* Loan Cards */}
        <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-2">
          {config.loanProducts.map((product) => (
            <div
              key={product.id}
              className="sl-card-radius flex flex-col justify-between border border-purple-100 bg-white/90 p-6 shadow-lg backdrop-blur-sm transition hover:border-purple-300 hover:shadow-md sm:p-8"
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

      </div>

      {/* Why Choose Smart Loan */}
      <div
        className="relative mt-16 overflow-hidden py-16 text-white sm:py-20"
        style={{ background: 'linear-gradient(125deg, #172554 0%, #1d4ed8 35%, #5b21b6 70%, #3b0764 100%)' }}
      >
        <style>{WHY_CSS}</style>
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-400/40 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-fuchsia-500/35 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-violet-400/40 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-heading text-center text-2xl font-extrabold text-white drop-shadow sm:text-4xl">
            {labels.whyTitle}
          </h3>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {config.about.whyChoose.map((item, idx) => {
              const Icon = idx === 0 ? Zap : idx === 1 ? ShieldCheck : Sparkles;
              return (
                <TiltCard key={item.id}>
                  <div className="why-pop why-icon inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-purple-600 text-white shadow-lg shadow-purple-950/50">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h4 className="why-pop font-heading mt-5 text-xl font-bold text-white">{t(item.title)}</h4>
                  <p className="why-pop mt-2 text-sm font-medium leading-relaxed text-blue-50 sm:text-base">
                    {t(item.desc)}
                  </p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
