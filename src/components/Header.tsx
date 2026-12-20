import React, { useState } from 'react';
import { Menu, X, Phone, Settings } from 'lucide-react';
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

  const navLinks = [
    { href: '#home', label: labels.home },
    { href: '#services', label: labels.services },
    { href: '#about', label: labels.about },
    { href: '#news', label: labels.news },
    { href: '#branches', label: labels.branches },
    { href: '#contact', label: labels.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-8">
        <a href="#home" className="min-w-0 shrink focus:outline-none">
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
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
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold transition sm:px-2.5 sm:py-1 sm:text-xs ${
                    active ? 'text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  style={active ? { backgroundColor: config.theme.primaryColor } : undefined}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
            className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95 sm:inline-flex"
            style={{ backgroundColor: config.theme.primaryColor }}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{config.contact.primaryPhone}</span>
          </a>

          <a
            href="#/admin"
            className="hidden items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 sm:inline-flex"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>Customize & Upload</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              <span>Customize & Upload</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
