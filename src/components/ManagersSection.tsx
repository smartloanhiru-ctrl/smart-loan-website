import React from 'react';
import { User, Users } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

export const ManagersSection: React.FC = () => {
  const { config, language, t } = useSite();
  const labels = UI_LABELS[language].managers;

  if (!config.managers || config.managers.length === 0) return null;

  return (
    <section
      id="managers"
      className="sl-managers-bg relative overflow-hidden border-t border-slate-200/80 py-14 sm:py-16"
    >
      {/* Simple subtle animated background orbs & floating hexagons */}
      <div className="sl-managers-orb sl-managers-orb-1" aria-hidden="true" />
      <div className="sl-managers-orb sl-managers-orb-2" aria-hidden="true" />
      <div className="sl-bg-hex sl-bg-hex-1" aria-hidden="true" />
      <div className="sl-bg-hex sl-bg-hex-2" aria-hidden="true" />
      <div className="sl-bg-hex sl-bg-hex-3" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: `${config.theme.accentColor}1a`,
              color: config.theme.primaryColor,
            }}
          >
            <Users className="h-3.5 w-3.5" />
            {labels.eyebrow}
          </span>
          <h2 className="font-heading mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {labels.heading}
          </h2>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm">{labels.subheading}</p>
        </div>

        {/* All 7 close-up hexagon portrait cards in a single row on desktop */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-5 lg:flex-nowrap lg:gap-3 xl:gap-5">
          {config.managers.map((manager) => (
            <article
              key={manager.id}
              className="group flex w-[calc(50%-0.5rem)] max-w-[156px] flex-col items-center text-center transition duration-300 hover:-translate-y-1.5 sm:w-[150px] lg:w-auto lg:min-w-0 lg:flex-1"
            >
              {/* Gradient Hexagon Border Frame */}
              <div
                className="sl-hex-frame p-[3px] shadow-md transition duration-300 group-hover:shadow-xl"
                style={{
                  background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor}, ${config.theme.secondaryAccent})`,
                }}
              >
                <div className="sl-hex-inner bg-slate-100">
                  {manager.photoUrl ? (
                    <img
                      src={manager.photoUrl}
                      alt={t(manager.name)}
                      className="sl-hex-photo-closeup h-full w-full object-cover transition duration-500"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center text-white/90"
                      style={{
                        background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
                      }}
                    >
                      <User className="h-9 w-9 opacity-80" />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 w-full px-1">
                <h3 className="font-heading truncate text-sm font-bold text-slate-900">
                  {t(manager.name)}
                </h3>
                <p
                  className="mt-0.5 truncate text-[11px] font-semibold"
                  style={{ color: config.theme.accentColor }}
                >
                  {t(manager.designation)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
