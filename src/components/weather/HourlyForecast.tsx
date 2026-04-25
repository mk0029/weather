'use client';

import { Droplets, Wind } from 'lucide-react';
import { getWeatherIconUrl, type HourlyForecastEntry } from '@/lib/weatherApi';

interface HourlyForecastProps {
  data: HourlyForecastEntry[];
}

function formatHour(timestamp: number, isFirst: boolean) {
  if (isFirst) return 'Now';
  return new Date(timestamp).toLocaleTimeString([], {
    hour: 'numeric',
    hour12: true,
  });
}

export function HourlyForecast({ data }: HourlyForecastProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">Hourly Forecast</h3>
      <div className="dashboard-scroll flex gap-3 overflow-x-auto pb-1">
        {data.map((hour, index) => (
          <div
            key={`${hour.time}-${index}`}
            className="min-w-[128px] rounded-xl border border-slate-700 bg-slate-800/70 p-3 transition hover:bg-white/5 hover:border-emerald-500/30"
          >
            <p className="text-sm font-medium text-slate-200">{formatHour(hour.time, index === 0)}</p>
            <img src={getWeatherIconUrl(hour.icon)} alt={hour.condition} className="my-2 h-10 w-10" />
            <p className="text-lg font-semibold text-white">{hour.temperature}°</p>
            <p className="line-clamp-1 text-xs text-slate-400">{hour.condition}</p>
            <div className="mt-2 space-y-1 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Droplets className="h-3.5 w-3.5 text-emerald-400" />
                {hour.rainChance}%
              </div>
              <div className="flex items-center gap-1">
                <Wind className="h-3.5 w-3.5 text-emerald-400" />
                {hour.windSpeed} km/h
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


