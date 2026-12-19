import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Shield, ShieldCheck, User } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { BrandLogo } from '../BrandLogo';

export const AdminLogin: React.FC = () => {
  const {
    loginAdmin,
    closeAdminPortal,
    createAdminAccount,
    config,
    needsInitialSetup,
    setupInitialSuperAdmin,
  } = useSite();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const ensurePreviewAccount = async (
    user: string,
    pass: string,
    role: 'admin' | 'super_admin',
    name: string
  ) => {
    const exists = config.adminAccounts.some(
      (acc) => acc.username.trim().toLowerCase() === user.toLowerCase()
    );
    if (!exists) {
      await createAdminAccount(user, pass, name, role);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (needsInitialSetup) {
        if (!username.trim() || !password.trim()) {
          setError('Username and password are required.');
          return;
        }
        await setupInitialSuperAdmin(
          username.trim(),
          password,
          displayName.trim() || username.trim()
        );
        return;
      }

      const result = await loginAdmin(username, password);
      if (!result.ok) {
        setError(result.error || 'Invalid username or password.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillAndEnsure = async (
    user: string,
    pass: string,
    role: 'admin' | 'super_admin',
    name: string
  ) => {
    setError('');
    setLoading(true);
    try {
      await ensurePreviewAccount(user, pass, role, name);
      setUsername(user);
      setPassword(pass);
    } catch {
      setError('Could not prepare preview account.');
    } finally {
      setLoading(false);
    }
  };

  // ---------- Initial Setup (first time) ----------
  if (needsInitialSetup) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-4 py-10"
        style={{
          background:
            'linear-gradient(135deg, #030b1c 0%, #051636 45%, #0e3a8a 82%, #1d4ed8 100%)',
        }}
      >
        <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <BrandLogo />
            <button
              type="button"
              onClick={closeAdminPortal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Public Site</span>
            </button>
          </div>

          <div className="mt-5">
            <h1 className="font-heading text-2xl font-extrabold text-slate-900">
              Create Super Admin
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              First-time setup. Create your Super Admin account to manage the site.
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Owner Name"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Username *</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="superadmin"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Password *</label>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a strong password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-800 disabled:opacity-60"
            >
              {loading ? 'Creating...' : 'Create Super Admin & Enter'}
            </button>
          </form>

          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            After this, you can also use the preview accounts (admin / superadmin) from the login screen.
          </p>
        </div>
      </div>
    );
  }

  // ---------- Normal Login ----------
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 py-10"
      style={{
        background:
          'linear-gradient(135deg, #030b1c 0%, #051636 45%, #0e3a8a 82%, #1d4ed8 100%)',
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <BrandLogo />
          <button
            type="button"
            onClick={closeAdminPortal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Public Site</span>
          </button>
        </div>

        <div className="mt-5">
          <h1 className="font-heading text-2xl font-extrabold text-slate-900">
            SMART LOAN Admin Portal
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Sign in as <strong>Admin</strong> or <strong>Super Admin</strong> to manage site content,
            branches, photos, and branding.
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700">Username</label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin or superadmin"
                className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Password</label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-10 text-sm focus:border-blue-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-2.5 top-2 rounded p-1 text-slate-400 hover:text-slate-700"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-800 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Frontend Preview Accounts (Click to Fill)
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => fillAndEnsure('admin', 'admin123', 'admin', 'Admin')}
              className="flex flex-col items-start rounded-lg border border-emerald-200 bg-white p-2.5 text-left transition hover:border-emerald-400 disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                <Shield className="h-3.5 w-3.5" />
                Admin
              </span>
              <span className="mt-0.5 text-[11px] text-slate-500">admin / admin123</span>
              <span className="mt-1 text-[10px] text-slate-400">Photos, News, Branch Info</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                fillAndEnsure('superadmin', 'super123', 'super_admin', 'Super Admin')
              }
              className="flex flex-col items-start rounded-lg border border-blue-200 bg-white p-2.5 text-left transition hover:border-blue-500 disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-blue-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Super Admin
              </span>
              <span className="mt-0.5 text-[11px] text-slate-500">superadmin / super123</span>
              <span className="mt-1 text-[10px] text-slate-400">Full Site, Theme, Branches</span>
            </button>
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
            Click a card once to create the account in this browser, then press Sign In.
          </p>
        </div>
      </div>
    </div>
  );
};