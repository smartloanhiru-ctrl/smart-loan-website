import React from 'react';
import { Award, Compass, Tag } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

/* Heading split into a blue line and a pink line */
const ABOUT_HEADING = {
  en: ['Built on Trust', 'Local Relationships'],
  si: ['විශ්වාසය', 'සහ දේශීය සබඳතා මත ගොඩනැගුණු සේවාව'],
  ta: ['நம்பிக்கை மற்றும்', 'உள்ளூர் உறவுகளின் அடித்தளம்'],
};

const ABOUT_CSS = `
.ab-coin { transform-style:preserve-3d; animation: ab-spin 5s linear infinite; }
@keyframes ab-spin { from { transform: rotateY(0deg) } to { transform: rotateY(360deg) } }
.ab-card { transition: transform .25s ease, box-shadow .25s ease; }
.ab-card:hover { transform: translateY(-8px); box-shadow: 0 28px 44px -24px rgba(76,29,149,.4); }
@media (prefers-reduced-motion: reduce) { .ab-coin { animation:none } }
`;

/* Stacked copies of the logo give it the thickness of a coin while it spins */
const CoinLogo: React.FC<{ src: string }> = ({ src }) => (
  <div className="mx-auto h-24 w-44 sm:h-28 sm:w-52 [perspective:900px]" aria-hidden="true">
    <div className="ab-coin relative h-full w-full">
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((z) => (
        <img
          key={z}
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
          style={{ transform: `translateZ(${z}px)`, filter: Math.abs(z) === 5 ? undefined : 'brightness(.72)' }}
        />
      ))}
    </div>
  </div>
);

export const OffersSection: React.FC = () => {
  const { config, language, t } = useSite();
  const offerLabels = UI_LABELS[language].offers;
  const activeOffers = config.offers.filter((o) => o.active);

  return (
    <>
      {/* Offers Section */}
      {activeOffers.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {offerLabels.eyebrow}
                </span>
                <h2 className="font-heading mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {offerLabels.heading}
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {activeOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="sl-card-radius overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  {offer.imageUrl ? (
                    <img
                      src={offer.imageUrl}
                      alt={t(offer.title)}
                      className="h-56 w-full object-cover"
                    />
                  ) : (
                    <div
                      className="h-2 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${config.theme.accentColor}, ${config.theme.secondaryAccent})`,
                      }}
                    />
                  )}
                  <div className="p-6">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
                      style={{ backgroundColor: config.theme.primaryColor }}
                    >
                      <Tag className="h-3 w-3" />
                      {t(offer.badge)}
                    </span>
                    <h3 className="font-heading mt-3 text-xl font-bold text-slate-900">
                      {t(offer.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(offer.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export const AboutSection: React.FC = () => {
  const { config, language, t } = useSite();
  const aboutLabels = UI_LABELS[language].about;

  return (
    <section id="about" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <style>{ABOUT_CSS}</style>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-center">
            <CoinLogo src={config.theme.logoDataUrl || `${import.meta.env.BASE_URL}logo.png`} />
            <span
              className="mt-5 inline-block rounded-full px-6 py-2 text-base font-extrabold uppercase tracking-wide"
              style={{ backgroundColor: `${config.theme.accentColor}1a`, color: config.theme.primaryColor }}
            >
              {aboutLabels.eyebrow}
            </span>
            <h2 className="mt-4">
              <span className="block text-4xl text-blue-700 sm:text-6xl">{(ABOUT_HEADING[language] || ABOUT_HEADING.en)[0]}</span>
              <span className="mt-1 block text-2xl text-pink-600 sm:text-4xl">
                {(ABOUT_HEADING[language] || ABOUT_HEADING.en)[1]}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600">{t(config.about.intro)}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { title: aboutLabels.missionTitle, text: t(config.about.mission), Icon: Compass, color: '#1d4ed8' },
              { title: aboutLabels.visionTitle, text: t(config.about.vision), Icon: Award, color: '#db2777' },
            ].map(({ title, text, Icon, color }) => (
              <div
                key={title}
                className="ab-card rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm sm:min-h-[340px]"
                style={{ borderTop: `5px solid ${color}` }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-slate-900">{title}</h3>
                </div>
                <p className="mt-5 text-base leading-relaxed text-slate-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
};
