import React from 'react';
import {
  Wind,
  Droplets,
  Sun,
  Gauge,
  Eye,
  Cloud,
  Sunrise,
  Sunset,
  ShieldAlert,
  Compass,
} from 'lucide-react';
import { WeatherData, TemperatureUnit, SpeedUnit } from '../types';
import { formatSpeed, formatWindDirection, formatTemp } from '../utils/weatherCodes';

interface WeatherMetricsGridProps {
  data: WeatherData;
  unit: TemperatureUnit;
  speedUnit?: SpeedUnit;
}

export const WeatherMetricsGrid: React.FC<WeatherMetricsGridProps> = ({
  data,
  unit,
  speedUnit = 'kmh' as SpeedUnit,
}) => {
  const { current, daily } = data;
  const today = daily[0] || {};

  // UV Index categorization
  const uvMax = today.uvIndexMax ?? 0;
  let uvLabel = 'Low';
  let uvColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  if (uvMax >= 11) {
    uvLabel = 'Extreme';
    uvColor = 'text-purple-400 bg-purple-500/10 border-purple-500/20';
  } else if (uvMax >= 8) {
    uvLabel = 'Very High';
    uvColor = 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  } else if (uvMax >= 6) {
    uvLabel = 'High';
    uvColor = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  } else if (uvMax >= 3) {
    uvLabel = 'Moderate';
    uvColor = 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
  }

  // Humidity status
  const hum = current.relativeHumidity;
  let humDesc = 'Comfortable moisture level';
  if (hum > 80) humDesc = 'Very Humid / Muggy';
  else if (hum > 60) humDesc = 'Moderately Humid';
  else if (hum < 30) humDesc = 'Dry Air';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* 1. UV Index Card */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Sun className="w-4 h-4 text-amber-400" />
            <span>UV Index Max</span>
          </div>
          <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${uvColor}`}>
            {uvLabel}
          </span>
        </div>

        <div>
          <div className="text-3xl font-extrabold font-mono text-white">
            {uvMax.toFixed(1)}
          </div>
          {/* UV Spectrum Meter */}
          <div className="w-full h-2 rounded-full bg-slate-800 mt-2 overflow-hidden relative">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-yellow-400 via-amber-500 to-rose-600"
              style={{ width: `${Math.min(100, (uvMax / 12) * 100)}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-400">
          {uvMax >= 6
            ? 'Sun protection required during peak afternoon hours.'
            : 'Minimal risk of sun harm under standard conditions.'}
        </p>
      </div>

      {/* 2. Wind & Gusts */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Wind className="w-4 h-4 text-sky-400" />
            <span>Wind & Gusts</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-sky-400 font-medium">
            <Compass className="w-3.5 h-3.5" />
            <span>{formatWindDirection(current.windDirection)}</span>
          </div>
        </div>

        <div>
          <div className="text-3xl font-extrabold font-mono text-white">
            {formatSpeed(current.windSpeed, speedUnit)}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Max Gusts: <strong className="text-slate-200">{formatSpeed(current.windGusts, speedUnit)}</strong>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          {current.windSpeed > 30
            ? 'Breezy to gusty winds present.'
            : 'Gentle air movement across the area.'}
        </p>
      </div>

      {/* 3. Humidity & Moisture */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Droplets className="w-4 h-4 text-teal-400" />
            <span>Relative Humidity</span>
          </div>
        </div>

        <div>
          <div className="text-3xl font-extrabold font-mono text-white">
            {current.relativeHumidity}%
          </div>
          {/* Humidity Bar */}
          <div className="w-full h-2 rounded-full bg-slate-800 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-400"
              style={{ width: `${current.relativeHumidity}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-400">{humDesc}</p>
      </div>

      {/* 4. Pressure & Air Density */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Gauge className="w-4 h-4 text-amber-400" />
            <span>Atmospheric Pressure</span>
          </div>
        </div>

        <div>
          <div className="text-3xl font-extrabold font-mono text-white">
            {Math.round(current.pressure)} <span className="text-sm font-sans font-normal text-slate-400">hPa</span>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          {current.pressure > 1015
            ? 'High pressure associated with stable skies.'
            : 'Low pressure system — possible weather changes.'}
        </p>
      </div>

      {/* 5. Cloud Cover */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Cloud className="w-4 h-4 text-slate-300" />
            <span>Cloud Coverage</span>
          </div>
        </div>

        <div>
          <div className="text-3xl font-extrabold font-mono text-white">
            {current.cloudCover}%
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-slate-400"
              style={{ width: `${current.cloudCover}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-400">
          {current.cloudCover > 80
            ? 'Overcast cloud blanket.'
            : current.cloudCover > 30
            ? 'Scattered clouds.'
            : 'Clear open sky view.'}
        </p>
      </div>

      {/* 6. Sunrise & Sunset */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
            <Sunrise className="w-4 h-4 text-amber-400" />
            <span>Sun Schedule</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-2.5 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-2">
            <Sunrise className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block">Sunrise</span>
              <span className="text-xs font-bold text-white font-mono">{today.sunrise}</span>
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-2">
            <Sunset className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block">Sunset</span>
              <span className="text-xs font-bold text-white font-mono">{today.sunset}</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400">Daylight hours updated for local timezone.</p>
      </div>
    </div>
  );
};
