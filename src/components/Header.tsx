import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, Settings } from 'lucide-react';
import { SITE_TEMPLATES } from '../config/templates';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';
import type { Language } from '../types/site';
import { BrandLogo } from './BrandLogo';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිං' },
  { code: 'ta', label: 'தமி' },
];

export const Header: React.FC = () => {
  const { config, language, setLanguage } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = UI_LABELS[language].nav;

  // At the top the bar is clear, so the hero colour shows through; after scrolling it turns to dark glass
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const template = SITE_TEMPLATES.find((x) => x.id === (config.theme.templateId || 'royal-executive')) || SITE_TEMPLATES[0];
  // light hero templates keep a dark bar so the white text stays readable
  const barColor = scrolled || mobileOpen ? 'rgba(3,11,28,0.78)' : template.isDarkHero ? 'transparent' : '#030b1c';

  const glass =
    'border border-white/25 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_16px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/25';

  const navLinks = [
    { href: '#home', label: labels.home },
    { href: '#services', label: labels.services },
    { href: '#about', label: labels.about },
    { href: '#branches', label: labels.branches },
    { href: '#contact', label: labels.contact },
    { href: '#news', label: labels.news },
  ];

  return (
    <header
      className={`sticky top-0 z-40 -mb-[72px] transition-colors duration-300 ${scrolled ? 'backdrop-blur-xl' : ''}`}
      style={{ backgroundColor: barColor }}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <a href="#home" className="min-w-0 shrink focus:outline-none">
          <BrandLogo inverted bare />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium ${glass}`}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div className="flex items-center rounded-full border border-white/25 bg-white/10 p-0.5 backdrop-blur-md" role="group" aria-label="Language switcher">
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold transition sm:px-2.5 sm:py-1 sm:text-xs ${
                    active ? 'bg-white text-blue-950 shadow-sm' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
            aria-label={config.contact.primaryPhone}
            className={`hidden items-center gap-1.5 rounded-full p-2.5 text-xs font-bold sm:inline-flex ${glass}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden whitespace-nowrap xl:inline">{config.contact.primaryPhone}</span>
          </a>

          <a href="#/admin" aria-label="Customize & Upload" title="Customize & Upload" className={`hidden rounded-full p-2.5 sm:inline-flex ${glass}`}>
            <Settings className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center rounded-full p-2 lg:hidden ${glass}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="px-4 pb-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`rounded-full px-4 py-2.5 text-center text-sm font-medium ${glass}`}>
                {item.label}
              </a>
            ))}
            <a href="#/admin" onClick={() => setMobileOpen(false)} className={`flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium ${glass}`}>
              <Settings className="h-4 w-4" />
              <span>Customize & Upload</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
