import { GeoLocationResult, WeatherData, HourlyForecastItem, DailyForecastItem } from '../types';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCities(query: string): Promise<GeoLocationResult[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) {
    return [];
  }

  try {
    const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=8&language=en&format=json`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geocoding failed with status: ${response.status}`);
    }

    const data = await response.json();
    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map((item: any) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      elevation: item.elevation,
      feature_code: item.feature_code,
      country_code: item.country_code,
      country: item.country || item.country_code,
      admin1: item.admin1,
      timezone: item.timezone,
    }));
  } catch (error) {
    console.error('Error fetching city search:', error);
    throw new Error('Failed to search locations. Please check your internet connection.');
  }
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<GeoLocationResult> {
  try {
    // Try BigDataCloud free client-side reverse geocoding first
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
    const response = await fetch(url);
    
    if (response.ok) {
      const data = await response.json();
      const city = data.city || data.locality || data.principalSubdivision || 'Your Location';
      const country = data.countryName || data.countryCode || '';
      
      return {
        id: Math.round(latitude * 1000 + longitude),
        name: city,
        latitude,
        longitude,
        country,
        admin1: data.principalSubdivision,
      };
    }
  } catch (e) {
    console.warn('Reverse geocode client failed, using fallback:', e);
  }

  return {
    id: 99999,
    name: `Location (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`,
    latitude,
    longitude,
    country: '',
  };
}

export async function fetchWeatherData(
  latitude: number,
  longitude: number,
  customLocation?: GeoLocationResult
): Promise<WeatherData> {
  try {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      hourly: 'temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,pressure_msl,surface_pressure,cloud_cover,visibility,wind_speed_10m,wind_direction_10m,uv_index',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_hours,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant',
      timezone: 'auto',
    });

    const url = `${FORECAST_BASE_URL}?${params.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Open-Meteo API returned error status ${response.status}`);
    }

    const raw = await response.json();

    let locationObj: GeoLocationResult;
    if (customLocation) {
      locationObj = customLocation;
    } else {
      locationObj = await reverseGeocode(latitude, longitude);
    }

    // Process current weather
    const current = {
      time: raw.current?.time || new Date().toISOString(),
      temperature: raw.current?.temperature_2m ?? 0,
      apparentTemperature: raw.current?.apparent_temperature ?? raw.current?.temperature_2m ?? 0,
      weatherCode: raw.current?.weather_code ?? 0,
      isDay: Boolean(raw.current?.is_day ?? 1),
      windSpeed: raw.current?.wind_speed_10m ?? 0,
      windDirection: raw.current?.wind_direction_10m ?? 0,
      windGusts: raw.current?.wind_gusts_10m ?? raw.current?.wind_speed_10m ?? 0,
      relativeHumidity: raw.current?.relative_humidity_2m ?? 0,
      precipitation: raw.current?.precipitation ?? 0,
      pressure: raw.current?.pressure_msl ?? raw.current?.surface_pressure ?? 1013,
      cloudCover: raw.current?.cloud_cover ?? 0,
    };

    // Process hourly items (take next 24-36 hours starting from current hour)
    const rawHourly = raw.hourly || {};
    const times: string[] = rawHourly.time || [];
    const hourlyItems: HourlyForecastItem[] = [];

    const nowIso = new Date().toISOString().substring(0, 13); // YYYY-MM-THH
    let startIndex = times.findIndex((t: string) => t.startsWith(nowIso));
    if (startIndex === -1) startIndex = 0;

    const endIndex = Math.min(times.length, startIndex + 36);

    for (let i = startIndex; i < endIndex; i++) {
      const tStr = times[i];
      const dObj = new Date(tStr);
      const isDayHour = raw.daily?.sunrise?.[0] ? (
        tStr >= (raw.daily.sunrise[0] || '') && tStr <= (raw.daily.sunset[0] || '')
      ) : true;

      hourlyItems.push({
        time: tStr,
        timestamp: dObj.getTime(),
        formattedTime: dObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        temperature: rawHourly.temperature_2m?.[i] ?? 0,
        apparentTemperature: rawHourly.apparent_temperature?.[i] ?? 0,
        relativeHumidity: rawHourly.relative_humidity_2m?.[i] ?? 0,
        dewPoint: rawHourly.dew_point_2m?.[i] ?? 0,
        precipitationProbability: rawHourly.precipitation_probability?.[i] ?? 0,
        precipitation: rawHourly.precipitation?.[i] ?? 0,
        weatherCode: rawHourly.weather_code?.[i] ?? 0,
        pressure: rawHourly.pressure_msl?.[i] ?? 1013,
        cloudCover: rawHourly.cloud_cover?.[i] ?? 0,
        visibility: (rawHourly.visibility?.[i] ?? 10000) / 1000, // convert m to km
        windSpeed: rawHourly.wind_speed_10m?.[i] ?? 0,
        windDirection: rawHourly.wind_direction_10m?.[i] ?? 0,
        uvIndex: rawHourly.uv_index?.[i] ?? 0,
        isDay: isDayHour,
      });
    }

    // Process daily items (7-day forecast)
    const rawDaily = raw.daily || {};
    const dailyDates: string[] = rawDaily.time || [];
    const dailyItems: DailyForecastItem[] = [];

    for (let i = 0; i < Math.min(dailyDates.length, 7); i++) {
      const dateStr = dailyDates[i];
      const dObj = new Date(dateStr + 'T00:00:00');
      const isToday = i === 0;

      dailyItems.push({
        date: dateStr,
        dayName: isToday ? 'Today' : dObj.toLocaleDateString('en-US', { weekday: 'short' }),
        formattedDate: dObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        weatherCode: rawDaily.weather_code?.[i] ?? 0,
        tempMax: rawDaily.temperature_2m_max?.[i] ?? 0,
        tempMin: rawDaily.temperature_2m_min?.[i] ?? 0,
        apparentTempMax: rawDaily.apparent_temperature_max?.[i] ?? 0,
        apparentTempMin: rawDaily.apparent_temperature_min?.[i] ?? 0,
        sunrise: rawDaily.sunrise?.[i]
          ? new Date(rawDaily.sunrise[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : '06:00 AM',
        sunset: rawDaily.sunset?.[i]
          ? new Date(rawDaily.sunset[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : '06:00 PM',
        uvIndexMax: rawDaily.uv_index_max?.[i] ?? 0,
        precipitationSum: rawDaily.precipitation_sum?.[i] ?? 0,
        precipitationProbabilityMax: rawDaily.precipitation_probability_max?.[i] ?? 0,
        windSpeedMax: rawDaily.wind_speed_10m_max?.[i] ?? 0,
        windGustsMax: rawDaily.wind_gusts_10m_max?.[i] ?? 0,
        windDirectionDominant: rawDaily.wind_direction_10m_dominant?.[i] ?? 0,
      });
    }

    return {
      location: locationObj,
      current,
      hourly: hourlyItems,
      daily: dailyItems,
      timezone: raw.timezone || 'UTC',
      elevation: raw.elevation,
      updatedAt: new Date(),
    };
  } catch (error) {
    console.error('Error in fetchWeatherData:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Unable to fetch weather data for this location.'
    );
  }
}
