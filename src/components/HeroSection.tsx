import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const HERO_TABS = [
  {
    id: 'migration',
    label: 'Migration Studio',
    icon: GitBranch,
    badge: 'Boomi Accelerator',
    title: 'MuleSoft / TIBCO BW6 → Boomi',
    metrics: [
      { label: 'Canonical Model', value: 'Shape-Level AST' },
      { label: 'Target Output', value: 'Boomi Platform API' },
      { label: 'Pipeline', value: 'Deterministic + AI' },
    ],
    steps: [
      'Parse exported MuleSoft / TIBCO BW6 project packages',
      'Extract connectors, schemas, and routing dependencies',
      'Generate & deploy native Boomi processes, maps & APIs',
    ],
  },
  {
    id: 'automation',
    label: 'Hyper-Automation',
    icon: Bot,
    badge: 'Digital Desk',
    title: 'Low-Code + RPA + ServiceNow',
    metrics: [
      { label: 'Platforms', value: 'Pega · Appian · Comidor' },
      { label: 'Integrations', value: 'SAP · GCP · Boomi' },
      { label: 'Compliance', value: 'ISO 27001:2022' },
    ],
    steps: [
      'Orchestrate ServiceNow HR, CSM & employee workflows',
      'Modernize legacy workflows via Pega, Camunda & Mendix',
      'Embed Generative AI copilots with ethical governance',
    ],
  },
  {
    id: 'ai-suite',
    label: 'SkillfulSense AI',
    icon: Sparkles,
    badge: 'Workforce & Clinical AI',
    title: 'SkillfulSense · HyrSense · SenseScript',
    metrics: [
      { label: 'PharmaConsult', value: 'AI Patient Avatars' },
      { label: 'HyrSense', value: 'Interview Scoring' },
      { label: 'Learning Core', value: 'Udemy + DataCamp' },
    ],
    steps: [
      'Assess competencies & personalize team learning tracks',
      'Simulate safeguarding & medicines counselling safely',
      'Transcribe Teams meetings into autofilled reports',
    ],
  },
];

export const HeroSection: React.FC = () => {
  const { copy, openConsultation } = useApp();
  const [activeTabId, setActiveTabId] = useState(HERO_TABS[0].id);
  const activeTab = HERO_TABS.find((t) => t.id === activeTabId) ?? HERO_TABS[0];

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 dark:border-white/10 dark:bg-[#050814]">
      {/* Architectural Grid + Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-light bg-dot-grid opacity-80 dark:bg-grid-dark" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-600/20 via-cyan-400/15 to-indigo-500/20 blur-3xl dark:from-brand-600/25 dark:via-cyan-500/15 dark:to-violet-600/20" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-3.5 py-1.5 text-xs font-medium text-brand-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono tracking-tight">{copy.hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {copy.hero.titleStart}{' '}
              <span className="text-gradient block sm:inline">{copy.hero.titleHighlight}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition-all hover:border-brand-500/50 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 dark:hover:bg-white/10"
              >
                <span>{copy.hero.secondaryCta}</span>
              </button>
            </div>

            {/* Key Verified Trust Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 dark:border-white/10 sm:grid-cols-4">
              {[
                { k: 'CPC Lot 7', v: '#1 Ranked' },
                { k: 'Security', v: 'ISO 27001:2022' },
                { k: 'Assurance', v: 'Cyber Essentials+' },
                { k: 'Delivery', v: 'UK · India · EU' },
              ].map((stat) => (
                <div key={stat.k}>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.k}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Architecture Console */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200 bg-white/90 p-1.5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#0B1224]/90 dark:shadow-cyan-500/10">
              <div className="rounded-[20px] border border-slate-100 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-[#070C1A]">
                {/* Window Header */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-3.5 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-brand-500 dark:text-cyan-400" />
                    <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                      bapon.architecture.blueprint
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    PRODUCTION READY
                  </span>
                </div>

                {/* Switcher Pills */}
                <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-200/70 p-1 dark:bg-white/5">
                  {HERO_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const selected = tab.id === activeTabId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTabId(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-all ${
                          selected
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-brand-600/30 dark:text-cyan-300 dark:ring-1 dark:ring-cyan-400/40'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Panel */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-brand-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-brand-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                      {activeTab.badge}
                    </span>
                    <Cpu className="h-4 w-4 text-slate-400" />
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {activeTab.title}
                  </h3>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {activeTab.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-slate-200/80 bg-white p-2.5 dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {m.label}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] font-semibold text-slate-900 dark:text-cyan-200">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {activeTab.steps.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/80 px-3 py-2 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500 dark:text-cyan-400" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3.5 dark:border-white/10">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Layers className="h-3.5 w-3.5" />
                      Enterprise & Public Sector Approved
                    </span>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-cyan-400"
                    >
                      View Suite <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
