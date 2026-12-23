import React, { useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { LOGO_3D_STYLES, SITE_TEMPLATES } from '../../config/templates';
import type {
  AdminAccount,
  AdminRole,
  BodyFontOption,
  HeadingFontOption,
  Language,
  Logo3DStyle,
  RadiusStyle,
  SiteConfig,
} from '../../types/site';
import { ImageUploadField } from './AdminMediaHelpers';

const COLOR_PRESETS = [
  {
    name: 'Deep Blue Fintech (Default)',
    primaryColor: '#051636',
    accentColor: '#1d4ed8',
    secondaryAccent: '#0ea5e9',
    surfaceColor: '#f8fafc',
  },
  {
    name: 'Emerald Trust',
    primaryColor: '#064e3b',
    accentColor: '#10b981',
    secondaryAccent: '#f59e0b',
    surfaceColor: '#f8fafc',
  },
  {
    name: 'Royal Indigo & Coral',
    primaryColor: '#1e1b4b',
    accentColor: '#6366f1',
    secondaryAccent: '#f43f5e',
    surfaceColor: '#f8fafc',
  },
  {
    name: 'Classic Slate & Gold',
    primaryColor: '#111827',
    accentColor: '#d97706',
    secondaryAccent: '#0ea5e9',
    surfaceColor: '#f9fafb',
  },
];

const FONT_OPTIONS: HeadingFontOption[] = ['Outfit', 'Plus Jakarta Sans', 'Poppins', 'Inter'];

export const SiteDetailsTab: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { config, setConfig } = useSite();
  const [editLang, setEditLang] = useState<Language>('en');

  return (
    <div className="space-y-8">
      {/* Language Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h2 className="font-heading text-base font-extrabold text-slate-900">
            Site Details, Topics & Security Notice
          </h2>
          <p className="text-xs text-slate-500">Choose a language below to edit its headlines and copy.</p>
        </div>
        <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          {(['en', 'si', 'ta'] as Language[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setEditLang(l)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold uppercase ${
                editLang === l ? 'bg-blue-700 text-white shadow' : 'text-slate-600'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Cover */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 sm:p-6">
        <h3 className="font-heading text-base font-extrabold text-slate-900">
          First Cover (Hero Section)
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-bold text-slate-700">
            Hero Badge ({editLang.toUpperCase()})
            <input
              type="text"
              value={config.hero.badge[editLang]}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  hero: {
                    ...prev.hero,
                    badge: { ...prev.hero.badge, [editLang]: e.target.value },
                  },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Primary CTA Button ({editLang.toUpperCase()})
            <input
              type="text"
              value={config.hero.primaryCta[editLang]}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  hero: {
                    ...prev.hero,
                    primaryCta: { ...prev.hero.primaryCta, [editLang]: e.target.value },
                  },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="block text-xs font-bold text-slate-700">
          Hero Headline ({editLang.toUpperCase()})
          <textarea
            rows={2}
            value={config.hero.headline[editLang]}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                hero: {
                  ...prev.hero,
                  headline: { ...prev.hero.headline, [editLang]: e.target.value },
                },
              }))
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-xs font-bold text-slate-700">
          Hero Subheadline ({editLang.toUpperCase()})
          <textarea
            rows={2}
            value={config.hero.subheadline[editLang]}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                hero: {
                  ...prev.hero,
                  subheadline: { ...prev.hero.subheadline, [editLang]: e.target.value },
                },
              }))
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>

        <ImageUploadField
          label="Hero Cover Image (Optional — replaces Quick Loan Snapshot card)"
          imageUrl={config.hero.heroImageUrl}
          folder="hero"
          onUpload={(dataUrl) => {
            setConfig((prev) => ({
              ...prev,
              hero: { ...prev.hero, heroImageUrl: dataUrl },
            }));
            onNotify('Hero image uploaded!');
          }}
          onDelete={() => {
            setConfig((prev) => ({
              ...prev,
              hero: { ...prev.hero, heroImageUrl: '' },
            }));
            onNotify('Hero image removed (restored Quick Loan Snapshot)');
          }}
        />
      </div>

      {/* Anti-Scam Notice & About */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-extrabold text-slate-900">
              Anti-Scam Security Banner
            </h3>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={config.securityNotice.enabled}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    securityNotice: { ...prev.securityNotice, enabled: e.target.checked },
                  }))
                }
              />
              <span>Visible</span>
            </label>
          </div>

          <textarea
            rows={3}
            value={config.securityNotice.message[editLang]}
            onChange={(e) => {
              const nextValue = e.target.value;
              setConfig((prev) => ({
                ...prev,
                securityNotice: {
                  ...prev.securityNotice,
                  message: {
                    ...prev.securityNotice.message,
                    [editLang]: nextValue,
                  },
                },
              }));
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
          />

          <ImageUploadField
            label="Official Notice Poster (Optional modal image)"
            imageUrl={config.securityNotice.posterImageUrl}
            folder="notices"
            onUpload={(dataUrl) => {
              setConfig((prev) => ({
                ...prev,
                securityNotice: { ...prev.securityNotice, posterImageUrl: dataUrl },
              }));
              onNotify('Notice poster uploaded!');
            }}
            onDelete={() => {
              setConfig((prev) => ({
                ...prev,
                securityNotice: { ...prev.securityNotice, posterImageUrl: '' },
              }));
              onNotify('Notice poster deleted');
            }}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h3 className="font-heading text-base font-extrabold text-slate-900">
            About, Mission & Vision ({editLang.toUpperCase()})
          </h3>
          <label className="block text-xs font-bold text-slate-700">
            About Intro
            <textarea
              rows={2}
              value={config.about.intro[editLang]}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  about: { ...prev.about, intro: { ...prev.about.intro, [editLang]: e.target.value } },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Mission
            <textarea
              rows={2}
              value={config.about.mission[editLang]}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  about: {
                    ...prev.about,
                    mission: { ...prev.about.mission, [editLang]: e.target.value },
                  },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Vision
            <textarea
              rows={2}
              value={config.about.vision[editLang]}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  about: {
                    ...prev.about,
                    vision: { ...prev.about.vision, [editLang]: e.target.value },
                  },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
          </label>
        </div>
      </div>

      {/* Loan Products */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 sm:p-6">
        <h3 className="font-heading text-base font-extrabold text-slate-900">
          Loan Products & Limits
        </h3>
        <div className="grid gap-5 lg:grid-cols-2">
          {config.loanProducts.map((prod, idx) => (
            <div key={prod.id} className="space-y-3 rounded-xl border border-slate-200 p-4">
              <input
                type="text"
                value={prod.title[editLang]}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.loanProducts];
                    next[idx] = { ...prod, title: { ...prod.title, [editLang]: e.target.value } };
                    return { ...prev, loanProducts: next };
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <textarea
                rows={2}
                value={prod.summary[editLang]}
                onChange={(e) =>
                  setConfig((prev) => {
                    const next = [...prev.loanProducts];
                    next[idx] = {
                      ...prod,
                      summary: { ...prod.summary, [editLang]: e.target.value },
                    };
                    return { ...prev, loanProducts: next };
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <label className="block text-[11px] font-bold text-slate-600">
                  Min Amount (LKR)
                  <input
                    type="number"
                    value={prod.minAmountLkr}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.loanProducts];
                        next[idx] = { ...prod, minAmountLkr: Number(e.target.value) };
                        return { ...prev, loanProducts: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="block text-[11px] font-bold text-slate-600">
                  Max Amount (LKR)
                  <input
                    type="number"
                    value={prod.maxAmountLkr}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const next = [...prev.loanProducts];
                        next[idx] = { ...prod, maxAmountLkr: Number(e.target.value) };
                        return { ...prev, loanProducts: next };
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const BrandAndThemeTab: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { config, setConfig } = useSite();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
        <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slate-900">
          <input
            type="checkbox"
            checked={Boolean(config.theme.christmasSnow)}
            onChange={(e) => {
              const on = e.target.checked;
              setConfig((prev) => ({
                ...prev,
                theme: { ...prev.theme, christmasSnow: on },
              }));
              onNotify(on ? 'Christmas snow turned on' : 'Christmas snow turned off');
            }}
            className="h-4 w-4"
          />
          <span>❄️ Christmas snow theme</span>
        </label>
        <p className="mt-1.5 text-xs text-slate-500">Shows falling snow on the public website.</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Brand Logo & Animation
          </h2>
          <p className="text-xs text-slate-500">
            Upload your PNG logo, toggle floating animation, or customize brand text.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold text-slate-700">
            Brand Name
            <input
              type="text"
              value={config.theme.brandName}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, brandName: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Tagline (Sinhala)
            <input
              type="text"
              value={config.theme.taglineSinhala}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, taglineSinhala: e.target.value },
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <ImageUploadField
          label="Custom Logo PNG"
          imageUrl={config.theme.logoDataUrl}
          folder="logo"
          onUpload={(dataUrl) => {
            setConfig((prev) => ({
              ...prev,
              theme: { ...prev.theme, logoDataUrl: dataUrl },
            }));
            onNotify('Custom PNG logo uploaded & animated!');
          }}
          onDelete={() => {
            setConfig((prev) => ({
              ...prev,
              theme: { ...prev.theme, logoDataUrl: '' },
            }));
            onNotify('Restored default animated SVG logo');
          }}
          emptyHint="Using default animated infinity emblem. Upload a PNG logo anytime."
        />

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={config.theme.animateLogo}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, animateLogo: e.target.checked },
                }))
              }
            />
            <span>Animate Logo (Floating & Hover Pulse)</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={config.theme.showBrandTextWithLogo}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, showBrandTextWithLogo: e.target.checked },
                }))
              }
            />
            <span>Show Brand Text Beside Uploaded Logo</span>
          </label>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <span className="block text-xs font-bold text-slate-700">3D Hero Logo Rotation Style</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {LOGO_3D_STYLES.map((st) => {
              const active = (config.theme.logo3DStyle || 'coin') === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, logo3DStyle: st.id as Logo3DStyle },
                    }));
                    onNotify(`3D logo set to ${st.name}`);
                  }}
                  className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-800'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>{st.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Website Template, Colors &amp; Fonts
          </h2>
          <p className="text-xs text-slate-500">Pick a full design template or fine-tune colors and fonts.</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SITE_TEMPLATES.map((tpl) => {
            const active = (config.theme.templateId || 'royal-executive') === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  setConfig((prev) => ({
                    ...prev,
                    theme: {
                      ...prev.theme,
                      templateId: tpl.id,
                      primaryColor: tpl.primaryColor,
                      accentColor: tpl.accentColor,
                      secondaryAccent: tpl.secondaryAccent,
                      surfaceColor: tpl.surfaceColor,
                    },
                  }));
                  onNotify(`Applied ${tpl.name} template`);
                }}
                className={`flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-bold transition ${
                  active
                    ? 'border-blue-700 bg-blue-50 text-blue-900'
                    : 'border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                <span
                  className="h-5 w-8 shrink-0 rounded border border-slate-200"
                  style={{ background: tpl.previewGradient }}
                />
                <span>{tpl.name}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                setConfig((prev) => ({
                  ...prev,
                  theme: {
                    ...prev.theme,
                    primaryColor: preset.primaryColor,
                    accentColor: preset.accentColor,
                    secondaryAccent: preset.secondaryAccent,
                    surfaceColor: preset.surfaceColor,
                  },
                }));
                onNotify(`Applied ${preset.name} theme`);
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 text-left text-xs font-bold text-slate-700 hover:border-slate-400"
            >
              <span
                className="h-5 w-5 shrink-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${preset.primaryColor}, ${preset.accentColor})`,
                }}
              />
              <span>{preset.name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-bold text-slate-700">
            Primary Color
            <input
              type="color"
              value={config.theme.primaryColor}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, primaryColor: e.target.value },
                }))
              }
              className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-slate-300 p-1"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Accent Blue / Highlight
            <input
              type="color"
              value={config.theme.accentColor}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, accentColor: e.target.value },
                }))
              }
              className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-slate-300 p-1"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-bold text-slate-700">
            Heading Font
            <select
              value={config.theme.headingFont}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, headingFont: e.target.value as HeadingFontOption },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Body Font
            <select
              value={config.theme.bodyFont}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  theme: { ...prev.theme, bodyFont: e.target.value as BodyFontOption },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <span className="block text-xs font-bold text-slate-700">Card Corner Style</span>
          <div className="mt-2 flex gap-2">
            {(['rounded', 'sharp', 'pill'] as RadiusStyle[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() =>
                  setConfig((prev) => ({ ...prev, theme: { ...prev.theme, borderRadius: r } }))
                }
                className={`rounded-lg border px-4 py-2 text-xs font-bold capitalize ${
                  config.theme.borderRadius === r
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-300 text-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const UsersAndBackupTab: React.FC<{ onNotify: (msg: string) => void }> = ({ onNotify }) => {
  const { config, setConfig, resetConfig, currentAdmin } = useSite();
  const [newUser, setNewUser] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<AdminRole>('admin');

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = newUser.trim();
    if (!trimmedUser || !newPass.trim()) return;

    const salt =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;

    const newAccount: AdminAccount = {
      id: `acc-${Date.now()}`,
      username: trimmedUser,
      displayName: newName.trim() || trimmedUser,
      role: newRole,
      passwordHash: newPass,
      salt,
    };

    setConfig((prev) => ({
      ...prev,
      adminAccounts: [...prev.adminAccounts, newAccount],
    }));
    setNewUser('');
    setNewPass('');
    setNewName('');
    onNotify('Added preview admin account');
  };

  const handleExportConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smartloan-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Downloaded smartloan-site-config.json');
  };

  const handleImportConfig = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as SiteConfig;
      if (!parsed.theme || !parsed.hero) throw new Error('Invalid config');
      setConfig(parsed);
      onNotify('Imported site configuration!');
    } catch {
      onNotify('Invalid JSON config file.');
    }
    e.target.value = '';
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Preview Admin Accounts */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Admin & Super Admin Accounts
          </h2>
          <p className="text-xs text-slate-500">
            Manage frontend preview logins. For production, connect Supabase Auth before deploying live.
          </p>
        </div>

        <div className="space-y-2.5">
          {config.adminAccounts.map((acc) => (
            <div
              key={acc.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-slate-900">{acc.displayName}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      acc.role === 'super_admin'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {acc.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">Username: {acc.username}</div>
              </div>
              {currentAdmin?.id !== acc.id && config.adminAccounts.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setConfig((prev) => ({
                      ...prev,
                      adminAccounts: prev.adminAccounts.filter((a) => a.id !== acc.id),
                    }));
                    onNotify('Removed admin account');
                  }}
                  className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleAddAccount} className="space-y-3 border-t border-slate-200 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Add New Account
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Display Name"
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value as AdminRole)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold"
            >
              <option value="admin">Admin (Photos, News, Branches)</option>
              <option value="super_admin">Super Admin (Full Control)</option>
            </select>
            <input
              type="text"
              required
              value={newUser}
              onChange={(e) => setNewUser(e.target.value)}
              placeholder="Username"
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Password"
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Account</span>
          </button>
        </form>
      </div>

      {/* Export / Import / Reset */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-slate-900">
            Backup & GitHub Config Export
          </h2>
          <p className="text-xs text-slate-500">
            Download your site configuration as JSON to save in GitHub, or restore/reset defaults anytime.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportConfig}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON Config</span>
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            <span>Import JSON Config</span>
            <input type="file" accept=".json" className="hidden" onChange={handleImportConfig} />
          </label>

          <button
            type="button"
            onClick={() => {
              resetConfig();
              onNotify('Reset all site settings & branches to defaults');
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset to Defaults</span>
          </button>
        </div>
      </div>
    </div>
  );
};