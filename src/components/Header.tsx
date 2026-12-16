import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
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
  const { primaryColor, accentColor } = config.theme;

  const navLinks = [
    { href: '#home', label: labels.home },
    { href: '#services', label: labels.services },
    { href: '#about', label: labels.about },
    { href: '#news', label: labels.news },
    { href: '#branches', label: labels.branches },
    { href: '#contact', label: labels.contact },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl"
      style={{ backgroundColor: `${primaryColor}ee` }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-8">
        <a href="#home" className="min-w-0 shrink focus:outline-none">
          <BrandLogo inverted />
        </a>

        {/* Desktop pill nav */}
        <nav
          className="hidden items-center gap-0.5 rounded-full border border-white/15 bg-white/10 p-1.5 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div
            className="flex items-center rounded-full border border-white/15 bg-white/10 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  aria-pressed={active}
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold transition sm:px-2.5 sm:py-1 sm:text-xs ${
                    active ? 'shadow-sm' : 'text-white/70 hover:text-white'
                  }`}
                  style={active ? { backgroundColor: '#ffffff', color: primaryColor } : undefined}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
            className="hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110 sm:inline-flex"
            style={{ backgroundColor: accentColor }}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{config.contact.primaryPhone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Phone className="h-4 w-4" />
              <span>{config.contact.primaryPhone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
