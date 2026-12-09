import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO, POLICIES } from '../data/baponData';

export const PolicyModal: React.FC = () => {
  const { activePolicySlug, closePolicy } = useApp();
  const policy = POLICIES.find((p) => p.slug === activePolicySlug);

  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={closePolicy}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#0B1224]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-600 dark:text-cyan-400">
              Governance · Updated {policy.updated}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {policy.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={closePolicy}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
            aria-label="Close policy dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {policy.summary}
        </p>

        <ul className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          {policy.clauses.map((clause, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500 dark:bg-cyan-400" />
              <span>{clause}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{COMPANY_INFO.legalName}</span>
          <a
            href={`mailto:${COMPANY_INFO.privacyEmail}`}
            className="font-medium text-brand-600 hover:underline dark:text-cyan-400"
          >
            {COMPANY_INFO.privacyEmail}
          </a>
        </div>
      </div>
    </div>
  );
};

export const ConsultationModal: React.FC = () => {
  const { consultationOpen, closeConsultation, presetTopic } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    topic: presetTopic || 'Intelligent Automation & AI',
    message: '',
  });

  useEffect(() => {
    if (presetTopic) {
      setForm((prev) => ({ ...prev, topic: presetTopic }));
    }
  }, [presetTopic]);

  if (!consultationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    closeConsultation();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#0B1224]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-600 dark:text-cyan-400">
              BAPON Consulting Desk
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Speak With Our Architecture Team
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
            aria-label="Close consultation modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
            <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              Thank you for contacting BAPON Technologies
            </h4>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Your inquiry regarding <span className="font-semibold">{form.topic}</span> has been
              prepared for our Northampton & Chennai consulting desk. We will respond shortly, or
              you can reach us directly at {COMPANY_INFO.phone}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
              <input
                type="text"
                required
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="email"
                required
                placeholder="Work Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
            <select
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-[#0f172a] dark:text-white"
            >
              <option>Intelligent Automation & AI</option>
              <option>Bapon Migration Studio (MuleSoft / TIBCO → Boomi)</option>
              <option>SkillfulSense & PharmaConsult</option>
              <option>HyrSense & SenseScript</option>
              <option>Full Stack & Cloud Transformation</option>
              <option>Public Sector Procurement (CPC Lot 7 / RM6200 / DWP)</option>
            </select>
            <textarea
              required
              rows={3}
              placeholder="Tell us about your project, timeline, or platform goals..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Request Consultation
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
