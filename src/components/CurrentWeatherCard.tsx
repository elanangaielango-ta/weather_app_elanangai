import React from 'react';
import {
  MapPin,
  Clock,
  Wind,
  Droplets,
  CloudRain,
  Gauge,
  Thermometer,
  ArrowUp,
  ArrowDown,
  Sun,
  Eye,
} from 'lucide-react';
import { WeatherData, TemperatureUnit, SpeedUnit } from '../types';
import {
  getWeatherCodeInfo,
  formatTemp,
  formatSpeed,
  formatWindDirection,
} from '../utils/weatherCodes';

interface CurrentWeatherCardProps {
  data: WeatherData;
  unit: TemperatureUnit;
  speedUnit?: SpeedUnit;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  data,
  unit,
  speedUnit = 'kmh' as SpeedUnit,
}) => {
  const { location, current, daily, updatedAt } = data;
  const today = daily[0] || {};
  const codeInfo = getWeatherCodeInfo(current.weatherCode, current.isDay);
  const Icon = codeInfo.icon;

  const formattedTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${codeInfo.bgGradient} border border-slate-700/60 shadow-2xl backdrop-blur-xl text-white transition-all`}
    >
      {/* Background ambient glow shapes */}
      <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        {/* Left Column: Location, Temp & Main Icon */}
        <div className="space-y-4">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/40 border border-slate-700/60 backdrop-blur-md text-xs font-medium text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-semibold text-white">{location.name}</span>
            {location.admin1 && <span className="text-slate-300">{location.admin1},</span>}
            {location.country && <span className="text-slate-400">{location.country}</span>}
          </div>

          {/* Temperature & Condition Icon */}
          <div className="flex items-center gap-6">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md shadow-inner">
              <Icon className={`w-16 h-16 sm:w-20 sm:h-20 ${codeInfo.accentColor} drop-shadow-lg animate-pulse-slow`} />
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-7xl font-extrabold tracking-tight font-mono text-white">
                  {formatTemp(current.temperature, unit)}
                </span>
              </div>
              <p className="text-xl font-semibold text-sky-100 capitalize mt-1">
                {codeInfo.description}
              </p>
            </div>
          </div>

          {/* Today's High / Low & Feels Like */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-3 py-1 rounded-xl border border-white/5">
              <Thermometer className="w-4 h-4 text-sky-400" />
              <span>Feels like <strong className="text-white">{formatTemp(current.apparentTemperature, unit)}</strong></span>
            </div>

            {today.tempMax !== undefined && today.tempMin !== undefined && (
              <div className="flex items-center gap-3 bg-slate-900/30 px-3 py-1 rounded-xl border border-white/5">
                <span className="flex items-center text-amber-400 font-mono">
                  <ArrowUp className="w-3.5 h-3.5 mr-0.5" />
                  {formatTemp(today.tempMax, unit)}
                </span>
                <span className="text-slate-600">|</span>
                <span className="flex items-center text-sky-300 font-mono">
                  <ArrowDown className="w-3.5 h-3.5 mr-0.5" />
                  {formatTemp(today.tempMin, unit)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Quick Weather Metrics List */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-3 min-w-[280px]">
          {/* Wind */}
          <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
              <Wind className="w-4 h-4 text-sky-400" />
              <span>Wind Speed</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {formatSpeed(current.windSpeed, speedUnit)}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Direction: {formatWindDirection(current.windDirection)} ({current.windDirection}°)
            </div>
          </div>

          {/* Humidity */}
          <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
              <Droplets className="w-4 h-4 text-sky-400" />
              <span>Humidity</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {current.relativeHumidity}%
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {current.relativeHumidity > 70 ? 'High Moisture' : 'Comfortable'}
            </div>
          </div>

          {/* Precipitation */}
          <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
              <CloudRain className="w-4 h-4 text-blue-400" />
              <span>Precipitation</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {current.precipitation.toFixed(1)} mm
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Max prob: {today.precipitationProbabilityMax ?? 0}%
            </div>
          </div>

          {/* Pressure */}
          <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
              <Gauge className="w-4 h-4 text-amber-400" />
              <span>Pressure</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {Math.round(current.pressure)} hPa
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {current.pressure >= 1013 ? 'High Pressure' : 'Low Pressure'}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Timestamp */}
      <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-sky-400" />
          <span>Local Time: {formattedTime}</span>
        </div>
        <div>
          Updated: {updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>
    </div>
  );
};
