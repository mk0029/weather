'use client';

import { Droplets, Wind } from 'lucide-react';
import { getWeatherIconUrl, type DailyForecastEntry } from '@/lib/weatherApi';

interface DailyForecastProps {
  data: DailyForecastEntry[];
}

function getDayLabel(timestamp: number, index: number) {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return new Date(timestamp).toLocaleDateString([], { weekday: 'long' });
}

function getDateLabel(timestamp: number) {
  return new Date(timestamp).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  });
}

export function DailyForecast({ data }: DailyForecastProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">Next 7 Days</h3>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {data.map((day, index) => (
          <article
            key={`${day.date}-${index}`}
            className="rounded-xl border border-slate-700 bg-slate-800/70 p-4 transition hover:bg-white/5 hover:border-emerald-500/30"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-100">{getDayLabel(day.date, index)}</p>
                <p className="text-xs text-slate-400">{getDateLabel(day.date)}</p>
              </div>
              <img src={getWeatherIconUrl(day.icon)} alt={day.condition} className="h-10 w-10" />
            </div>

            <p className="text-sm text-slate-300">{day.condition}</p>

            <div className="mt-3 flex items-end gap-2">
              <p className="text-xl font-semibold text-white">{day.maxTemp}°</p>
              <p className="text-sm text-slate-400">/{day.minTemp}°</p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Droplets className="h-3.5 w-3.5 text-emerald-400" />
                {day.rainChance}%
              </div>
              <div className="flex items-center gap-1">
                <Wind className="h-3.5 w-3.5 text-emerald-400" />
                {day.windSpeed}
              </div>
              <div className="text-right">H {day.humidity}%</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

