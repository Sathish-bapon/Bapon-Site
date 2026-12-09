import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Handshake } from 'lucide-react';
import { PARTNERS } from '../data/baponData';

export const PartnersPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Our Partners
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Trusted Collaborations
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Building strong partnerships with global cloud, iPaaS, low-code, and learning platforms
          to deliver cutting-edge IT solutions and services.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PARTNERS.map((partner) => (
          <div
            key={partner.name}
            className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Handshake className="h-5 w-5" />
            </div>
            <div className="mt-4 text-xs font-semibold text-blue-600">{partner.category}</div>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900">{partner.name}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{partner.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <Link
          to="/our-frameworks"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600"
        >
          View Public Sector Frameworks <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Partner With Us
        </Link>
      </div>
    </div>
  );
};
