import React from 'react';
import { Award, Building2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { openConsultation } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          About Us
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Harnessing Technology to Streamline and Empower Business
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          BAPON is a forward-thinking technology company committed to empowering startups, emerging
          enterprises, and public sector institutions with intelligent automation, seamless digital
          integration, data analytics, AI, and transformative cloud solutions.
        </p>
      </div>

      {/* MD Quote & Story */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="bento-card p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Strategic Partner for the Digital Era
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            As a Cyber Essentials Plus, ISO 9001, and ISO 27001:2022 certified company, we uphold
            the highest standards of quality, security, and compliance—ensuring our clients receive
            reliable, portable, and innovative solutions that enhance operational efficiency and
            accelerate growth.
          </p>
          <blockquote className="mt-6 rounded-2xl border-l-4 border-brand-500 bg-slate-50 p-5 text-sm italic text-slate-700 dark:border-cyan-400 dark:bg-white/[0.03] dark:text-slate-200">
            “{COMPANY_INFO.mdQuote}”
            <footer className="mt-2 font-display text-xs font-bold not-italic text-slate-900 dark:text-white">
              — {COMPANY_INFO.managingDirector}, Managing Director ({COMPANY_INFO.legalName})
            </footer>
          </blockquote>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="bento-card p-6">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-brand-600 dark:text-cyan-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {COMPANY_INFO.ukOffice.label}
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {COMPANY_INFO.ukOffice.address}
            </p>
            <div className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
              Registered in England No. {COMPANY_INFO.companyNumber} · VAT {COMPANY_INFO.vatNumber}
            </div>
          </div>

          <div className="bento-card p-6">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-brand-600 dark:text-cyan-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {COMPANY_INFO.indiaOffice.label}
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {COMPANY_INFO.indiaOffice.address}
            </p>
            <div className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
              {COMPANY_INFO.indiaLegalName}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {COMPANY_INFO.certifications.map((cert) => (
          <div
            key={cert.name}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0B1224]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5 dark:bg-white">
              {cert.imageUrl ? (
                <img src={cert.imageUrl} alt={cert.name} className="h-full w-full object-contain" />
              ) : (
                <Award className="h-6 w-6 text-brand-600" />
              )}
            </div>
            <div>
              <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                {cert.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {cert.badge}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <button
          type="button"
          onClick={() => openConsultation('Partnership & Company Inquiry')}
          className="rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white"
        >
          Contact Our Leadership Team
        </button>
      </div>
    </div>
  );
};
