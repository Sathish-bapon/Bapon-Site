import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { EVENTS } from '../data/baponData';
import { useApp } from '../context/AppContext';

export const EventsPage: React.FC = () => {
  const { openConsultation } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-cyan-400">
          Industry Events
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Conferences, Exhibitions & Executive Forums
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Showcasing BAPON’s participation in world-class technology events, awards, and careers
          forums that foster collaboration, knowledge sharing, and strategic business growth.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {EVENTS.map((ev) => (
          <div key={ev.id} className="bento-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-brand-600 dark:bg-cyan-400/15 dark:text-cyan-300">
                  {ev.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {ev.year}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {ev.title}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-brand-500 dark:text-cyan-400" />
                <span>{ev.location}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ev.summary}
              </p>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-4 dark:border-white/10">
              <button
                type="button"
                onClick={() => openConsultation(`Meet BAPON at ${ev.title}`)}
                className="text-xs font-semibold text-brand-600 hover:underline dark:text-cyan-400"
              >
                Schedule a Meeting at This Event →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
