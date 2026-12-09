import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const ServicesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { openConsultation } = useApp();
  const activeService = slug ? SERVICES.find((s) => s.slug === slug) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          {activeService ? 'Service Deep-Dive' : 'Our Services'}
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {activeService ? activeService.title : 'End-to-End Engineering & Consulting'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {activeService
            ? activeService.summary
            : 'BAPON serves as a one-stop destination for portable, scalable application development, data engineering, ethical AI, quality assurance, and strategic enterprise consulting.'}
        </p>
      </div>

      {/* Service Switcher Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          to="/services"
          className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
            !activeService
              ? 'border-brand-500 bg-brand-600 text-white dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-200'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
          }`}
        >
          All Services
        </Link>
        {SERVICES.map((svc) => (
          <Link
            key={svc.slug}
            to={`/services/${svc.slug}`}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              activeService?.slug === svc.slug
                ? 'border-brand-500 bg-brand-600 text-white dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {svc.title}
          </Link>
        ))}
      </div>

      {activeService ? (
        <div className="mt-10 space-y-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {activeService.highlights.map((hl) => (
              <div key={hl.title} className="bento-card p-5">
                <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {hl.title}
                </div>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{hl.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {activeService.capabilities.map((cap) => (
              <div key={cap.number} className="bento-card p-6">
                <span className="font-mono text-xs font-bold text-brand-600 dark:text-cyan-400">
                  {cap.number}
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {cap.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-6 dark:border-white/10 dark:bg-[#0B1224] sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Need {activeService.title} expertise for your roadmap?
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                “{COMPANY_INFO.mdQuote}” — {COMPANY_INFO.managingDirector}, Managing Director
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConsultation(activeService.title)}
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white sm:mt-0"
            >
              Enquire Now <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((svc) => (
            <div key={svc.slug} className="bento-card flex flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="font-mono text-xs text-brand-600 dark:text-cyan-400">
                  {svc.tagline}
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {svc.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {svc.summary}
                </p>
                <ul className="mt-5 space-y-2">
                  {svc.capabilities.map((cap) => (
                    <li
                      key={cap.title}
                      className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                      <span>{cap.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-white/10">
                <Link
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-cyan-400"
                >
                  Explore {svc.title} <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openConsultation(svc.title)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  Enquire →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
