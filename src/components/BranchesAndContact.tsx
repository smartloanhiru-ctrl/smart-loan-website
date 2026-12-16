import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

const INPUT =
  'mt-1.5 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/15';

export const BranchesAndContact: React.FC = () => {
  const { config, language, t, selectedLoanNote, setSelectedLoanNote } = useSite();
  const branchLabels = UI_LABELS[language].branches;
  const contactLabels = UI_LABELS[language].contact;
  const { primaryColor, accentColor } = config.theme;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredBranch, setPreferredBranch] = useState(config.branches[0]?.id || '');
  const [loanNote, setLoanNote] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedLoanNote) {
      setLoanNote(selectedLoanNote);
    }
  }, [selectedLoanNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedBranchObj = config.branches.find((b) => b.id === preferredBranch);
  const whatsappText = encodeURIComponent(
    `Hello SMART LOAN,\nName: ${name}\nPhone: ${phone}\nPreferred Branch: ${
      selectedBranchObj ? t(selectedBranchObj.name) : ''
    }${loanNote ? `\nLoan Plan: ${loanNote}` : ''}\nMessage: ${message}`
  );

  return (
    <>
      {/* Branches */}
      <section id="branches" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p
              className="font-heading text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: accentColor }}
            >
              04 — {branchLabels.eyebrow}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              {branchLabels.heading}
            </h2>
            <p className="mt-4 text-sm text-slate-600 sm:text-base">{branchLabels.subheading}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.branches.map((branch) => (
              <div
                key={branch.id}
                className="sr-lift flex flex-col justify-between rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <MapPin className="h-5 w-5" />
                    </div>
                    {branch.isHeadOffice && (
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                        style={{ backgroundColor: accentColor }}
                      >
                        {branchLabels.headOffice}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading mt-5 text-xl font-extrabold text-slate-900">{t(branch.name)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{branch.address}</p>
                  <p className="mt-2 text-xs text-slate-500">{branch.hours}</p>
                </div>

                <div className="mt-6 flex flex-col gap-2 border-t border-slate-200 pt-4">
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{branch.phone}</span>
                  </a>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <span>{branchLabels.directions}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {branchLabels.trustBadges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact: dark band */}
      <section
        id="contact"
        className="relative overflow-hidden py-16 text-white sm:py-24"
        style={{ backgroundColor: primaryColor }}
      >
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left info */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-white/60">
                  05 — {contactLabels.eyebrow}
                </p>
                <h2 className="font-heading mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
                  {contactLabels.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  {contactLabels.subheading}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
                  className="sr-glass flex items-center gap-4 rounded-3xl p-4 transition hover:bg-white/15"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/55">
                      {contactLabels.callCard}
                    </div>
                    <div className="font-heading text-base font-extrabold">{config.contact.primaryPhone}</div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${config.contact.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="sr-glass flex items-center gap-4 rounded-3xl p-4 transition hover:bg-white/15"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/55">
                      {contactLabels.whatsappCard}
                    </div>
                    <div className="font-heading text-base font-extrabold">
                      +{config.contact.whatsappNumber.replace(/\D/g, '')}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${config.contact.email}`}
                  className="sr-glass flex items-center gap-4 rounded-3xl p-4 transition hover:bg-white/15"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/55">
                      {contactLabels.emailCard}
                    </div>
                    <div className="font-heading break-all text-base font-extrabold">{config.contact.email}</div>
                  </div>
                </a>
              </div>

              <div className="sr-glass rounded-3xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Clock className="h-4 w-4 text-white/70" />
                  <span>{contactLabels.hoursTitle}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-white/70">
                  <li>{config.contact.weekdayHours}</li>
                  <li>{config.contact.saturdayHours}</li>
                  <li>{config.contact.sundayHours}</li>
                </ul>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              <div className="rounded-[32px] bg-white p-6 text-slate-900 shadow-2xl sm:p-9">
                <h3 className="font-heading text-2xl font-extrabold text-slate-900">{contactLabels.formTitle}</h3>

                {submitted ? (
                  <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                      <h4 className="font-heading text-lg font-extrabold">{contactLabels.successTitle}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{contactLabels.successBody}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`https://wa.me/${config.contact.whatsappNumber.replace(
                          /\D/g,
                          ''
                        )}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setEmail('');
                          setMessage('');
                          setLoanNote('');
                          setSelectedLoanNote('');
                        }}
                        className="rounded-full border border-emerald-300 bg-white px-5 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100"
                      >
                        {contactLabels.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">{contactLabels.nameLabel}</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Kasun Perera"
                          className={INPUT}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">{contactLabels.phoneLabel}</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="077 123 4567"
                          className={INPUT}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">{contactLabels.emailLabel}</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className={INPUT}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">{contactLabels.branchLabel}</label>
                        <select
                          value={preferredBranch}
                          onChange={(e) => setPreferredBranch(e.target.value)}
                          className={INPUT}
                        >
                          {config.branches.map((b) => (
                            <option key={b.id} value={b.id}>
                              {t(b.name)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700">{contactLabels.loanNoteLabel}</label>
                      <input
                        type="text"
                        value={loanNote}
                        onChange={(e) => setLoanNote(e.target.value)}
                        placeholder="e.g. Vehicle Loan — LKR 500,000 for 24 months"
                        className={INPUT}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700">{contactLabels.messageLabel}</label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your vehicle or business loan requirement..."
                        className={INPUT}
                      />
                    </div>

                    <button
                      type="submit"
                      className="sr-glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-white"
                      style={{
                        background: `linear-gradient(90deg, ${primaryColor}, ${accentColor})`,
                        ['--sr-accent' as string]: accentColor,
                      }}
                    >
                      <Send className="h-4 w-4" />
                      <span>{contactLabels.submitBtn}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
