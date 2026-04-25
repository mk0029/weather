'use client';

export function WeatherSkeleton() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-6">
        <div className="h-5 w-48 animate-pulse rounded bg-slate-700" />
        <div className="mt-4 h-14 w-32 animate-pulse rounded bg-slate-700" />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-16 animate-pulse rounded-xl bg-slate-700" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-6">
        <div className="h-5 w-40 animate-pulse rounded bg-slate-700" />
        <div className="mt-4 flex gap-3 overflow-hidden">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-28 min-w-[110px] animate-pulse rounded-xl bg-slate-700" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-6">
        <div className="h-5 w-32 animate-pulse rounded bg-slate-700" />
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-700" />
          ))}
        </div>
      </div>
    </div>
  );
}

