import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, POLICIES } from '../data/baponData';

export const PolicyPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const policy = POLICIES.find((p) => p.slug === slug) ?? POLICIES[0];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          Governance · Updated {policy.updated}
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900">
          {policy.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{policy.summary}</p>

        <ul className="mt-8 space-y-4 border-t border-slate-100 pt-6">
          {policy.clauses.map((clause, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
              <span>{clause}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-slate-100 pt-5 text-xs text-slate-500">
          {COMPANY_INFO.legalName} · Data Protection Contact:{' '}
          <a href={`mailto:${COMPANY_INFO.privacyEmail}`} className="text-blue-600 hover:underline">
            {COMPANY_INFO.privacyEmail}
          </a>
        </div>
      </div>
    </div>
  );
};
