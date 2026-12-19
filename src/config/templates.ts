import type { Logo3DStyle, SiteTemplateId } from '../types/site';

export interface SiteTemplatePreset {
  id: SiteTemplateId;
  name: string;
  tagline: string;
  previewGradient: string;
  primaryColor: string;
  accentColor: string;
  secondaryAccent: string;
  surfaceColor: string;
  isDarkHero: boolean;
}

export const SITE_TEMPLATES: SiteTemplatePreset[] = [
  {
    id: 'royal-executive',
    name: 'Royal Blue Executive',
    tagline: 'Deep navy & royal blue cover with crisp white sections',
    previewGradient: 'linear-gradient(135deg, #030b1c 0%, #0e3a8a 55%, #0ea5e9 100%)',
    primaryColor: '#051636',
    accentColor: '#1d4ed8',
    secondaryAccent: '#0ea5e9',
    surfaceColor: '#f8fafc',
    isDarkHero: true,
  },
  {
    id: 'pearl-editorial',
    name: 'Pearl Fintech Clean',
    tagline: 'Bright editorial white hero with blue & magenta 3D accents',
    previewGradient: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 55%, #f5d0fe 100%)',
    primaryColor: '#1d4ed8',
    accentColor: '#0284c7',
    secondaryAccent: '#7e22ce',
    surfaceColor: '#ffffff',
    isDarkHero: false,
  },
  {
    id: 'emerald-trust',
    name: 'Emerald & Gold Trust',
    tagline: 'Deep emerald Sri Lankan banking tone with warm gold highlights',
    previewGradient: 'linear-gradient(135deg, #022c22 0%, #065f46 55%, #10b981 100%)',
    primaryColor: '#064e3b',
    accentColor: '#059669',
    secondaryAccent: '#f59e0b',
    surfaceColor: '#f8fafc',
    isDarkHero: true,
  },
  {
    id: 'midnight-luxury',
    name: 'Midnight Glass Pro',
    tagline: 'Modern dark slate & glowing cyan-indigo glass aesthetic',
    previewGradient: 'linear-gradient(135deg, #090d16 0%, #1e1b4b 55%, #38bdf8 100%)',
    primaryColor: '#0f172a',
    accentColor: '#38bdf8',
    secondaryAccent: '#818cf8',
    surfaceColor: '#0b1120',
    isDarkHero: true,
  },
];

export const LOGO_3D_STYLES: { id: Logo3DStyle; name: string; desc: string }[] = [
  {
    id: 'medallion',
    name: '3D Thick Medallion',
    desc: 'Multi-layer extruded 3D turn with glowing orbital ring',
  },
  {
    id: 'orbit',
    name: '3D Glass Orbit',
    desc: 'Smooth 3D perspective float with rotating halo ring',
  },
  {
    id: 'coin',
    name: '3D Full Coin Spin',
    desc: 'Continuous 360° extruded 3D medallion rotation',
  },
];
