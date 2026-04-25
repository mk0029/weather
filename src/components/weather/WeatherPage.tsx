'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CloudMoonRain, PanelLeftClose, RefreshCw } from 'lucide-react';
import { CurrentWeatherCard } from './CurrentWeatherCard';
import { DailyForecast } from './DailyForecast';
import { FamousPlacesWeather } from './FamousPlacesWeather';
import { HourlyForecast } from './HourlyForecast';
import { WeatherErrorState } from './WeatherErrorState';
import { WeatherSearch } from './WeatherSearch';
import { WeatherSkeleton } from './WeatherSkeleton';
import { WeatherStatsGrid } from './WeatherStatsGrid';
import {
  getCurrentLocation,
  getWeatherData,
  resolveLocationFromCoordinates,
  type SelectedLocation,
  type WeatherData,
} from '@/lib/weatherApi';

const LAST_LOCATION_KEY = 'weather:last-location';
const RECENT_SEARCHES_KEY = 'weather:recent-searches';

const fallbackLocation: SelectedLocation = {
  name: 'Mumbai',
  country: 'India',
  lat: 19.076,
  lon: 72.8777,
};

export function WeatherPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'sidebar' | 'content'>('sidebar');
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  const [recentSearches, setRecentSearches] = useState<SelectedLocation[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setIsMobile(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const storedLocation = localStorage.getItem(LAST_LOCATION_KEY);
    const storedRecent = localStorage.getItem(RECENT_SEARCHES_KEY);

    if (storedRecent) {
      try {
        setRecentSearches(JSON.parse(storedRecent));
      } catch {
        setRecentSearches([]);
      }
    }

    if (storedLocation) {
      try {
        setSelectedLocation(JSON.parse(storedLocation));
        return;
      } catch {
        setSelectedLocation(fallbackLocation);
        return;
      }
    }

    setSelectedLocation(fallbackLocation);
  }, []);

  const persistRecent = (next: SelectedLocation[]) => {
    setRecentSearches(next);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  };

  const saveLastLocation = (location: SelectedLocation) => {
    localStorage.setItem(LAST_LOCATION_KEY, JSON.stringify(location));
  };

  const loadWeather = async (location: SelectedLocation) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWeatherData(location);
      setWeatherData(data);
    } catch {
      setError('Weather service is currently unavailable. Please retry in a moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!selectedLocation) return;
    loadWeather(selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    if (!selectedLocation) return;
    if (selectedLocation.country !== 'GPS') return;

    let cancelled = false;
    const enrichLocation = async () => {
      const resolved = await resolveLocationFromCoordinates(selectedLocation.lat, selectedLocation.lon);
      if (cancelled) return;

      const normalized = {
        ...selectedLocation,
        name: resolved.name,
        country: resolved.country,
      };
      setSelectedLocation(normalized);
      saveLastLocation(normalized);
    };

    enrichLocation();

    return () => {
      cancelled = true;
    };
  }, [selectedLocation]);

  const handleLocationSelect = (location: SelectedLocation) => {
    setSelectedLocation(location);
    saveLastLocation(location);

    const nextRecent = [location, ...recentSearches.filter((item) => !(item.lat === location.lat && item.lon === location.lon))].slice(0, 8);
    persistRecent(nextRecent);
    if (isMobile) {
      setMobilePanel('content');
    }
  };

  const handleCurrentLocation = async () => {
    try {
      const current = await getCurrentLocation();
      const resolved = await resolveLocationFromCoordinates(current.lat, current.lon);
      handleLocationSelect({
        name: resolved.name,
        country: resolved.country,
        lat: current.lat,
        lon: current.lon,
      });
      if (isMobile) {
        setMobilePanel('content');
      }
    } catch {
      setError('Location permission is blocked. Search for a city to continue.');
    }
  };

  const content = useMemo(() => {
    if (error) {
      return <WeatherErrorState error={error} onRetry={() => selectedLocation && loadWeather(selectedLocation)} />;
    }

    if (loading) {
      return <WeatherSkeleton />;
    }

    if (!weatherData) {
      return (
        <section className="rounded-2xl border border-slate-700 bg-[#111827]/90 p-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
            <CloudMoonRain className="h-7 w-7 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-semibold text-white">Pick a location to begin</h2>
          <p className="mt-2 text-sm text-slate-400">Search, use current location, or choose a famous place card.</p>
        </section>
      );
    }

    return (
      <div className="space-y-6">
        <CurrentWeatherCard data={weatherData} />
        <HourlyForecast data={weatherData.hourly} />
        <DailyForecast data={weatherData.daily} />
        <WeatherStatsGrid data={weatherData} />
      </div>
    );
  }, [error, loading, weatherData, selectedLocation]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0f172a] text-slate-100">
      <div className="mx-auto max-w-[1700px] p-0 lg:p-6">
        <div className="grid min-h-screen gap-0 lg:min-h-[calc(100vh-3rem)] lg:gap-4 lg:grid-cols-[360px_1fr]">
          <aside
            className={`dashboard-scroll border-[#263445] bg-[#111827] p-4 sm:p-5 lg:rounded-2xl lg:border lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-y-auto ${
              isMobile && mobilePanel === 'content' ? 'hidden' : 'block h-screen overflow-y-auto'
            }`}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
                <h1 className="mt-1 text-2xl font-semibold text-white">Weather Forecast</h1>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-2 text-emerald-400">
                <PanelLeftClose className="h-4 w-4" />
              </div>
            </div>

            <WeatherSearch
              loading={loading}
              recentSearches={recentSearches}
              onLocationSelect={handleLocationSelect}
              onUseCurrentLocation={handleCurrentLocation}
            />

            <div className="mt-6">
              <FamousPlacesWeather
                loading={loading}
                selectedLocation={selectedLocation}
                onLocationSelect={handleLocationSelect}
              />
            </div>
          </aside>

          <main
            className={`dashboard-scroll overflow-x-hidden border-[#263445] bg-[#0b1324] p-4 sm:p-6 lg:rounded-2xl lg:border lg:p-8 ${
              isMobile
                ? mobilePanel === 'content'
                  ? 'fixed inset-0 z-20 h-screen overflow-y-auto'
                  : 'hidden'
                : 'block'
            }`}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {isMobile && (
                  <button
                    type="button"
                    onClick={() => setMobilePanel('sidebar')}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 text-slate-200 transition hover:bg-white/5 hover:border-emerald-500/30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="text-xl font-semibold text-white">Live Weather Intelligence</h2>
                  <p className="text-sm text-slate-400">Dark dashboard theme with real-time Open-Meteo data.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectedLocation && loadWeather(selectedLocation)}
                disabled={loading || !selectedLocation}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-4 text-sm text-slate-200 transition hover:bg-white/5 hover:border-emerald-500/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </button>
            </div>
            {content}
          </main>
        </div>
      </div>
    </div>
  );
}
