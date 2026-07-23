export type TemperatureUnit = 'C' | 'F';
export type SpeedUnit = 'kmh' | 'mph';
export type DistanceUnit = 'km' | 'mi';

export interface GeoLocationResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  country?: string;
  admin1?: string; // State/Region
  timezone?: string;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  isDay: boolean;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  relativeHumidity: number;
  precipitation: number;
  pressure: number;
  cloudCover: number;
}

export interface HourlyForecastItem {
  time: string;
  timestamp: number; // ms
  formattedTime: string;
  temperature: number;
  apparentTemperature: number;
  relativeHumidity: number;
  dewPoint: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  pressure: number;
  cloudCover: number;
  visibility: number;
  windSpeed: number;
  windDirection: number;
  uvIndex: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string; // YYYY-MM-DD
  dayName: string; // Mon, Tue, etc.
  formattedDate: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  apparentTempMax: number;
  apparentTempMin: number;
  sunrise: string;
  sunset: string;
  uvIndexMax: number;
  precipitationSum: number;
  precipitationProbabilityMax: number;
  windSpeedMax: number;
  windGustsMax: number;
  windDirectionDominant: number;
}

export interface WeatherData {
  location: GeoLocationResult;
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  timezone: string;
  elevation?: number;
  updatedAt: Date;
}

export interface WeatherRecommendation {
  id: string;
  category: 'activity' | 'attire' | 'commute' | 'health';
  title: string;
  description: string;
  status: 'optimal' | 'moderate' | 'caution' | 'warning';
  icon: string;
  details?: string[];
}
