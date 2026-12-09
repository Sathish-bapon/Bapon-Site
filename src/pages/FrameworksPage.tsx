import React from 'react';
import { CheckCircle2, Handshake, Landmark } from 'lucide-react';
import { FRAMEWORKS, PARTNERS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const FrameworksPage: React.FC = () => {
  const { openConsultation } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Trusted Collaborations & Procurement
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Technology Partners & Public Sector Frameworks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          BAPON combines strategic partnerships with global software leaders and compliant UK
          public sector procurement frameworks to reduce friction and accelerate delivery.
        </p>
      </div>

      {/* Frameworks */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-brand-600 dark:text-cyan-400" />
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            UK Public Sector Procurement Routes
          </h2>
        </div>

        <div className="mt-6 space-y-6">
          {FRAMEWORKS.map((fw) => (
            <div key={fw.id} className="bento-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-brand-500/10 px-3 py-1 font-mono text-xs font-bold text-brand-600 dark:bg-cyan-400/15 dark:text-cyan-300">
                  {fw.code}
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {fw.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {fw.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {fw.summary}
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    What This Means for Buyers
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {fw.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    How BAPON Can Help
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {fw.capabilities.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500 dark:text-cyan-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openConsultation(`Framework Procurement: ${fw.code}`)}
                className="mt-5 text-xs font-semibold text-brand-600 hover:underline dark:text-cyan-400"
              >
                Procure via {fw.code} →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Handshake className="h-5 w-5 text-brand-600 dark:text-cyan-400" />
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Our Technology & Learning Partners
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNERS.map((partner) => (
            <div key={partner.name} className="bento-card p-5">
              <span className="font-mono text-[11px] font-semibold text-brand-600 dark:text-cyan-400">
                {partner.category}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {partner.name}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {partner.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
