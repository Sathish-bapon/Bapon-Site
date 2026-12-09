import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const ProductsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { openConsultation } = useApp();
  const activeProduct = slug ? PRODUCTS.find((p) => p.slug === slug) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1 font-mono text-xs font-medium text-brand-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          {activeProduct ? activeProduct.badge : 'Proprietary Platforms'}
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {activeProduct ? activeProduct.name : 'BAPON AI & Accelerator Products'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {activeProduct
            ? activeProduct.description
            : 'Explore our flagship software products built in-house for automated iPaaS migration, workforce upskilling, clinical consultation simulation, AI interviewing, and meeting intelligence.'}
        </p>
      </div>

      {/* Product Navigation */}
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          to="/products"
          className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
            !activeProduct
              ? 'border-brand-500 bg-brand-600 text-white dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-200'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
          }`}
        >
          All Products
        </Link>
        {PRODUCTS.map((p) => (
          <Link
            key={p.slug}
            to={`/products/${p.slug}`}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              activeProduct?.slug === p.slug
                ? 'border-brand-500 bg-brand-600 text-white dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {p.name}
          </Link>
        ))}
      </div>

      {activeProduct ? (
        <div className="mt-10 space-y-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {activeProduct.pillars.map((pillar) => (
              <div key={pillar.title} className="bento-card p-6">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {pillar.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0B1224] sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              What You Get with {activeProduct.name}
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeProduct.outcomes.map((o, idx) => (
                <div
                  key={o}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="font-mono text-xs font-bold text-brand-600 dark:text-cyan-400">
                    0{idx + 1}
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {o}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openConsultation(activeProduct.name)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white"
              >
                Request Product Demo <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="bento-card flex flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 font-mono text-xs font-semibold text-brand-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {p.badge}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {p.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {p.headline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {p.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-white/10">
                <Link
                  to={`/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-cyan-400"
                >
                  {p.demoLabel} <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openConsultation(p.name)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  Book Demo →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
