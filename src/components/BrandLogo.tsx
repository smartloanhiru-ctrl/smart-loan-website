import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';

export const BrandLogo: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => {
  const { config } = useSite();
  const {
    brandName,
    taglineSinhala,
    accentColor,
    secondaryAccent,
    logoDataUrl,
    animateLogo,
    showBrandTextWithLogo,
  } = config.theme;

  const [imgFailed, setImgFailed] = useState(false);

  // Use uploaded logoDataUrl if present, otherwise load /logo.png from the public/ folder
  const publicLogoSrc = `${import.meta.env.BASE_URL || '/'}logo.png`;
  const activeLogoSrc = logoDataUrl || publicLogoSrc;

  // Enable animation by default unless explicitly turned off, and always animate when using the custom PNG logo
  const shouldAnimate = animateLogo !== false || !logoDataUrl;
  const animClass = shouldAnimate ? 'sl-logo-animate' : '';

  if (activeLogoSrc && !imgFailed) {
    return (
      <div className="flex items-center gap-2.5 min-w-0">
        <img
          src={activeLogoSrc}
          alt={brandName}
          onError={() => setImgFailed(true)}
          className={`h-10 w-auto max-w-[170px] object-contain rounded-md sm:h-11 ${animClass} ${
            inverted ? 'bg-white/95 px-2 py-1' : ''
          }`}
        />
        {showBrandTextWithLogo && (
          <div className="leading-tight">
            <div
              className={`font-heading font-extrabold tracking-tight text-lg ${
                inverted ? 'text-white' : 'text-slate-900'
              }`}
            >
              {brandName}
            </div>
            {taglineSinhala && (
              <div
                className={`text-[10px] font-medium ${
                  inverted ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {taglineSinhala}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
      <svg
        width="44"
        height="28"
        viewBox="0 0 88 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-6 w-9 shrink-0 sm:h-7 sm:w-11 ${animClass}`}
      >
        <defs>
          <linearGradient
            id="sl-infinity-grad"
            x1="4"
            y1="26"
            x2="84"
            y2="26"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor={secondaryAccent} />
          </linearGradient>
        </defs>
        <path
          d="M24 10C14.0589 10 6 17.1634 6 26C6 34.8366 14.0589 42 24 42C34.5 42 40.5 32 44 26C47.5 20 53.5 10 64 10C73.9411 10 82 17.1634 82 26C82 34.8366 73.9411 42 64 42C53.5 42 47.5 32 44 26C40.5 20 34.5 10 24 10Z"
          stroke="url(#sl-infinity-grad)"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="leading-none">
        <div
          className={`font-heading font-extrabold tracking-tight text-lg sm:text-xl ${
            inverted ? 'text-white' : 'text-slate-900'
          }`}
        >
          {brandName}
        </div>
        {taglineSinhala && (
          <div
            className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
            style={{
              background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})`,
            }}
          >
            {taglineSinhala}
          </div>
        )}
      </div>
    </div>
  );
};