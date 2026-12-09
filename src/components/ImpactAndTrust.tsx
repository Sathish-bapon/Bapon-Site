import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Quote, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, COMPANY_INFO, FRAMEWORKS, TESTIMONIALS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const ImpactAndTrust: React.FC = () => {
  const { copy, openConsultation } = useApp();

  return (
    <>
      {/* Success Stories */}
      <section className="border-t border-slate-200/80 bg-slate-100/50 py-20 dark:border-white/10 dark:bg-[#070B18] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
                Proven Outcomes
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {copy.sections.storiesTitle}
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                {copy.sections.storiesSubtitle}
              </p>
            </div>
            <Link
              to="/customers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-cyan-400"
            >
              Explore All Stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="bento-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                      {cs.client}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {cs.sector}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {cs.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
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
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
              Client Voices
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {copy.sections.testimonialsTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {copy.sections.testimonialsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bento-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <Quote className="h-7 w-7 text-brand-500/40 dark:text-cyan-400/40" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  {t.logoUrl && (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 dark:border-white/15">
                      <img
                        src={t.logoUrl}
                        alt={t.company}
                        className="h-full w-full object-contain"
                      />
                    </div>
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
      </section>

      {/* Accreditations & UK Frameworks */}
      <section className="border-t border-slate-200/80 bg-slate-100/60 py-16 dark:border-white/10 dark:bg-[#070B18]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {copy.sections.awardsTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Verified security standards and compliant public sector procurement routes.
              </p>
            </div>
            <Link
              to="/frameworks"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              View Procurement Frameworks <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_INFO.certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0B1224]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2 dark:bg-white">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Award className="h-7 w-7 text-brand-600" />
                  )}
                </div>
                <div>
                  <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {cert.name}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{cert.badge}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {FRAMEWORKS.map((fw) => (
              <Link
                key={fw.id}
                to="/frameworks"
                className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-brand-500/40 dark:border-white/10 dark:bg-[#0B1224] dark:hover:border-cyan-400/40"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                  {fw.code}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {fw.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {fw.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/25 bg-gradient-to-br from-slate-900 via-[#0B1736] to-indigo-950 p-8 text-white shadow-2xl sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                  UK HQ · India Engineering · Global Delivery
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-4xl">
                  {copy.sections.ctaBannerTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {copy.sections.ctaBannerSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-brand-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-all hover:brightness-110"
                >
                  {copy.sections.ctaBannerBtn}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
