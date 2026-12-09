import React from 'react';

const ECOSYSTEM_ITEMS = [
  'Boomi iPaaS',
  'ServiceNow',
  'Amazon AWS',
  'Microsoft Azure',
  'Google Cloud',
  'Pegasystems',
  'Comidor SA',
  'Appian',
  'Camunda',
  'MuleSoft',
  'WSO2',
  'Databricks',
  'Apache Kafka',
  'Snowflake',
  'DataCamp',
  'Udemy Business',
  'CPC Lot 7 #1',
  'CCS AI RM6200',
];

export const EcosystemMarquee: React.FC = () => {
  return (
    <section className="overflow-hidden border-b border-slate-200/80 bg-white py-5 dark:border-white/10 dark:bg-[#070B18]">
      <div className="mx-auto mb-3 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
          Certified Technology Partners, Cloud Hyperscalers & UK Public Frameworks
        </p>
      </div>
      <div className="relative flex w-full overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-4 whitespace-nowrap py-1">
          {[...ECOSYSTEM_ITEMS, ...ECOSYSTEM_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-display text-xs font-semibold text-slate-700 transition-colors hover:border-brand-500/40 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
