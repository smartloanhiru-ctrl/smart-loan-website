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
      {/* Simple subtle animated background orbs */}
      <div className="sl-managers-orb sl-managers-orb-1" aria-hidden="true" />
      <div className="sl-managers-orb sl-managers-orb-2" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {/* Compact square photo grid (6 across on desktop) */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {config.managers.map((manager) => (
            <article
              key={manager.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white/90 shadow-sm backdrop-blur-xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                {manager.photoUrl ? (
                  <img
                    src={manager.photoUrl}
                    alt={t(manager.name)}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center text-white/90"
                    style={{
                      background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
                    }}
                  >
                    <User className="h-8 w-8 opacity-80" />
                  </div>
                )}
                <div
                  className="absolute inset-x-0 bottom-0 h-0.5"
                  style={{
                    background: `linear-gradient(90deg, ${config.theme.accentColor}, ${config.theme.secondaryAccent})`,
                  }}
                />
              </div>

              <div className="p-3 text-center">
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
