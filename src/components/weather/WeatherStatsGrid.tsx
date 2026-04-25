'use client';

import { Activity, AlertTriangle, Eye, Gauge, Sun, Wind } from 'lucide-react';
import { type WeatherData } from '@/lib/weatherApi';

interface WeatherStatsGridProps {
  data: WeatherData;
}

function uvLabel(index?: number) {
  if (index === undefined) return 'N/A';
  if (index <= 2) return 'Low';
  if (index <= 5) return 'Moderate';
  if (index <= 7) return 'High';
  if (index <= 10) return 'Very High';
  return 'Extreme';
}

export function WeatherStatsGrid({ data }: WeatherStatsGridProps) {
  const { current, airQuality, uvIndex } = data;

  const stats = [
    { label: 'Pressure', value: `${current.pressure} hPa`, icon: Gauge },
    { label: 'Visibility', value: `${current.visibility} km`, icon: Eye },
    { label: 'Wind Direction', value: `${current.windDirection}°`, icon: Wind },
    { label: 'Precipitation', value: `${current.precipitation} mm`, icon: Activity },
    { label: 'UV Index', value: uvIndex !== undefined ? `${uvIndex} (${uvLabel(uvIndex)})` : 'N/A', icon: Sun },
    {
      label: 'Air Quality',
      value: airQuality ? `${airQuality.index} (${airQuality.description})` : 'N/A',
      icon: AlertTriangle,
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">Weather Stats</h3>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-700 bg-slate-800/70 p-4 transition hover:bg-white/5 hover:border-emerald-500/30"
          >
            <div className="mb-2 flex items-center gap-2 text-slate-300">
              <stat.icon className="h-4 w-4 text-emerald-400" />
              <p className="text-xs uppercase tracking-wide">{stat.label}</p>
            </div>
            <p className="text-sm font-medium text-slate-100">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

