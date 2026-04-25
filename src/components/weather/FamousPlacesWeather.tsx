'use client';

import { useEffect, useState } from 'react';
import { CloudOff, Droplets, Loader2, Wind } from 'lucide-react';
import {
  FAMOUS_PLACES,
  getFamousPlacesWeather,
  getWeatherIconUrl,
  type FamousPlaceWeather,
  type SelectedLocation,
} from '@/lib/weatherApi';

interface FamousPlacesWeatherProps {
  loading: boolean;
  selectedLocation?: SelectedLocation | null;
  onLocationSelect: (location: SelectedLocation) => void;
}

export function FamousPlacesWeather({ loading, selectedLocation, onLocationSelect }: FamousPlacesWeatherProps) {
  const [placesWeather, setPlacesWeather] = useState<FamousPlaceWeather[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getFamousPlacesWeather(FAMOUS_PLACES);
        if (mounted) {
          setPlacesWeather(data);
        }
      } catch {
        if (mounted) {
          setError('Could not load famous places.');
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Famous Places Weather</p>
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
              <div className="h-3 w-24 animate-pulse rounded bg-slate-700" />
              <div className="mt-2 h-3 w-32 animate-pulse rounded bg-slate-700" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4 text-sm text-slate-400">
        <div className="mb-2 flex items-center gap-2 text-slate-300">
          <CloudOff className="h-4 w-4 text-emerald-400" />
          Famous Places Weather
        </div>
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-[0.16em] text-slate-400">Famous Places Weather</h3>
        {(loading || isLoading) && <Loader2 className="h-4 w-4 animate-spin text-slate-500" />}
      </div>

      <div className="dashboard-scroll flex gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-1 lg:overflow-visible xl:grid-cols-2">
        {placesWeather.map((item) => {
          const isSelected =
            selectedLocation?.name.toLowerCase() === item.place.name.toLowerCase() &&
            selectedLocation?.country.toLowerCase() === item.place.country.toLowerCase();

          return (
            <button
              type="button"
              key={`${item.place.name}-${item.place.country}`}
              onClick={() =>
                onLocationSelect({
                  name: item.place.name,
                  country: item.place.country,
                  lat: item.place.lat,
                  lon: item.place.lon,
                })
              }
              className={`w-[170px] shrink-0 rounded-2xl border bg-slate-800/80 p-4 text-left transition lg:w-auto ${
                isSelected
                  ? 'border-emerald-500/50 bg-emerald-500/10'
                  : 'border-slate-700 hover:bg-white/5 hover:border-emerald-500/30'
              }`}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-100">{item.place.name}</p>
                  <p className="text-xs text-slate-400">{item.place.country}</p>
                </div>
                <img src={getWeatherIconUrl(item.icon)} alt={item.condition} className="h-9 w-9" />
              </div>

              <div className="mb-2 flex items-end justify-between gap-2">
                <p className="text-2xl font-semibold text-white">{item.temperature}°</p>
                <p className="line-clamp-1 text-xs text-slate-300">{item.condition}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Droplets className="h-3.5 w-3.5 text-emerald-400" />
                  {item.humidity}%
                </div>
                <div className="flex items-center gap-1">
                  <Wind className="h-3.5 w-3.5 text-emerald-400" />
                  {item.windSpeed} km/h
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
