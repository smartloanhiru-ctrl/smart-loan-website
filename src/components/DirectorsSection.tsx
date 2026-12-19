import React from 'react';
import { Award, User } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

export const DirectorsSection: React.FC = () => {
  const { config, language, t } = useSite();
  const labels = UI_LABELS[language].directors;

  if (!config.directors || config.directors.length === 0) return null;

  return (
    <section id="directors" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: `${config.theme.accentColor}1a`,
              color: config.theme.primaryColor,
            }}
          >
            <Award className="h-3.5 w-3.5" />
            {labels.eyebrow}
          </span>
          <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {labels.heading}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{labels.subheading}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {config.directors.map((director) => (
            <article
              key={director.id}
              className="sl-card-radius group flex flex-col overflow-hidden border border-slate-200 bg-slate-50/70 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-slate-100">
                {director.photoUrl ? (
                  <img
                    src={director.photoUrl}
                    alt={t(director.name)}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/90"
                    style={{
                      background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
                    }}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xs">
                      <User className="h-8 w-8" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                      Director Photo
                    </span>
                  </div>
                )}
                <div
                  className="absolute inset-x-0 bottom-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, ${config.theme.accentColor}, ${config.theme.secondaryAccent})`,
                  }}
                />
              </div>

              {/* Name & Details */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-lg font-extrabold text-slate-900">
                  {t(director.name)}
                </h3>
                <p
                  className="mt-1 text-xs font-bold uppercase tracking-wide"
                  style={{ color: config.theme.accentColor }}
                >
                  {t(director.role)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(director.bio)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
