import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Compass,
  DatabaseZap,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES } from '../data/baponData';
import { useApp } from '../context/AppContext';

const SERVICE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'full-stack-development': Code2,
  'data-analytics-ai': BrainCircuit,
  'data-engineering': DatabaseZap,
  'quality-assurance': ShieldCheck,
  consulting: Compass,
};

export const ServicesBento: React.FC = () => {
  const { copy } = useApp();

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
              Our Services
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {copy.sections.servicesTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {copy.sections.servicesSubtitle}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-cyan-400"
          >
            All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {SERVICES.map((svc, idx) => {
            const Icon = SERVICE_ICONS[svc.slug] ?? Code2;
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className={`bento-card group flex flex-col justify-between p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-cyan-400/10 dark:text-cyan-300 dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-cyan-300" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-brand-600 dark:text-cyan-400">
                    {svc.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {svc.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  {svc.capabilities.slice(0, 3).map((cap) => (
                    <span
                      key={cap.title}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-white/5 dark:text-slate-300"
                    >
                      {cap.title}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
