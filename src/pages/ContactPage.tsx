import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/baponData';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Contact Us
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Give Us a Call to Have All Your IT Questions Answered
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Connect with our consulting and engineering teams in Northampton (UK) or Chennai (India).
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="bento-card p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Thank you for contacting us.
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                We will get back to you as soon as possible.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    First Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Last Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Leave a Message
                </label>
                <textarea
                  required
                  rows={5}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="bento-card p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Direct Channels
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:text-brand-600 dark:hover:text-cyan-400"
              >
                <Phone className="h-4 w-4 text-brand-500 dark:text-cyan-400" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 hover:text-brand-600 dark:hover:text-cyan-400"
              >
                <Mail className="h-4 w-4 text-brand-500 dark:text-cyan-400" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.privacyEmail}`}
                className="flex items-center gap-3 hover:text-brand-600 dark:hover:text-cyan-400"
              >
                <Mail className="h-4 w-4 text-brand-500 dark:text-cyan-400" />
                <span>{COMPANY_INFO.privacyEmail}</span>
              </a>
            </div>
          </div>

          <div className="bento-card p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Our Locations
            </h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {COMPANY_INFO.ukOffice.label}
                  </div>
                  <div className="mt-0.5 text-xs">{COMPANY_INFO.ukOffice.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {COMPANY_INFO.indiaOffice.label}
                  </div>
                  <div className="mt-0.5 text-xs">{COMPANY_INFO.indiaOffice.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
