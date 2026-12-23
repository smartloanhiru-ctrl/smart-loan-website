import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '../config/defaultSiteConfig';
import {
  fetchSiteConfigFromSupabase,
  saveSiteConfigToSupabase,
} from '../lib/supabase';
import type { AdminAccount, AdminRole, Language, LocalizedText, SiteConfig } from '../types/site';
import {
  generateSalt,
  hashPasswordWithSalt,
  isSupabaseAuthConfigured,
  signInWithSupabase,
  verifyPasswordHash,
} from '../utils/authCrypto';

const CONFIG_STORAGE_KEY = 'smartloan_site_config_v10';
const LANG_STORAGE_KEY = 'smartloan_lang_v1';
const SESSION_STORAGE_KEY = 'smartloan_admin_session_v2';

export interface ActiveAdminSession {
  id: string;
  username: string;
  displayName: string;
  role: AdminRole;
}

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
  currentAdmin: ActiveAdminSession | null;
  needsInitialSetup: boolean;
  supabaseEnabled: boolean;
  setupInitialSuperAdmin: (username: string, password: string, displayName: string) => Promise<void>;
  createAdminAccount: (
    username: string,
    password: string,
    displayName: string,
    role: AdminRole
  ) => Promise<void>;
  loginAdmin: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function normalizeSiteConfig(
  parsed: Partial<SiteConfig>,
  fallbackAccounts: AdminAccount[] = []
): SiteConfig {
  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
    securityNotice: { ...DEFAULT_SITE_CONFIG.securityNotice, ...parsed.securityNotice },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...parsed.hero },
    about: { ...DEFAULT_SITE_CONFIG.about, ...parsed.about },
    contact: { ...DEFAULT_SITE_CONFIG.contact, ...parsed.contact },
    directors:
      parsed.directors && parsed.directors.length > 0
        ? parsed.directors
        : DEFAULT_SITE_CONFIG.directors,
    managers: (() => {
      if (!parsed.managers || parsed.managers.length === 0) {
        return DEFAULT_SITE_CONFIG.managers;
      }
      const hasManager7 = parsed.managers.some((m) => m.id === 'manager-7');
      const isOldDefaultSix =
        parsed.managers.length === 6 &&
        parsed.managers[5]?.id === 'manager-6' &&
        parsed.managers[5]?.name?.en === 'Manager 06';
      if (!hasManager7 && isOldDefaultSix) {
        return [...parsed.managers, DEFAULT_SITE_CONFIG.managers[6]];
      }
      return parsed.managers;
    })(),
    videoAds: Array.isArray(parsed.videoAds) ? parsed.videoAds : DEFAULT_SITE_CONFIG.videoAds,
    photoGallery: Array.isArray(parsed.photoGallery)
      ? parsed.photoGallery
      : DEFAULT_SITE_CONFIG.photoGallery,
    advertisingBanners: Array.isArray(parsed.advertisingBanners)
      ? parsed.advertisingBanners
      : DEFAULT_SITE_CONFIG.advertisingBanners,
    adminAccounts: Array.isArray(parsed.adminAccounts)
      ? parsed.adminAccounts
      : fallbackAccounts,
  };
}

function loadStoredConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return normalizeSiteConfig(parsed);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadStoredSession(): ActiveAdminSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveAdminSession;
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
  const [currentAdmin, setCurrentAdmin] = useState<ActiveAdminSession | null>(loadStoredSession);
  const supabaseEnabled = isSupabaseAuthConfigured();
  const needsInitialSetup = !supabaseEnabled && config.adminAccounts.length === 0;

  const hasHydratedFromRemote = useRef(false);
  const skipNextRemoteSave = useRef(true);

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;

    fetchSiteConfigFromSupabase().then((remoteConfig) => {
      if (!active) return;
      hasHydratedFromRemote.current = true;

      if (remoteConfig) {
        skipNextRemoteSave.current = true;
        setConfig((prev) =>
          normalizeSiteConfig(
            {
              ...remoteConfig,
              adminAccounts:
                remoteConfig.adminAccounts && remoteConfig.adminAccounts.length > 0
                  ? remoteConfig.adminAccounts
                  : prev.adminAccounts,
            },
            prev.adminAccounts
          )
        );
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // storage quota exceeded if very large files are stored; ignore gracefully
    }

    if (skipNextRemoteSave.current) {
      skipNextRemoteSave.current = false;
      if (!hasHydratedFromRemote.current) return;
    }

    const { adminAccounts: _omitAccounts, ...publicConfig } = config;
    void saveSiteConfigToSupabase(publicConfig as SiteConfig);
  }, [config]);

  useEffect(() => {
    const root = document.documentElement;
    const {
      templateId,
      primaryColor,
      accentColor,
      secondaryAccent,
      surfaceColor,
      headingFont,
      bodyFont,
      borderRadius,
    } = config.theme;

    const effectiveTemplate = templateId || 'royal-executive';
    const effectivePrimary = primaryColor || '#051636';
    const effectiveAccent = accentColor || '#1d4ed8';
    const effectiveSecondary = secondaryAccent || '#0ea5e9';
    const isMidnight = effectiveTemplate === 'midnight-luxury';

    root.setAttribute('data-template', effectiveTemplate);
    root.style.setProperty('--sl-primary', effectivePrimary);
    root.style.setProperty('--sl-accent', effectiveAccent);
    root.style.setProperty('--sl-secondary', effectiveSecondary);
    root.style.setProperty('--sl-surface', isMidnight ? '#0b1120' : surfaceColor || '#f8fafc');
    root.style.setProperty('--sl-bg-white', isMidnight ? '#0f172a' : '#FFFFFF');
    root.style.setProperty('--sl-bg-soft', isMidnight ? '#0b1120' : surfaceColor || '#F8FAFC');

    root.style.setProperty(
      '--sl-grad-blue',
      'linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #38BDF8 100%)'
    );
    root.style.setProperty(
      '--sl-grad-purple',
      'linear-gradient(135deg, #1E1B4B 0%, #6D28D9 55%, #C084FC 100%)'
    );
    root.style.setProperty(
      '--sl-grad-fusion',
      'linear-gradient(135deg, #172554 0%, #7E22CE 55%, #F0ABFC 100%)'
    );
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
    document.documentElement.lang = language;
    document.title = isAdminRoute
      ? `${config.theme.brandName} | Admin Portal`
      : `${config.theme.brandName} | Fast Vehicle & Business Loans in Sri Lanka`;
  }, [config.theme, isAdminRoute, language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const resetConfig = () => {
    setConfig((prev) => ({
      ...DEFAULT_SITE_CONFIG,
      adminAccounts: prev.adminAccounts,
    }));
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

  const saveSession = (session: ActiveAdminSession) => {
    setCurrentAdmin(session);
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore
    }
  };

  const createAdminAccount = async (
    username: string,
    password: string,
    displayName: string,
    role: AdminRole
  ) => {
    const salt = generateSalt();
    const passwordHash = await hashPasswordWithSalt(password, salt);
    const account: AdminAccount = {
      id: `acc-${Date.now()}`,
      username: username.trim(),
      passwordHash,
      salt,
      displayName: displayName.trim() || username.trim(),
      role,
    };
    setConfig((prev) => ({
      ...prev,
      adminAccounts: [...prev.adminAccounts, account],
    }));
  };

  const setupInitialSuperAdmin = async (
    username: string,
    password: string,
    displayName: string
  ) => {
    const salt = generateSalt();
    const passwordHash = await hashPasswordWithSalt(password, salt);
    const account: AdminAccount = {
      id: `owner-${Date.now()}`,
      username: username.trim(),
      passwordHash,
      salt,
      displayName: displayName.trim() || username.trim(),
      role: 'super_admin',
    };
    setConfig((prev) => ({
      ...prev,
      adminAccounts: [account],
    }));
    saveSession({
      id: account.id,
      username: account.username,
      displayName: account.displayName,
      role: account.role,
    });
  };

  const loginAdmin = async (
    username: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    if (supabaseEnabled) {
      const res = await signInWithSupabase(username.trim(), password);
      if (!res.ok) return { ok: false, error: res.error };
      saveSession({
        id: `sb-${Date.now()}`,
        username: username.trim(),
        displayName: res.displayName || username.trim(),
        role: res.role || 'admin',
      });
      return { ok: true };
    }

    const match = config.adminAccounts.find(
      (acc) => acc.username.trim().toLowerCase() === username.trim().toLowerCase()
    );
    if (!match) {
      return { ok: false, error: 'Invalid username or password.' };
    }
    const valid = await verifyPasswordHash(password, match.salt, match.passwordHash);
    if (!valid) {
      return { ok: false, error: 'Invalid username or password.' };
    }
    saveSession({
      id: match.id,
      username: match.username,
      displayName: match.displayName,
      role: match.role,
    });
    return { ok: true };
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
        needsInitialSetup,
        supabaseEnabled,
        setupInitialSuperAdmin,
        createAdminAccount,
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