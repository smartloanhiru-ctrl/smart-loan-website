import React from 'react';
import { Award, Compass, Tag } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

export const OffersAndAbout: React.FC = () => {
  const { config, language, t } = useSite();
  const offerLabels = UI_LABELS[language].offers;
  const aboutLabels = UI_LABELS[language].about;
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

      {/* About, Mission & Vision */}
      <section id="about" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${config.theme.accentColor}1a`,
                color: config.theme.primaryColor,
              }}
            >
              {aboutLabels.eyebrow}
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {aboutLabels.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t(config.about.intro)}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="sl-card-radius border border-slate-200 bg-slate-50 p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: config.theme.primaryColor }}
                >
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-extrabold text-slate-900">
                  {aboutLabels.missionTitle}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {t(config.about.mission)}
              </p>
            </div>

            <div className="sl-card-radius border border-slate-200 bg-slate-50 p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: config.theme.accentColor }}
                >
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-extrabold text-slate-900">
                  {aboutLabels.visionTitle}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {t(config.about.vision)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
