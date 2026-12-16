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

export const BranchesAndContact: React.FC = () => {
  const { config, language, t, selectedLoanNote, setSelectedLoanNote } = useSite();
  const branchLabels = UI_LABELS[language].branches;
  const contactLabels = UI_LABELS[language].contact;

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
      <section id="branches" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${config.theme.accentColor}1a`,
                color: config.theme.primaryColor,
              }}
            >
              {branchLabels.eyebrow}
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {branchLabels.heading}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">{branchLabels.subheading}</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.branches.map((branch) => (
              <div
                key={branch.id}
                className="sl-card-radius flex flex-col justify-between border border-slate-200 bg-slate-50/70 p-5 shadow-sm transition hover:border-slate-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: config.theme.primaryColor }}
                    >
                      <MapPin className="h-4 w-4" />
                    </div>
                    {branch.isHeadOffice && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: config.theme.accentColor }}
                      >
                        {branchLabels.headOffice}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading mt-4 text-lg font-extrabold text-slate-900">
                    {t(branch.name)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{branch.address}</p>
                  <p className="mt-2 text-xs text-slate-500">{branch.hours}</p>
                </div>

                <div className="mt-5 flex flex-col gap-2 border-t border-slate-200/80 pt-4">
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-white transition hover:opacity-95"
                    style={{ backgroundColor: config.theme.primaryColor }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{branch.phone}</span>
                  </a>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <span>{branchLabels.directions}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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

      {/* Contact & Inquiry Form */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span
                  className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${config.theme.accentColor}1a`,
                    color: config.theme.primaryColor,
                  }}
                >
                  {contactLabels.eyebrow}
                </span>
                <h2 className="font-heading mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  {contactLabels.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {contactLabels.subheading}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${config.contact.primaryPhone.replace(/\s+/g, '')}`}
                  className="sl-card-radius flex items-center gap-4 border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: config.theme.primaryColor }}
                  >
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {contactLabels.callCard}
                    </div>
                    <div className="font-heading text-base font-extrabold text-slate-900">
                      {config.contact.primaryPhone}
                    </div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${config.contact.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="sl-card-radius flex items-center gap-4 border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {contactLabels.whatsappCard}
                    </div>
                    <div className="font-heading text-base font-extrabold text-slate-900">
                      +{config.contact.whatsappNumber.replace(/\D/g, '')}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${config.contact.email}`}
                  className="sl-card-radius flex items-center gap-4 border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: config.theme.accentColor }}
                  >
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {contactLabels.emailCard}
                    </div>
                    <div className="font-heading text-base font-extrabold text-slate-900 break-all">
                      {config.contact.email}
                    </div>
                  </div>
                </a>
              </div>

              <div className="sl-card-radius border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Clock className="h-4 w-4 text-slate-500" />
                  <span>{contactLabels.hoursTitle}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  <li>{config.contact.weekdayHours}</li>
                  <li>{config.contact.saturdayHours}</li>
                  <li>{config.contact.sundayHours}</li>
                </ul>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="sl-card-radius border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
                <h3 className="font-heading text-2xl font-extrabold text-slate-900">
                  {contactLabels.formTitle}
                </h3>

                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                      <h4 className="font-heading text-lg font-extrabold">
                        {contactLabels.successTitle}
                      </h4>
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
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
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
                        className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100"
                      >
                        {contactLabels.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {contactLabels.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Kasun Perera"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {contactLabels.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="077 123 4567"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {contactLabels.emailLabel}
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          {contactLabels.branchLabel}
                        </label>
                        <select
                          value={preferredBranch}
                          onChange={(e) => setPreferredBranch(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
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
                      <label className="block text-xs font-bold text-slate-700">
                        {contactLabels.loanNoteLabel}
                      </label>
                      <input
                        type="text"
                        value={loanNote}
                        onChange={(e) => setLoanNote(e.target.value)}
                        placeholder="e.g. Vehicle Loan — LKR 500,000 for 24 months"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        {contactLabels.messageLabel}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your vehicle or business loan requirement..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110"
                      style={{
                        background: `linear-gradient(90deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`,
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
