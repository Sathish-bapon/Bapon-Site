import React, { useState } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ROLES = [
  {
    title: 'Boomi / iPaaS Integration Architect',
    location: 'Northampton, UK / Hybrid',
    team: 'Digital Integration',
    type: 'Full-Time',
  },
  {
    title: 'Senior Full Stack Engineer (React / TypeScript / Python)',
    location: 'Chennai, India / Hybrid',
    team: 'Product & AI Suite',
    type: 'Full-Time',
  },
  {
    title: 'ServiceNow & Low-Code Consultant (Pega / Appian / Comidor)',
    location: 'UK / Remote',
    team: 'Intelligent Automation',
    type: 'Full-Time',
  },
  {
    title: 'Data & Generative AI Engineer (Databricks / Vertex AI)',
    location: 'Chennai / Northampton',
    team: 'Data Intelligence',
    type: 'Full-Time',
  },
];

export const CareersPage: React.FC = () => {
  const { openConsultation } = useApp();
  const [filter, setFilter] = useState('All');
  const teams = ['All', ...Array.from(new Set(ROLES.map((r) => r.team)))];
  const visibleRoles = filter === 'All' ? ROLES : ROLES.filter((r) => r.team === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Careers at Bapon
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Discover Our World. Explore Your Future.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          A career at BAPON offers extraordinary variety, depth, and breadth of experience across
          enterprise AI, iPaaS integration, cloud architecture, and full-stack product engineering.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {teams.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              filter === t
                ? 'border-brand-500 bg-brand-600 text-white dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-200'
                : 'border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {visibleRoles.map((role) => (
          <div key={role.title} className="bento-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-brand-600 dark:text-cyan-400">
                  {role.team}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {role.type}
                </span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                {role.title}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5" />
                <span>{role.location}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openConsultation(`Careers Application: ${role.title}`)}
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand-600 hover:underline dark:text-cyan-400"
            >
              <Briefcase className="h-3.5 w-3.5" />
              Apply / Express Interest →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
