'use client';

import { Compass, Droplets, Eye, Gauge, MapPin, Sunrise, Sunset, Wind } from 'lucide-react';
import { getWeatherIconUrl, type WeatherData } from '@/lib/weatherApi';

interface CurrentWeatherCardProps {
  data: WeatherData;
}

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function windDirectionLabel(degrees: number) {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return directions[index];
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const { current, location } = data;

  return (
    <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-slate-300">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-sm">
              {location.name}, {location.country}
            </span>
          </div>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">{current.temperature}°C</h2>
          <p className="mt-1 text-slate-300">{current.condition}</p>
          <p className="text-sm text-slate-400">Feels like {current.feelsLike}°C</p>
        </div>

        <div className="flex items-center gap-3">
          <img src={getWeatherIconUrl(current.icon)} alt={current.condition} className="h-20 w-20" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3">
          <p className="text-xs text-slate-400">Humidity</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Droplets className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium">{current.humidity}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3">
          <p className="text-xs text-slate-400">Wind</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Wind className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium">{current.windSpeed} km/h</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3">
          <p className="text-xs text-slate-400">Pressure</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Gauge className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium">{current.pressure} hPa</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3">
          <p className="text-xs text-slate-400">Visibility</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Eye className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium">{current.visibility} km</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3 text-sm text-slate-300">
          <p className="text-xs text-slate-400">Wind direction</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Compass className="h-4 w-4 text-emerald-400" />
            {windDirectionLabel(current.windDirection)} ({current.windDirection}°)
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3 text-sm text-slate-300">
          <p className="text-xs text-slate-400">Precipitation</p>
          <p className="mt-1 text-slate-100">{current.precipitation} mm</p>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3 text-sm text-slate-300">
          <p className="text-xs text-slate-400">Sunrise</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Sunrise className="h-4 w-4 text-emerald-400" />
            {formatTime(current.sunrise)}
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3 text-sm text-slate-300">
          <p className="text-xs text-slate-400">Sunset</p>
          <div className="mt-1 flex items-center gap-2 text-slate-100">
            <Sunset className="h-4 w-4 text-emerald-400" />
            {formatTime(current.sunset)}
          </div>
        </div>
      </div>
    </section>
  );
}

