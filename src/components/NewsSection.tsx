import React, { useState } from 'react';
import { Calendar, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';
import type { NewsItem } from '../types/site';

export const NewsSection: React.FC = () => {
  const { config, language, t } = useSite();
  const labels = UI_LABELS[language].news;

  const [showAll, setShowAll] = useState(false);
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  const visibleNews = showAll ? config.news : config.news.slice(0, 2);

  return (
    <section id="news" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${config.theme.accentColor}1a`,
                color: config.theme.primaryColor,
              }}
            >
              {labels.eyebrow}
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {labels.heading}
            </h2>
          </div>

          {config.news.length > 2 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              {showAll ? labels.showLess : `${labels.viewAll} (${config.news.length})`}
            </button>
          )}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {visibleNews.map((item) => (
            <article
              key={item.id}
              className="sl-card-radius flex flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {item.coverImage ? (
                <img
                  src={item.coverImage}
                  alt={t(item.title)}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-36 items-end justify-between p-6 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
                  }}
                >
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                    {t(item.category)}
                  </span>
                  <ImageIcon className="h-6 w-6 opacity-40" />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.date}</span>
                    {item.coverImage && (
                      <>
                        <span>•</span>
                        <span>{t(item.category)}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-heading mt-2.5 text-xl font-bold text-slate-900">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(item.excerpt)}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(item)}
                    className="inline-flex items-center gap-1 text-sm font-bold transition hover:opacity-80"
                    style={{ color: config.theme.primaryColor }}
                  >
                    <span>{labels.readMore}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  {item.gallery.length > 0 && (
                    <span className="text-xs font-semibold text-slate-400">
                      +{item.gallery.length} photos
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="sl-card-radius relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label={labels.close}
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span>{t(activeArticle.category)}</span>
              <span>•</span>
              <span>{activeArticle.date}</span>
            </div>
            <h3 className="font-heading mt-2 text-2xl font-extrabold text-slate-900">
              {t(activeArticle.title)}
            </h3>

            {activeArticle.coverImage && (
              <img
                src={activeArticle.coverImage}
                alt={t(activeArticle.title)}
                className="mt-5 max-h-72 w-full rounded-xl object-cover"
              />
            )}

            <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
              {t(activeArticle.fullText)}
            </p>

            {activeArticle.gallery.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {activeArticle.gallery.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${t(activeArticle.title)} ${i + 1}`}
                    className="h-28 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
