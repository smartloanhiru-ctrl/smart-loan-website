import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '../config/defaultSiteConfig';
import type { AdminAccount, Language, LocalizedText, SiteConfig } from '../types/site';

const CONFIG_STORAGE_KEY = 'smartloan_site_config_v5';
const LANG_STORAGE_KEY = 'smartloan_lang_v1';
const SESSION_STORAGE_KEY = 'smartloan_admin_session_v1';

interface SiteContextValue {
  config: SiteConfig;
  setConfig: React.Dispatch<React.SetStateAction<SiteConfig>>;
  resetConfig: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: LocalizedText) => string;
  selectedLoanNote: string;
  setSelectedLoanNote: (note: string) => void;
  isAdminRoute: boolean;
  openAdminPortal: () => void;
  closeAdminPortal: () => void;
  currentAdmin: AdminAccount | null;
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function loadStoredConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
      securityNotice: { ...DEFAULT_SITE_CONFIG.securityNotice, ...parsed.securityNotice },
      hero: { ...DEFAULT_SITE_CONFIG.hero, ...parsed.hero },
      about: { ...DEFAULT_SITE_CONFIG.about, ...parsed.about },
      contact: { ...DEFAULT_SITE_CONFIG.contact, ...parsed.contact },
      adminAccounts:
        parsed.adminAccounts && parsed.adminAccounts.length > 0
          ? parsed.adminAccounts
          : DEFAULT_SITE_CONFIG.adminAccounts,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadStoredSession(): AdminAccount | null {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminAccount;
  } catch {
    return null;
  }
}

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(loadStoredConfig);
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'si' || saved === 'ta') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });
  const [selectedLoanNote, setSelectedLoanNote] = useState('');
  const [isAdminRoute, setIsAdminRoute] = useState(() => window.location.hash === '#/admin');
  const [currentAdmin, setCurrentAdmin] = useState<AdminAccount | null>(loadStoredSession);

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // storage quota exceeded if very large images are uploaded; ignore gracefully
    }
  }, [config]);

  useEffect(() => {
    const root = document.documentElement;
    const {
      primaryColor,
      accentColor,
      secondaryAccent,
      surfaceColor,
      headingFont,
      bodyFont,
      borderRadius,
    } = config.theme;

    const effectivePrimary = primaryColor || '#1D4ED8';
    const effectiveAccent = accentColor || '#0284C7';
    const effectiveSecondary = secondaryAccent || '#7E22CE';
    const effectiveSurface = '#FFFFFF';

    root.style.setProperty('--sl-primary', effectivePrimary);
    root.style.setProperty('--sl-accent', effectiveAccent);
    root.style.setProperty('--sl-secondary', effectiveSecondary);
    root.style.setProperty('--sl-surface', effectiveSurface);
    root.style.setProperty('--sl-bg-white', '#FFFFFF');
    root.style.setProperty('--sl-bg-soft', surfaceColor || '#F8FAFC');

    // 1. Royal Blue gradient
    root.style.setProperty(
      '--sl-grad-blue',
      'linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #38BDF8 100%)'
    );
    // 2. Deep Purple gradient
    root.style.setProperty(
      '--sl-grad-purple',
      'linear-gradient(135deg, #1E1B4B 0%, #6D28D9 55%, #C084FC 100%)'
    );
    // 5. Blue-Magenta Fusion gradient
    root.style.setProperty(
      '--sl-grad-fusion',
      'linear-gradient(135deg, #172554 0%, #7E22CE 55%, #F0ABFC 100%)'
    );
    // 3. Subtle Rose Pink accent
    root.style.setProperty('--sl-accent-pink', '#DB2777');
    root.style.setProperty(
      '--sl-grad-pink',
      'linear-gradient(135deg, #9D174D 0%, #DB2777 60%, #F472B6 100%)'
    );

    root.style.setProperty(
      '--sl-font-heading',
      `'${headingFont}', 'Noto Sans Sinhala', 'Noto Sans Tamil', sans-serif`
    );
    root.style.setProperty(
      '--sl-font-body',
      `'${bodyFont}', 'Noto Sans Sinhala', 'Noto Sans Tamil', sans-serif`
    );
    root.style.setProperty(
      '--sl-radius',
      borderRadius === 'sharp' ? '0.375rem' : borderRadius === 'pill' ? '1.75rem' : '1rem'
    );
    document.title = isAdminRoute
      ? `${config.theme.brandName} | Admin Portal`
      : `${config.theme.brandName} | Fast Vehicle & Business Loans in Sri Lanka`;
  }, [config.theme, isAdminRoute]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const openAdminPortal = () => {
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdminPortal = () => {
    window.history.replaceState(null, '', window.location.pathname);
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loginAdmin = (username: string, password: string): boolean => {
    const match = config.adminAccounts.find(
      (acc) => acc.username.trim().toLowerCase() === username.trim().toLowerCase() && acc.password === password
    );
    if (!match) return false;
    setCurrentAdmin(match);
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(match));
    } catch {
      // ignore
    }
    return true;
  };

  const logoutAdmin = () => {
    setCurrentAdmin(null);
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const t = (text: LocalizedText): string => {
    return text[language] || text.en || text.si || '';
  };

  return (
    <SiteContext.Provider
      value={{
        config,
        setConfig,
        resetConfig,
        language,
        setLanguage,
        t,
        selectedLoanNote,
        setSelectedLoanNote,
        isAdminRoute,
        openAdminPortal,
        closeAdminPortal,
        currentAdmin,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}