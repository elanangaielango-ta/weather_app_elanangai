import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  LucideIcon,
  Snowflake,
  Wind
} from 'lucide-react';

export interface WeatherCodeInfo {
  description: string;
  shortLabel: string;
  icon: LucideIcon;
  bgGradient: string; // Tailwind gradient for header/background
  cardBg: string;     // Tailwind glass card style
  accentColor: string;
  isNightVariant?: boolean;
}

export const WMO_WEATHER_CODES: Record<number, WeatherCodeInfo> = {
  0: {
    description: 'Clear Sky',
    shortLabel: 'Clear',
    icon: Sun,
    bgGradient: 'from-amber-400/20 via-sky-400/20 to-blue-600/20',
    cardBg: 'bg-amber-500/10 border-amber-500/20',
    accentColor: 'text-amber-500',
  },
  1: {
    description: 'Mainly Clear',
    shortLabel: 'Mostly Clear',
    icon: CloudSun,
    bgGradient: 'from-sky-400/20 via-blue-500/20 to-indigo-600/20',
    cardBg: 'bg-sky-500/10 border-sky-500/20',
    accentColor: 'text-sky-400',
  },
  2: {
    description: 'Partly Cloudy',
    shortLabel: 'Partly Cloudy',
    icon: CloudSun,
    bgGradient: 'from-blue-400/20 via-slate-500/20 to-sky-700/20',
    cardBg: 'bg-blue-500/10 border-blue-500/20',
    accentColor: 'text-sky-400',
  },
  3: {
    description: 'Overcast',
    shortLabel: 'Overcast',
    icon: Cloud,
    bgGradient: 'from-slate-500/20 via-gray-600/20 to-slate-800/20',
    cardBg: 'bg-slate-500/10 border-slate-500/20',
    accentColor: 'text-slate-400',
  },
  45: {
    description: 'Foggy',
    shortLabel: 'Fog',
    icon: CloudFog,
    bgGradient: 'from-slate-400/20 via-zinc-500/20 to-slate-700/20',
    cardBg: 'bg-slate-400/10 border-slate-400/20',
    accentColor: 'text-slate-300',
  },
  48: {
    description: 'Depositing Rime Fog',
    shortLabel: 'Freezing Fog',
    icon: CloudFog,
    bgGradient: 'from-cyan-400/20 via-slate-600/20 to-blue-800/20',
    cardBg: 'bg-cyan-500/10 border-cyan-500/20',
    accentColor: 'text-cyan-300',
  },
  51: {
    description: 'Light Drizzle',
    shortLabel: 'Light Drizzle',
    icon: CloudDrizzle,
    bgGradient: 'from-cyan-500/20 via-sky-600/20 to-blue-700/20',
    cardBg: 'bg-cyan-500/10 border-cyan-500/20',
    accentColor: 'text-cyan-400',
  },
  53: {
    description: 'Moderate Drizzle',
    shortLabel: 'Drizzle',
    icon: CloudDrizzle,
    bgGradient: 'from-sky-500/20 via-teal-600/20 to-blue-800/20',
    cardBg: 'bg-teal-500/10 border-teal-500/20',
    accentColor: 'text-teal-400',
  },
  55: {
    description: 'Dense Drizzle',
    shortLabel: 'Heavy Drizzle',
    icon: CloudDrizzle,
    bgGradient: 'from-teal-600/20 via-blue-700/20 to-slate-800/20',
    cardBg: 'bg-teal-600/10 border-teal-600/20',
    accentColor: 'text-teal-300',
  },
  56: {
    description: 'Light Freezing Drizzle',
    shortLabel: 'Freezing Drizzle',
    icon: CloudDrizzle,
    bgGradient: 'from-blue-400/20 via-indigo-600/20 to-cyan-800/20',
    cardBg: 'bg-cyan-400/10 border-cyan-400/20',
    accentColor: 'text-cyan-300',
  },
  57: {
    description: 'Dense Freezing Drizzle',
    shortLabel: 'Freezing Drizzle',
    icon: CloudDrizzle,
    bgGradient: 'from-indigo-500/20 via-blue-700/20 to-slate-900/20',
    cardBg: 'bg-indigo-500/10 border-indigo-500/20',
    accentColor: 'text-indigo-300',
  },
  61: {
    description: 'Slight Rain',
    shortLabel: 'Light Rain',
    icon: CloudRain,
    bgGradient: 'from-sky-500/20 via-blue-600/20 to-indigo-800/20',
    cardBg: 'bg-sky-500/10 border-sky-500/20',
    accentColor: 'text-sky-400',
  },
  63: {
    description: 'Moderate Rain',
    shortLabel: 'Moderate Rain',
    icon: CloudRain,
    bgGradient: 'from-blue-600/20 via-sky-700/20 to-slate-800/20',
    cardBg: 'bg-blue-600/10 border-blue-600/20',
    accentColor: 'text-blue-400',
  },
  65: {
    description: 'Heavy Rain',
    shortLabel: 'Heavy Rain',
    icon: CloudRain,
    bgGradient: 'from-blue-700/20 via-indigo-800/20 to-slate-900/20',
    cardBg: 'bg-blue-700/10 border-blue-700/20',
    accentColor: 'text-blue-300',
  },
  66: {
    description: 'Light Freezing Rain',
    shortLabel: 'Freezing Rain',
    icon: CloudRain,
    bgGradient: 'from-cyan-500/20 via-blue-700/20 to-indigo-900/20',
    cardBg: 'bg-cyan-500/10 border-cyan-500/20',
    accentColor: 'text-cyan-300',
  },
  67: {
    description: 'Heavy Freezing Rain',
    shortLabel: 'Freezing Rain',
    icon: CloudRain,
    bgGradient: 'from-cyan-600/20 via-indigo-800/20 to-slate-900/20',
    cardBg: 'bg-cyan-600/10 border-cyan-600/20',
    accentColor: 'text-cyan-200',
  },
  71: {
    description: 'Slight Snow Fall',
    shortLabel: 'Light Snow',
    icon: CloudSnow,
    bgGradient: 'from-sky-300/20 via-indigo-400/20 to-blue-700/20',
    cardBg: 'bg-sky-300/10 border-sky-300/20',
    accentColor: 'text-sky-200',
  },
  73: {
    description: 'Moderate Snow Fall',
    shortLabel: 'Moderate Snow',
    icon: CloudSnow,
    bgGradient: 'from-indigo-300/20 via-sky-500/20 to-slate-800/20',
    cardBg: 'bg-indigo-300/10 border-indigo-300/20',
    accentColor: 'text-indigo-200',
  },
  75: {
    description: 'Heavy Snow Fall',
    shortLabel: 'Heavy Snow',
    icon: Snowflake,
    bgGradient: 'from-cyan-200/20 via-blue-500/20 to-indigo-900/20',
    cardBg: 'bg-cyan-200/10 border-cyan-200/20',
    accentColor: 'text-cyan-100',
  },
  77: {
    description: 'Snow Grains',
    shortLabel: 'Snow Grains',
    icon: Snowflake,
    bgGradient: 'from-sky-200/20 via-indigo-500/20 to-slate-800/20',
    cardBg: 'bg-sky-200/10 border-sky-200/20',
    accentColor: 'text-sky-200',
  },
  80: {
    description: 'Slight Rain Showers',
    shortLabel: 'Rain Showers',
    icon: CloudRain,
    bgGradient: 'from-sky-400/20 via-blue-600/20 to-indigo-800/20',
    cardBg: 'bg-sky-400/10 border-sky-400/20',
    accentColor: 'text-sky-400',
  },
  81: {
    description: 'Moderate Rain Showers',
    shortLabel: 'Showers',
    icon: CloudRain,
    bgGradient: 'from-blue-500/20 via-teal-700/20 to-slate-800/20',
    cardBg: 'bg-blue-500/10 border-blue-500/20',
    accentColor: 'text-blue-400',
  },
  82: {
    description: 'Violent Rain Showers',
    shortLabel: 'Torrential Rain',
    icon: CloudRain,
    bgGradient: 'from-blue-800/20 via-indigo-900/20 to-slate-950/20',
    cardBg: 'bg-blue-800/10 border-blue-800/20',
    accentColor: 'text-blue-300',
  },
  85: {
    description: 'Slight Snow Showers',
    shortLabel: 'Snow Showers',
    icon: CloudSnow,
    bgGradient: 'from-sky-300/20 via-indigo-500/20 to-slate-800/20',
    cardBg: 'bg-sky-300/10 border-sky-300/20',
    accentColor: 'text-sky-300',
  },
  86: {
    description: 'Heavy Snow Showers',
    shortLabel: 'Heavy Snow Showers',
    icon: Snowflake,
    bgGradient: 'from-indigo-400/20 via-cyan-600/20 to-slate-900/20',
    cardBg: 'bg-indigo-400/10 border-indigo-400/20',
    accentColor: 'text-indigo-200',
  },
  95: {
    description: 'Thunderstorm',
    shortLabel: 'Thunderstorm',
    icon: CloudLightning,
    bgGradient: 'from-purple-600/20 via-indigo-800/20 to-slate-900/20',
    cardBg: 'bg-purple-600/10 border-purple-600/20',
    accentColor: 'text-purple-400',
  },
  96: {
    description: 'Thunderstorm with Slight Hail',
    shortLabel: 'Thunderstorm & Hail',
    icon: CloudLightning,
    bgGradient: 'from-violet-700/20 via-indigo-900/20 to-slate-950/20',
    cardBg: 'bg-violet-700/10 border-violet-700/20',
    accentColor: 'text-violet-300',
  },
  99: {
    description: 'Thunderstorm with Heavy Hail',
    shortLabel: 'Severe Thunderstorm',
    icon: CloudLightning,
    bgGradient: 'from-purple-800/20 via-fuchsia-950/20 to-slate-950/20',
    cardBg: 'bg-purple-800/10 border-purple-800/20',
    accentColor: 'text-purple-300',
  },
};

