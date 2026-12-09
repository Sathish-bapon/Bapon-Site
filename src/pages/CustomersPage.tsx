import React from 'react';
import { Quote } from 'lucide-react';
import { CASE_STUDIES, TESTIMONIALS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const CustomersPage: React.FC = () => {
  const { openConsultation } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Success Stories
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Trusted by Businesses Worldwide
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Trusted by organizations worldwide for reliable, ethical, and scalable technology
          solutions—from youth employability initiatives to global hyper-automation SaaS platforms.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {CASE_STUDIES.map((cs) => (
          <div key={cs.id} className="bento-card flex flex-col justify-between p-7">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                {cs.client}
              </span>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cs.sector}</div>
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                {cs.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {cs.summary}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
              {cs.impactTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-brand-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-brand-700 dark:bg-cyan-400/10 dark:text-cyan-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Executive Testimonials
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bento-card p-6">
              <Quote className="h-6 w-6 text-brand-500/40 dark:text-cyan-400/40" />
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                “{t.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                {t.logoUrl && (
                  <img
                    src={t.logoUrl}
                    alt={t.company}
                    className="h-10 w-10 rounded-lg bg-white object-contain p-1"
                  />
                )}
                <div>
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 text-center">
        <button
          type="button"
          onClick={() => openConsultation('New Project Case Study Inquiry')}
          className="rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg"
        >
          Become Our Next Success Story
        </button>
      </div>
    </div>
  );
};
