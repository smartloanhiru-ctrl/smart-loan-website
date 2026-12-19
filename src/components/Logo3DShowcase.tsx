import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';

function getHeroLogoUrl(): string {
  if (typeof window === 'undefined') return '/logo.png';
  const match = window.location.pathname.match(/^(\/[^/]+)\//);
  const base = match && match[1] !== '/src' ? `${match[1]}/` : '/';
  return `${base}logo.png`;
}

// Depth slices for genuine 3D extrusion so the rotating logo never looks paper-thin edge-on
const DEPTH_SLICES = [-7, -5, -3, -1, 1, 3, 5, 7];

export const Logo3DShowcase: React.FC<{ darkStage?: boolean }> = ({ darkStage = true }) => {
  const { config } = useSite();
  const [logoFailed, setLogoFailed] = useState(false);

  const logoSrc = config.theme.logoDataUrl || getHeroLogoUrl();
  const styleMode = config.theme.logo3DStyle || 'coin';

  if (logoFailed) return null;

  const animClass =
    styleMode === 'orbit'
      ? 'sl-3d-anim-orbit'
      : styleMode === 'coin'
      ? 'sl-3d-anim-coin'
      : 'sl-3d-anim-medallion';

  return (
    <div
      className={`sl-3d-stage ${darkStage ? 'sl-3d-stage-dark' : 'sl-3d-stage-light'}`}
      aria-label={`${config.theme.brandName} 3D Logo`}
    >
      {/* Glowing rotating orbital ring */}
      <div className="sl-3d-halo-ring" aria-hidden="true" />
      <div className="sl-3d-halo-ring-inner" aria-hidden="true" />

      {/* 3D Perspective Container */}
      <div className="sl-3d-perspective">
        <div className={`sl-3d-stack ${animClass}`}>
          {DEPTH_SLICES.map((z, idx) => {
            const isFront = idx === DEPTH_SLICES.length - 1;
            const isBack = idx === 0;
            return (
              <div
                key={z}
                className={`sl-3d-slice ${
                  isFront ? 'sl-3d-slice-front' : isBack ? 'sl-3d-slice-back' : 'sl-3d-slice-mid'
                }`}
                style={{ transform: `translateZ(${z}px)` }}
              >
                <img
                  src={logoSrc}
                  alt={isFront ? config.theme.brandName : ''}
                  aria-hidden={!isFront}
                  onError={isFront ? () => setLogoFailed(true) : undefined}
                  className="h-32 w-32 sm:h-40 sm:w-40 object-contain select-none pointer-events-none"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom ambient pedestal glow */}
      <div className="sl-3d-pedestal-shadow" aria-hidden="true" />
    </div>
  );
};
