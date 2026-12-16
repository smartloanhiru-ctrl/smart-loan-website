import React, { useState } from 'react';
import { ShieldAlert, X, Image as ImageIcon } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const SecurityBanner: React.FC = () => {
  const { config, t } = useSite();
  const [dismissed, setDismissed] = useState(false);
  const [showPosterModal, setShowPosterModal] = useState(false);

  if (!config.securityNotice.enabled || dismissed) return null;

  return (
    <>
      <div className="border-b border-amber-200 bg-amber-50/95 text-amber-950">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-3 px-4 py-2.5 sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-start gap-2.5 sm:items-center">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 sm:mt-0" />
            <p className="text-xs leading-relaxed sm:text-sm">
              <span className="font-bold">{t(config.securityNotice.title)}: </span>
              <span>{t(config.securityNotice.message)}</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {config.securityNotice.posterImageUrl && (
              <button
                type="button"
                onClick={() => setShowPosterModal(true)}
                className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Notice Poster</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss security notice"
              className="rounded-lg p-1 text-amber-800 hover:bg-amber-200/60"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {showPosterModal && config.securityNotice.posterImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          onClick={() => setShowPosterModal(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPosterModal(false)}
              className="absolute right-3 top-3 rounded-full bg-slate-900/80 p-1.5 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={config.securityNotice.posterImageUrl}
              alt="Official Notice Poster"
              className="w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};
