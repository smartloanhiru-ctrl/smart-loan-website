import React, { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, FileText, ImagePlus, LayoutDashboard, Lock, LogOut, MapPin, Palette, Shield, ShieldCheck, Users, AlertTriangle, Cloud } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { BrandLogo } from '../BrandLogo';
import { BranchesAndContactTab, DirectorsTab, ManagersTab, OffersAndNewsTab } from './AdminContentTabs';
import { BrandAndThemeTab, SiteDetailsTab, UsersAndBackupTab } from './AdminSuperTabs';
import { isSupabaseConfigured } from '../../lib/supabase';

type DashboardTab = 'overview' | 'media' | 'branches' | 'directors' | 'managers' | 'site' | 'brand' | 'users';

export const AdminDashboard: React.FC = () => {
  const { config, currentAdmin, logoutAdmin, closeAdminPortal } = useSite();
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [toast, setToast] = useState('');

  if (!currentAdmin) return null;
  const isSuperAdmin = currentAdmin.role === 'super_admin';

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const navItems: {
    id: DashboardTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    superOnly: boolean;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, superOnly: false },
    { id: 'media', label: 'Offers & News Photos', icon: ImagePlus, superOnly: false },
    { id: 'branches', label: 'Branches & Contact', icon: MapPin, superOnly: false },
    { id: 'directors', label: 'Board of Directors', icon: Award, superOnly: false },
    { id: 'managers', label: 'Our Managers', icon: Users, superOnly: false },
    { id: 'site', label: 'Site Details & Loans', icon: FileText, superOnly: true },
    { id: 'brand', label: 'Colors, Fonts & Logo', icon: Palette, superOnly: true },
    { id: 'users', label: 'Admin Users & Backup', icon: Users, superOnly: true },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                isSuperAdmin
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {isSuperAdmin ? <ShieldCheck className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
              <span>{isSuperAdmin ? 'Super Admin' : 'Admin'}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-xs font-semibold text-slate-500 sm:inline">
              Signed in as <strong className="text-slate-900">{currentAdmin.displayName}</strong>
            </span>
            <button
              type="button"
              onClick={closeAdminPortal}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Public Site</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center text-xs font-bold text-emerald-800">
          {toast}
        </div>
      )}

      {/* Body */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              const locked = item.superOnly && !isSuperAdmin;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm'
                      : locked
                      ? 'text-slate-400 hover:bg-slate-50'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {locked && <Lock className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Branches', value: config.branches.length, tab: 'branches' as DashboardTab },
                  { label: 'Active Offers', value: config.offers.filter((o) => o.active).length, tab: 'media' as DashboardTab },
                  { label: 'News Posts', value: config.news.length, tab: 'media' as DashboardTab },
                  { label: 'Loan Products', value: config.loanProducts.length, tab: 'site' as DashboardTab },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-blue-300"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </div>
                    <div className="font-heading mt-1.5 text-3xl font-extrabold text-slate-900">
                      {stat.value}
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-heading text-lg font-extrabold text-slate-900">
                  Your Role Permissions ({isSuperAdmin ? 'Super Admin' : 'Admin'})
                </h2>
                <ul className="mt-4 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Upload & delete Offer banners & News photos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Edit Branch addresses, phones & hours</span>
                  </li>
                  <li className="flex items-center gap-2">
                    {isSuperAdmin ? (
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    ) : (
                      <Lock className="h-4 w-4 text-slate-400" />
                    )}
                    <span className={isSuperAdmin ? '' : 'text-slate-400'}>
                      Add / Delete Branches & edit Loan Products
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    {isSuperAdmin ? (
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    ) : (
                      <Lock className="h-4 w-4 text-slate-400" />
                    )}
                    <span className={isSuperAdmin ? '' : 'text-slate-400'}>
                      Change Brand Colors, Fonts, Logo & Admin Users
                    </span>
                  </li>
                </ul>
              </div>

              {/* Supabase Status Card */}
              <div className={`rounded-2xl border ${isSupabaseConfigured ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'} p-6 shadow-sm`}>
                <h2 className="font-heading text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  {isSupabaseConfigured ? (
                    <>
                      <Cloud className="h-5 w-5 text-emerald-600" />
                      <span>Cloud Storage: Configured</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                      <span>Cloud Storage: Not Configured</span>
                    </>
                  )}
                </h2>
                <div className="mt-4 text-sm">
                  {isSupabaseConfigured ? (
                    <p className="text-emerald-800">
                      Your images will be uploaded to Supabase cloud storage and visible to all visitors.
                    </p>
                  ) : (
                    <div className="space-y-3 text-amber-800">
                      <p>
                        <strong>Image uploads will only work locally</strong> — photos won't be visible to other visitors until you configure Supabase.
                      </p>
                      <div className="rounded-lg bg-amber-100 p-3 text-xs">
                        <p className="font-bold mb-1">To fix this:</p>
                        <ol className="list-decimal pl-4 space-y-1">
                          <li>Create a Supabase project at <a href="https://supabase.com" target="_blank" className="underline font-bold">supabase.com</a></li>
                          <li>Create a bucket named <code className="bg-amber-200 px-1 py-0.5 rounded">site-media</code> in Storage</li>
                          <li>Make the bucket <strong>public</strong></li>
                          <li>Add <code className="bg-amber-200 px-1 py-0.5 rounded">VITE_SUPABASE_URL</code> and <code className="bg-amber-200 px-1 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code> to your <code className="bg-amber-200 px-1 py-0.5 rounded">.env</code> file</li>
                          <li>Restart the development server</li>
                        </ol>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'media' && <OffersAndNewsTab onNotify={notify} />}

          {activeTab === 'branches' && (
            <BranchesAndContactTab isSuperAdmin={isSuperAdmin} onNotify={notify} />
          )}

          {activeTab === 'directors' && (
            <DirectorsTab isSuperAdmin={isSuperAdmin} onNotify={notify} />
          )}

          {activeTab === 'managers' && (
            <ManagersTab isSuperAdmin={isSuperAdmin} onNotify={notify} />
          )}

          {(activeTab === 'site' || activeTab === 'brand' || activeTab === 'users') &&
            (!isSuperAdmin ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
                <Lock className="mx-auto h-10 w-10 text-amber-600" />
                <h2 className="font-heading mt-3 text-xl font-extrabold text-amber-950">
                  Super Admin Access Required
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-amber-900">
                  You are signed in as <strong>Admin</strong>. Log out and sign in with a{' '}
                  <strong>Super Admin</strong> account to edit site-wide details, colors, fonts,
                  logo, or admin accounts.
                </p>
              </div>
            ) : activeTab === 'site' ? (
              <SiteDetailsTab onNotify={notify} />
            ) : activeTab === 'brand' ? (
              <BrandAndThemeTab onNotify={notify} />
            ) : (
              <UsersAndBackupTab onNotify={notify} />
            ))}
        </main>
      </div>
    </div>
  );
};
