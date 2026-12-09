import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileText,
  GitMerge,
  GraduationCap,
  HeartPulse,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PRODUCTS } from '../data/baponData';
import { useApp } from '../context/AppContext';

const PRODUCT_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'bapon-migration-studio': GitMerge,
  skillfulsense: GraduationCap,
  'skillfulsense-pharmaconsult': HeartPulse,
  hyrsense: UserCheck,
  sensescript: FileText,
};

export const ProductShowcase: React.FC = () => {
  const { copy, openConsultation } = useApp();
  const [selectedSlug, setSelectedSlug] = useState(PRODUCTS[0].slug);
  const [sourcePlatform, setSourcePlatform] = useState<'MuleSoft' | 'TIBCO BW6'>('MuleSoft');

  const product = PRODUCTS.find((p) => p.slug === selectedSlug) ?? PRODUCTS[0];
  const ActiveIcon = PRODUCT_ICONS[product.slug] ?? Sparkles;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1 font-mono text-xs font-medium text-brand-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            BAPON AI & Accelerator Suite
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {copy.sections.productsTitle}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {copy.sections.productsSubtitle}
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {PRODUCTS.map((item) => {
            const Icon = PRODUCT_ICONS[item.slug] ?? Sparkles;
            const active = item.slug === product.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setSelectedSlug(item.slug)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'border-brand-500 bg-brand-600 text-white shadow-lg shadow-brand-600/20 dark:border-cyan-400/60 dark:bg-cyan-500/15 dark:text-cyan-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.07]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Card */}
        <div className="mt-6 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#0B1224]/90 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accentFrom} ${product.accentTo} text-white shadow-lg`}
              >
                <ActiveIcon className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                  {product.badge}
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {product.name}
                </h3>
              </div>
            </div>

            <p className="mt-4 font-display text-lg font-semibold text-slate-800 dark:text-slate-100">
              {product.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {product.description}
            </p>

            {/* 3 Pillars */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {product.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500 dark:bg-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={`/products/${product.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110"
              >
                <span>{product.demoLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openConsultation(product.name)}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
              >
                Request Live Demo
              </button>
            </div>
          </div>

          {/* Interactive Preview Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-[#060B18] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
                <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Interactive Capability Preview
                </span>
                <span className="rounded-full bg-brand-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  What You Get
                </span>
              </div>

              {product.slug === 'bapon-migration-studio' && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <span>Source Middleware:</span>
                    <div className="flex gap-1.5">
                      {(['MuleSoft', 'TIBCO BW6'] as const).map((src) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setSourcePlatform(src)}
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            sourcePlatform === src
                              ? 'bg-brand-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                              : 'bg-white text-slate-600 dark:bg-white/5 dark:text-slate-300'
                          }`}
                        >
                          {src}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-white/10 dark:bg-slate-900/70">
                    <div className="text-slate-400">
                      $ migrate --source {sourcePlatform.toLowerCase().replace(' ', '-')} --target
                      boomi
                    </div>
                    <div className="mt-2 text-emerald-600 dark:text-emerald-400">
                      ✓ Parsed {sourcePlatform} flows & connector schemas
                    </div>
                    <div className="text-cyan-600 dark:text-cyan-300">
                      ✓ Canonical AST & shape-level transform complete
                    </div>
                    <div className="text-brand-600 dark:text-indigo-300">
                      ✓ Deployed Boomi Processes, Maps & APIs via Platform API
                    </div>
                  </div>
                </div>
              )}

              {product.slug === 'skillfulsense-pharmaconsult' && (
                <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Simulated Rubric Output · Medicines Counselling
                  </div>
                  {[
                    { metric: 'Communication Clarity', score: '94%' },
                    { metric: 'Empathy & Tone', score: '91%' },
                    { metric: 'Clinical Appropriateness', score: '96%' },
                  ].map((r) => (
                    <div key={r.metric}>
                      <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                        <span>{r.metric}</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          {r.score}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                          style={{ width: r.score }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {product.slug !== 'bapon-migration-studio' &&
                product.slug !== 'skillfulsense-pharmaconsult' && (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                      Key Platform Capabilities
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {product.tagline}
                    </p>
                  </div>
                )}

              <div className="mt-5 space-y-2.5">
                {product.outcomes.map((outcome, idx) => (
                  <div
                    key={outcome}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 font-mono text-[11px] font-bold text-brand-600 dark:bg-cyan-400/15 dark:text-cyan-300">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {outcome}
                    </span>
                    <Check className="ml-auto h-3.5 w-3.5 text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
