import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Cloud,
  Cpu,
  Database,
  Globe2,
  Quote,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { COMPANY_INFO, EXPERTISE_DOMAINS, PRODUCTS, TESTIMONIALS } from '../data/baponData';

const EXPERTISE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'intelligent-automations': Cpu,
  'digital-integration': Workflow,
  'cloud-transformation': Cloud,
  'content-management': Globe2,
  'data-intelligence': Database,
};

export const HomePage: React.FC = () => {
  return (
    <div className="bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-100/70 via-cyan-100/60 to-indigo-100/70 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>WELCOME TO BAPON · Cyber Essentials Plus · ISO 9001 & 27001:2022</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.08]">
            Empowering Your{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Digital Future Together
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            BAPON Technologies is your strategic IT partner for Intelligent Automation, Digital
            Integration, Cloud Transformation, Data Intelligence, and proprietary AI platforms.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-600"
            >
              <span>Learn more</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Our Expertise
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Technology Built for Scale and Agility
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Streamlining processes, maximizing productivity, and powering digital transformation
              across enterprise platforms.
            </p>
          </div>
          <Link
            to="/expertise"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
          >
            Explore All Expertise <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_DOMAINS.slice(0, 4).map((domain) => {
            const Icon = EXPERTISE_ICONS[domain.id] ?? Cpu;
            return (
              <div key={domain.id} className="bento-card flex flex-col justify-between p-6">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{domain.summary}</p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    to="/expertise"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured AI Products */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                <Sparkles className="h-3.5 w-3.5" />
                Products
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Proprietary AI & Accelerator Platforms
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Purpose-built software engineered by BAPON for automated Boomi migrations, AI
                upskilling, clinical simulations, interviewing, and transcription.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
            >
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="bento-card flex flex-col justify-between p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                    {product.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.tagline}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  {product.demoLabel} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Testimonials
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              See Why Our Customers Love What We Do
            </h2>
          </div>
          <Link
            to="/our-customers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
          >
            Read Success Stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bento-card flex flex-col justify-between p-6">
              <div>
                <Quote className="h-6 w-6 text-blue-200" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                {t.logoUrl && (
                  <img
                    src={t.logoUrl}
                    alt={t.company}
                    className="h-10 w-10 rounded-lg border border-slate-100 object-contain p-1"
                  />
                )}
                <div>
                  <div className="font-display text-sm font-bold text-slate-900">{t.author}</div>
                  <div className="text-xs text-slate-500">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards & Certifications + Contact CTA */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Our Awards and Certifications
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Certified for information security, quality management, and UK public sector
                procurement.
              </p>
            </div>
            <Link
              to="/our-frameworks"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
            >
              Our Frameworks <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {COMPANY_INFO.certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Award className="h-6 w-6 text-blue-600" />
                  )}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-slate-900">{cert.name}</div>
                  <div className="text-xs text-emerald-600">{cert.badge}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Give us a call to have all your IT questions answered.
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