export function getWeatherCodeInfo(code: number, isDay = true): WeatherCodeInfo {
  const info = WMO_WEATHER_CODES[code] || {
    description: 'Unknown Weather',
    shortLabel: 'Unknown',
    icon: Cloud,
    bgGradient: 'from-slate-500/20 via-slate-600/20 to-slate-800/20',
    cardBg: 'bg-slate-500/10 border-slate-500/20',
    accentColor: 'text-slate-400',
  };

  // If night time, tweak clear/mostly clear background gradients to dark night sky
  if (!isDay && (code === 0 || code === 1 || code === 2)) {
    return {
      ...info,
      bgGradient: 'from-indigo-950/40 via-slate-900/40 to-blue-950/40',
      cardBg: 'bg-indigo-950/20 border-indigo-800/30',
      accentColor: 'text-indigo-300',
      isNightVariant: true,
    };
  }

  return info;
}

export function formatWindDirection(degree: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degree / 22.5) % 16;
  return directions[index];
}

export function cToF(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function formatTemp(tempInC: number, unit: 'C' | 'F'): string {
  if (unit === 'F') {
    return `${cToF(tempInC)}°F`;
  }
  return `${Math.round(tempInC)}°C`;
}

export function formatSpeed(kmh: number, unit: 'kmh' | 'mph'): string {
  if (unit === 'mph') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}
