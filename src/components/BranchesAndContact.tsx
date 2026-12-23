import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { UI_LABELS } from '../config/uiLabels';

/* Branch network artwork: calm gradient, linked branches, new location pin */
const BRANCH_CSS = `
.br-bg { background: linear-gradient(160deg,#eef5ff 0%,#eef0ff 45%,#f5efff 100%); }
.br-ring { position:absolute; left:50%; top:45%; width:900px; height:900px; margin:-450px 0 0 -450px; border-radius:9999px;
  border:1px solid rgba(99,102,241,.22); animation: br-ring 12s linear infinite; opacity:0; }
@keyframes br-ring { 0% { transform:scale(.15); opacity:0 } 20% { opacity:1 } 100% { transform:scale(1.4); opacity:0 } }
.br-dash { stroke-dasharray:6 10; animation: br-dash 2.4s linear infinite; }
@keyframes br-dash { to { stroke-dashoffset:-32 } }
.br-node { transform-box:fill-box; transform-origin:center; animation: br-node 3s ease-out infinite; }
@keyframes br-node { 0% { transform:scale(1); opacity:.7 } 100% { transform:scale(2.8); opacity:0 } }
.br-pin { animation: br-bob 2.8s ease-in-out infinite; filter: drop-shadow(0 6px 6px rgba(67,56,202,.35)); }
@keyframes br-bob { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-6px) } }
.br-shadow { animation: br-shadow 2.8s ease-in-out infinite; }
@keyframes br-shadow { 0%,100% { transform:scale(1); opacity:.45 } 50% { transform:scale(.65); opacity:.25 } }
.br-card { transition: transform .25s ease, box-shadow .25s ease; }
.br-card:hover { transform:translateY(-8px); box-shadow:0 28px 44px -24px rgba(67,56,202,.45); }
@media (prefers-reduced-motion: reduce) { .br-ring,.br-dash,.br-node,.br-pin,.br-shadow { animation:none } .br-travel { display:none } }
`;

const BranchPin: React.FC<{ delay: number }> = ({ delay }) => (
  <div className="relative h-16 w-14 shrink-0" aria-hidden="true">
    <span
      className="br-shadow absolute bottom-0 left-3 h-2 w-8 rounded-full bg-indigo-900/50 blur-[2px]"
      style={{ animationDelay: `${delay}s` }}
    />
    <svg className="br-pin absolute left-1 top-0 h-14 w-12" viewBox="0 0 48 56" style={{ animationDelay: `${delay}s` }}>
      <defs>
        <linearGradient id="br-pin-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>
      </defs>
      <path d="M24 2C12.4 2 4 10.6 4 21.6 4 35 24 54 24 54s20-19 20-32.4C44 10.6 35.6 2 24 2Z" fill="url(#br-pin-grad)" />
      <path d="M10 19C11 11 17 6.5 25 6.5" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="24" cy="22" r="11" fill="#fff" />
      {/* little branch office */}
      <path d="M16.5 20.5 24 15.5l7.5 5v1h-15Z M18.5 23h2.5v5h-2.5Z M22.8 23h2.5v5h-2.5Z M27 23h2.5v5H27Z M17 29h14v1.6H17Z" fill="#4338ca" />
    </svg>
  </div>
);

/* Arcs joining the four card columns, with light travelling out from head office */
const LINKS = [
  'M150 100 Q300 30 450 100',
  'M150 100 Q450 -30 750 100',
  'M150 100 Q600 -88 1050 100',
];

const NetworkMap: React.FC = () => (
  <svg className="mt-6 hidden w-full lg:block" viewBox="0 0 1200 120" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="br-line" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="1050" y2="0">
        <stop offset="0%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#9333ea" />
      </linearGradient>
    </defs>
    {LINKS.map((d, i) => (
      <g key={d}>
        <path className="br-dash" d={d} stroke="url(#br-line)" strokeWidth="2.5" strokeLinecap="round" />
        <circle className="br-travel" r="6" fill="#c026d3">
          <animateMotion dur={`${2.6 + i * 0.6}s`} repeatCount="indefinite" path={d} />
        </circle>
      </g>
    ))}
    {[150, 450, 750, 1050].map((x, i) => (
      <g key={x}>
        <circle className="br-node" cx={x} cy="100" r="9" fill="#6366f1" style={{ animationDelay: `${i * 0.5}s` }} />
        <circle cx={x} cy="100" r={i === 0 ? 11 : 8} fill="#4f46e5" stroke="#fff" strokeWidth="3" />
      </g>
    ))}
  </svg>
);

/* Phone version of the network: head office on top, other branches below */
const PhoneNetwork: React.FC<{ names: string[] }> = ({ names }) => (
  <svg className="mx-auto mt-6 block w-full max-w-md lg:hidden" viewBox="0 0 360 160" fill="none" aria-hidden="true">
    {['M180 34 Q70 50 60 118', 'M180 34 L180 118', 'M180 34 Q290 50 300 118'].map((d, i) => (
      <g key={d}>
        <path className="br-dash" d={d} stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
        <circle className="br-travel" r="5.5" fill="#c026d3">
          <animateMotion dur={`${2.2 + i * 0.4}s`} repeatCount="indefinite" path={d} />
        </circle>
      </g>
    ))}
    {[[180, 34], [60, 118], [180, 118], [300, 118]].map(([x, y], i) => (
      <g key={i}>
        <circle className="br-node" cx={x} cy={y} r="9" fill="#6366f1" style={{ animationDelay: `${i * 0.5}s` }} />
        <circle cx={x} cy={y} r={i === 0 ? 12 : 9} fill="#4f46e5" stroke="#fff" strokeWidth="3" />
        <text x={x} y={i === 0 ? 14 : y + 30} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">
          {names[i]}
        </text>
      </g>
    ))}
  </svg>
);

export const BranchesSection: React.FC = () => {
  const { config, language, t } = useSite();
  const branchLabels = UI_LABELS[language].branches;

  return (
    <section id="branches" className="br-bg relative overflow-hidden py-16 sm:py-20">
        <style>{BRANCH_CSS}</style>
        {[0, 4, 8].map((d) => (
          <span key={d} className="br-ring" style={{ animationDelay: `${d}s` }} aria-hidden="true" />
        ))}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            <h2 className="mt-3 text-3xl text-slate-900 sm:text-4xl">
              {branchLabels.heading}
            </h2>
            <p className="mt-3 text-sm font-medium text-slate-700 sm:text-base">{branchLabels.subheading}</p>
          </div>

          {config.branches.length === 4 && (
            <>
              <NetworkMap />
              {/* first word of each branch name, e.g. "Gampaha" */}
              <PhoneNetwork names={config.branches.map((b) => t(b.name).split(' ')[0])} />
            </>
          )}

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-2 lg:grid-cols-4">
            {config.branches.map((branch, index) => (
              <div
                key={branch.id}
                className="br-card sl-card-radius flex flex-col justify-between border border-white bg-white/90 p-5 shadow-lg shadow-indigo-900/5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <BranchPin delay={index * -0.7} />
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
  );
};

export const ContactSection: React.FC = () => {
  const { config, language, t, selectedLoanNote, setSelectedLoanNote } = useSite();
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
  );
};
