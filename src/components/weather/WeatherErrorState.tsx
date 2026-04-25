'use client';

import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface WeatherErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function WeatherErrorState({ error, onRetry }: WeatherErrorStateProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
        <AlertTriangle className="h-7 w-7 text-red-400" />
      </div>
      <h3 className="text-xl font-semibold text-white">Unable to load weather</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">{error}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mx-auto mt-5 inline-flex h-11 items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600/15 px-5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
      >
        <RefreshCcw className="h-4 w-4" />
        Retry
      </button>
    </section>
  );
}

