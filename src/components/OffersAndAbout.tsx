import React from 'react';
import { Award, Compass, Tag } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

export const OffersAndAbout: React.FC = () => {
  const { config, language, t } = useSite();
  const offerLabels = UI_LABELS[language].offers;
  const aboutLabels = UI_LABELS[language].about;
  const activeOffers = config.offers.filter((o) => o.active);
  const { primaryColor, accentColor, secondaryAccent } = config.theme;

  return (
    <>
      {/* Offers */}
      {activeOffers.length > 0 && (
        <section className="bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p
              className="font-heading text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: accentColor }}
            >
              {offerLabels.eyebrow}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {offerLabels.heading}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {activeOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="sr-lift overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm"
                >
                  {offer.imageUrl ? (
                    <img src={offer.imageUrl} alt={t(offer.title)} className="h-56 w-full object-cover" />
                  ) : (
                    <div
                      className="h-2 w-full"
                      style={{ background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})` }}
                    />
                  )}
                  <div className="p-6 sm:p-7">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Tag className="h-3 w-3" />
                      {t(offer.badge)}
                    </span>
                    <h3 className="font-heading mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
                      {t(offer.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(offer.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About, Mission & Vision */}
      <section id="about" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p
                className="font-heading text-xs font-bold uppercase tracking-[0.25em]"
                style={{ color: accentColor }}
              >
                02 — {aboutLabels.eyebrow}
              </p>
              <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                {aboutLabels.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-slate-600 lg:col-span-6">{t(config.about.intro)}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div
              className="sr-lift rounded-[28px] p-7 text-white sm:p-9"
              style={{ backgroundColor: primaryColor }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: accentColor }}
              >
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-heading mt-5 text-2xl font-extrabold">{aboutLabels.missionTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{t(config.about.mission)}</p>
            </div>

            <div className="sr-lift rounded-[28px] border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-heading mt-5 text-2xl font-extrabold text-slate-900">
                {aboutLabels.visionTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">{t(config.about.vision)}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
