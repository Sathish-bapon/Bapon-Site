import React from 'react';
import { ExpertiseMatrix } from '../components/ExpertiseMatrix';
import { EXPERTISE_DOMAINS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const ExpertisePage: React.FC = () => {
  const { openConsultation } = useApp();

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Technology Capabilities
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Enterprise Platform Expertise
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Across Intelligent Automations, Digital Integration, Multi-Cloud Transformation, Content
          Management, and Data Intelligence, BAPON architects resilient systems tailored to your
          enterprise stack.
        </p>
      </div>

      <ExpertiseMatrix />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          All Supported Platforms ({EXPERTISE_DOMAINS.reduce((acc, d) => acc + d.platforms.length, 0)})
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_DOMAINS.flatMap((domain) =>
            domain.platforms.map((plat) => (
              <div key={`${domain.id}-${plat.slug}`} className="bento-card flex flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-600 dark:text-cyan-400">
                    {domain.shortTitle}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {plat.name}
                  </h3>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {plat.tagline}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {plat.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openConsultation(plat.name)}
                  className="mt-4 text-left text-xs font-semibold text-brand-600 hover:underline dark:text-cyan-400"
                >
                  Discuss {plat.name} →
                </button>
              </div>
            )),
          )}
        </div>
      </div>
    </div>
  );
};
