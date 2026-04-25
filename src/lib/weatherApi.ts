export interface LocationSuggestion {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface SelectedLocation {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface CurrentWeather {
  temperature: number;
  condition: string;
  icon: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  precipitation: number;
  isDay: boolean;
  sunrise: number;
  sunset: number;
  lastUpdated: number;
}

export interface HourlyForecastEntry {
  time: number;
  temperature: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  rainChance: number;
}

export interface DailyForecastEntry {
  date: number;
  maxTemp: number;
  minTemp: number;
  condition: string;
  icon: string;
  rainChance: number;
  windSpeed: number;
  humidity: number;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecastEntry[];
  daily: DailyForecastEntry[];
  location: SelectedLocation;
  airQuality?: {
    index: number;
    description: string;
    pm25: number;
    pm10: number;
  };
  uvIndex?: number;
}

export interface FamousPlace {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface FamousPlaceWeather {
  place: FamousPlace;
  temperature: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export const FAMOUS_PLACES: FamousPlace[] = [
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.006 },
  { name: 'London', country: 'United Kingdom', lat: 51.5072, lon: -0.1276 },
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { name: 'Mumbai', country: 'India', lat: 19.076, lon: 72.8777 },
  { name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209 },
  { name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873 },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093 },
];

interface WeatherInfo {
  condition: string;
  icon: string;
}

function getWeatherInfo(code: number, isDay = true): WeatherInfo {
  const daySuffix = isDay ? 'd' : 'n';
  const weatherCodes: Record<number, WeatherInfo> = {
    0: { condition: 'Clear sky', icon: `01${daySuffix}` },
    1: { condition: 'Mainly clear', icon: `02${daySuffix}` },
    2: { condition: 'Partly cloudy', icon: `03${daySuffix}` },
    3: { condition: 'Overcast', icon: `04${daySuffix}` },
    45: { condition: 'Fog', icon: `50${daySuffix}` },
    48: { condition: 'Rime fog', icon: `50${daySuffix}` },
    51: { condition: 'Light drizzle', icon: `09${daySuffix}` },
    53: { condition: 'Moderate drizzle', icon: `09${daySuffix}` },
    55: { condition: 'Dense drizzle', icon: `09${daySuffix}` },
    56: { condition: 'Freezing drizzle', icon: `09${daySuffix}` },
    57: { condition: 'Dense freezing drizzle', icon: `09${daySuffix}` },
    61: { condition: 'Slight rain', icon: `10${daySuffix}` },
    63: { condition: 'Moderate rain', icon: `10${daySuffix}` },
    65: { condition: 'Heavy rain', icon: `10${daySuffix}` },
    66: { condition: 'Freezing rain', icon: `10${daySuffix}` },
    67: { condition: 'Heavy freezing rain', icon: `10${daySuffix}` },
    71: { condition: 'Slight snow', icon: `13${daySuffix}` },
    73: { condition: 'Moderate snow', icon: `13${daySuffix}` },
    75: { condition: 'Heavy snow', icon: `13${daySuffix}` },
    77: { condition: 'Snow grains', icon: `13${daySuffix}` },
    80: { condition: 'Rain showers', icon: `09${daySuffix}` },
    81: { condition: 'Moderate showers', icon: `09${daySuffix}` },
    82: { condition: 'Violent showers', icon: `09${daySuffix}` },
    85: { condition: 'Snow showers', icon: `13${daySuffix}` },
    86: { condition: 'Heavy snow showers', icon: `13${daySuffix}` },
    95: { condition: 'Thunderstorm', icon: `11${daySuffix}` },
    96: { condition: 'Thunderstorm with hail', icon: `11${daySuffix}` },
    99: { condition: 'Severe thunderstorm', icon: `11${daySuffix}` },
  };

  return weatherCodes[code] ?? { condition: 'Unknown', icon: `01${daySuffix}` };
}

function getAirQualityDescription(index: number): string {
  if (index <= 20) return 'Good';
  if (index <= 40) return 'Fair';
  if (index <= 60) return 'Moderate';
  if (index <= 80) return 'Poor';
  if (index <= 100) return 'Very Poor';
  return 'Extremely Poor';
}

export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

export async function getLocationSuggestions(query: string): Promise<LocationSuggestion[]> {
  if (!query.trim()) return [];

  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=7&language=en&format=json`,
      { cache: 'no-store' }
    );

    if (!response.ok) throw new Error('Geocoding API error');

    const data = await response.json();

    return (data.results ?? []).map((result: any) => ({
      name: result.name,
      country: result.country,
      lat: result.latitude,
      lon: result.longitude,
    }));
  } catch (error) {
    console.error('Error fetching location suggestions:', error);
    return [];
  }
}

export async function resolveLocationFromCoordinates(
  lat: number,
  lon: number
): Promise<Pick<SelectedLocation, 'name' | 'country'>> {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error('Reverse geocoding error');
    }

    const data = await response.json();
    const locality =
      data.locality ||
      data.city ||
      data.localityInfo?.administrative?.find((item: any) =>
        ['village', 'hamlet', 'town', 'city'].some((keyword) =>
          String(item.description ?? '').toLowerCase().includes(keyword)
        )
      )?.name ||
      data.principalSubdivision ||
      'Current Location';

    const city = data.city;
    const state = data.principalSubdivision;
    const country = data.countryName || 'Unknown';

    return {
      name: locality,
      country: state && state !== city ? `${state}, ${country}` : country,
    };
  } catch (error) {
    console.warn('Reverse geocoding unavailable:', error);
    return {
      name: 'Current Location',
      country: 'GPS',
    };
  }
}

export async function getWeatherData(location: SelectedLocation): Promise<WeatherData> {
  const { lat, lon } = location;

  try {
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,precipitation,visibility&hourly=temperature_2m,weather_code,wind_speed_10m,precipitation_probability,relative_humidity_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_max,sunrise,sunset,uv_index_max&timezone=auto&forecast_days=7`,
      { cache: 'no-store' }
    );

    if (!weatherResponse.ok) {
      throw new Error(`Weather API error: ${weatherResponse.status}`);
    }

    const weatherJson = await weatherResponse.json();
    const currentJson = weatherJson.current;
    const currentInfo = getWeatherInfo(currentJson.weather_code, Boolean(currentJson.is_day));

    const currentHourIndex = Math.max(
      0,
      weatherJson.hourly.time.findIndex((time: string) => time === currentJson.time)
    );

    const hourly: HourlyForecastEntry[] = weatherJson.hourly.time
      .slice(currentHourIndex, currentHourIndex + 24)
      .map((time: string, i: number) => {
        const sourceIndex = currentHourIndex + i;
        const info = getWeatherInfo(
          weatherJson.hourly.weather_code[sourceIndex],
          new Date(time).getHours() >= 6 && new Date(time).getHours() < 19
        );

        return {
          time: new Date(time).getTime(),
          temperature: Math.round(weatherJson.hourly.temperature_2m[sourceIndex]),
          condition: info.condition,
          icon: info.icon,
          humidity: Math.round(weatherJson.hourly.relative_humidity_2m[sourceIndex] ?? 0),
          windSpeed: Math.round(weatherJson.hourly.wind_speed_10m[sourceIndex] ?? 0),
          rainChance: Math.round(weatherJson.hourly.precipitation_probability[sourceIndex] ?? 0),
        };
      });

    const daily: DailyForecastEntry[] = weatherJson.daily.time.map((date: string, i: number) => {
      const info = getWeatherInfo(weatherJson.daily.weather_code[i]);

      return {
        date: new Date(date).getTime(),
        maxTemp: Math.round(weatherJson.daily.temperature_2m_max[i]),
        minTemp: Math.round(weatherJson.daily.temperature_2m_min[i]),
        condition: info.condition,
        icon: info.icon,
        rainChance: Math.round(weatherJson.daily.precipitation_probability_max[i] ?? 0),
        windSpeed: Math.round(weatherJson.daily.wind_speed_10m_max[i] ?? 0),
        humidity: Math.round(weatherJson.daily.relative_humidity_2m_max[i] ?? 0),
      };
    });

    let airQuality: WeatherData['airQuality'];
    try {
      const aqResponse = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,pm10,pm2_5&timezone=auto`,
        { cache: 'no-store' }
      );

      if (aqResponse.ok) {
        const aqJson = await aqResponse.json();
        const index = Math.round(aqJson.current.european_aqi ?? 0);

        airQuality = {
          index,
          description: getAirQualityDescription(index),
          pm25: Number((aqJson.current.pm2_5 ?? 0).toFixed(1)),
          pm10: Number((aqJson.current.pm10 ?? 0).toFixed(1)),
        };
      }
    } catch (error) {
      console.warn('Air quality API unavailable:', error);
    }

    return {
      current: {
        temperature: Math.round(currentJson.temperature_2m),
        condition: currentInfo.condition,
        icon: currentInfo.icon,
        feelsLike: Math.round(currentJson.apparent_temperature),
        humidity: Math.round(currentJson.relative_humidity_2m),
        windSpeed: Math.round(currentJson.wind_speed_10m),
        windDirection: Math.round(currentJson.wind_direction_10m),
        pressure: Math.round(currentJson.surface_pressure),
        visibility: Math.max(1, Math.round((currentJson.visibility ?? 0) / 1000)),
        precipitation: Number((currentJson.precipitation ?? 0).toFixed(1)),
        isDay: Boolean(currentJson.is_day),
        sunrise: new Date(weatherJson.daily.sunrise[0]).getTime(),
        sunset: new Date(weatherJson.daily.sunset[0]).getTime(),
        lastUpdated: Date.now(),
      },
      hourly,
      daily,
      location,
      airQuality,
      uvIndex: weatherJson.daily.uv_index_max?.[0],
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw new Error('Failed to fetch weather data');
  }
}

export async function getFamousPlacesWeather(
  places: FamousPlace[] = FAMOUS_PLACES
): Promise<FamousPlaceWeather[]> {
  const cards = await Promise.all(
    places.map(async (place) => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lon}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,is_day&timezone=auto&forecast_days=1`,
          { cache: 'no-store' }
        );

        if (!response.ok) {
          throw new Error(`City weather error: ${response.status}`);
        }

        const json = await response.json();
        const info = getWeatherInfo(json.current.weather_code, Boolean(json.current.is_day));

        return {
          place,
          temperature: Math.round(json.current.temperature_2m),
          condition: info.condition,
          icon: info.icon,
          humidity: Math.round(json.current.relative_humidity_2m),
          windSpeed: Math.round(json.current.wind_speed_10m),
        };
      } catch (error) {
        console.warn(`Failed to load weather for ${place.name}:`, error);
        return {
          place,
          temperature: 0,
          condition: 'Unavailable',
          icon: '01d',
          humidity: 0,
          windSpeed: 0,
        };
      }
    })
  );

  return cards;
}

export function getCurrentLocation(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        reject(new Error('Unable to retrieve your location'));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
}

