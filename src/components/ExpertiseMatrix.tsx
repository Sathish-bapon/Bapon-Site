import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Cloud, Cpu, Database, Globe2, Workflow } from 'lucide-react';
import { EXPERTISE_DOMAINS } from '../data/baponData';
import { useApp } from '../context/AppContext';

const DOMAIN_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'intelligent-automations': Cpu,
  'digital-integration': Workflow,
  'cloud-transformation': Cloud,
  'content-management': Globe2,
  'data-intelligence': Database,
};

export const ExpertiseMatrix: React.FC = () => {
  const { copy } = useApp();
  const [activeId, setActiveId] = useState(EXPERTISE_DOMAINS[0].id);
  const activeDomain = EXPERTISE_DOMAINS.find((d) => d.id === activeId) ?? EXPERTISE_DOMAINS[0];

  return (
    <section className="border-y border-slate-200/80 bg-slate-100/60 py-20 dark:border-white/10 dark:bg-[#070B18]/80 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
              Platform Engineering
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {copy.sections.expertiseTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {copy.sections.expertiseSubtitle}
            </p>
          </div>
          <Link
            to="/expertise"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-cyan-400"
          >
            Full Expertise Directory <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Domain Filter */}
        <div className="mt-9 flex flex-wrap gap-2">
          {EXPERTISE_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id] ?? Cpu;
            const selected = domain.id === activeDomain.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveId(domain.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                  selected
                    ? 'border-brand-500 bg-white text-brand-600 shadow-md dark:border-cyan-400/50 dark:bg-cyan-400/15 dark:text-cyan-200'
                    : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{domain.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Domain Card */}
        <div className="mt-6 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1224] sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {activeDomain.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeDomain.summary}
            </p>
            <ul className="mt-6 space-y-3">
              {activeDomain.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {activeDomain.platforms.map((plat) => (
              <div
                key={plat.slug}
                className="bento-card flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {plat.name}
                    </h4>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-white/10 dark:text-cyan-300">
                      {plat.tagline}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {plat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
