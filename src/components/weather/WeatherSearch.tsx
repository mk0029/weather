'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Loader2, MapPin, Navigation, Search } from 'lucide-react';
import { getLocationSuggestions, type LocationSuggestion, type SelectedLocation } from '@/lib/weatherApi';

interface WeatherSearchProps {
  loading: boolean;
  recentSearches: SelectedLocation[];
  onLocationSelect: (location: SelectedLocation) => void;
  onUseCurrentLocation: () => void;
}

export function WeatherSearch({
  loading,
  recentSearches,
  onLocationSelect,
  onUseCurrentLocation,
}: WeatherSearchProps) {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    window.addEventListener('mousedown', close);
    return () => window.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      const data = await getLocationSuggestions(query);
      setSuggestions(data);
      setSearching(false);
      setShowSuggestions(true);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query]);

  const selectSuggestion = (location: LocationSuggestion) => {
    onLocationSelect({
      name: location.name,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
    });
    setQuery('');
    setShowSuggestions(false);
  };

  const onRecentChange = (value: string) => {
    const selected = recentSearches.find((item) => `${item.name}|${item.country}` === value);
    if (selected) {
      onLocationSelect(selected);
    }
  };

  return (
    <div className="space-y-4" ref={wrapperRef}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onFocus={() => setShowSuggestions(true)}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search location"
          className="h-11 w-full rounded-xl border border-slate-700 bg-slate-800/90 pl-10 pr-10 text-sm text-slate-100 outline-none transition focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/20"
          disabled={loading}
        />
        {searching && <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-slate-400" />}
      </div>

      {showSuggestions && (query.length >= 2 || recentSearches.length > 0) && (
        <div className="rounded-xl border border-slate-700 bg-[#111827] p-2 shadow-xl">
          {query.length >= 2 && suggestions.length > 0 && (
            <div className="space-y-1">
              {suggestions.map((location) => (
                <button
                  key={`${location.name}-${location.country}-${location.lat}`}
                  type="button"
                  onClick={() => selectSuggestion(location)}
                  className="flex w-full items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-left transition hover:bg-white/5 hover:border-emerald-500/30"
                >
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-100">{location.name}</p>
                    <p className="text-xs text-slate-400">{location.country}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {query.length >= 2 && !searching && suggestions.length === 0 && (
            <p className="px-3 py-2 text-sm text-slate-400">No matches found</p>
          )}

          {query.length < 2 && recentSearches.length > 0 && (
            <div className="space-y-1">
              <p className="px-3 py-2 text-xs uppercase tracking-wide text-slate-500">Recent</p>
              {recentSearches.map((item) => (
                <button
                  type="button"
                  key={`${item.name}-${item.country}-${item.lat}`}
                  onClick={() => onLocationSelect(item)}
                  className="flex w-full items-center justify-between rounded-lg border border-transparent px-3 py-2 text-left transition hover:bg-white/5 hover:border-emerald-500/30"
                >
                  <span className="text-sm text-slate-200">{item.name}</span>
                  <span className="text-xs text-slate-500">{item.country}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onUseCurrentLocation}
        disabled={loading}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600/15 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Navigation className="h-4 w-4" />
        Use current location
      </button>

      <div className="relative">
        <select
          defaultValue=""
          onChange={(event) => onRecentChange(event.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-slate-700 bg-slate-800/90 px-3 pr-9 text-sm text-slate-200 outline-none transition focus:border-emerald-500/40"
        >
          <option value="" disabled>
            Recent searches
          </option>
          {recentSearches.map((item) => (
            <option value={`${item.name}|${item.country}`} key={`${item.name}-${item.country}-${item.lat}`}>
              {item.name}, {item.country}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </div>
    </div>
  );
}

