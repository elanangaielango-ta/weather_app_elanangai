import React from 'react';
import { Calendar, Droplets, Sun, Wind, CloudRain } from 'lucide-react';
import { DailyForecastItem, TemperatureUnit, SpeedUnit } from '../types';
import { getWeatherCodeInfo, formatTemp, formatSpeed } from '../utils/weatherCodes';

interface SevenDayForecastProps {
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
  speedUnit?: SpeedUnit;
}

export const SevenDayForecast: React.FC<SevenDayForecastProps> = ({
  daily,
  unit,
  speedUnit = 'kmh' as SpeedUnit,
}) => {
  // Compute week's global min and max for temperature bar scaling
  const allMin = Math.min(...daily.map((d) => d.tempMin));
  const allMax = Math.max(...daily.map((d) => d.tempMax));
  const tempSpan = Math.max(1, allMax - allMin);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">7-Day Weather Forecast</h3>
            <p className="text-xs text-slate-400">Extended weekly outlook & temperatures</p>
          </div>
        </div>
      </div>

      {/* 7-Day List */}
      <div className="divide-y divide-slate-800/80">
        {daily.map((day, idx) => {
          const codeInfo = getWeatherCodeInfo(day.weatherCode, true);
          const Icon = codeInfo.icon;

          // Calculate temperature range percentage for visual bar
          const leftPercent = Math.max(0, ((day.tempMin - allMin) / tempSpan) * 100);
          const widthPercent = Math.max(10, ((day.tempMax - day.tempMin) / tempSpan) * 100);

          return (
            <div
              key={day.date}
              className="py-3.5 px-2 hover:bg-slate-800/40 rounded-2xl transition-colors grid grid-cols-12 items-center gap-2 text-sm"
            >
              {/* Day & Date */}
              <div className="col-span-4 sm:col-span-3 flex flex-col">
                <span className="font-bold text-slate-100">
                  {idx === 0 ? 'Today' : day.dayName}
                </span>
                <span className="text-xs text-slate-400">{day.formattedDate}</span>
              </div>

              {/* Weather Condition Icon & Description */}
              <div className="col-span-4 sm:col-span-4 flex items-center gap-2.5">
                <div className="p-1.5 rounded-xl bg-white/5 shrink-0">
                  <Icon className={`w-6 h-6 ${codeInfo.accentColor}`} />
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-xs font-semibold text-slate-200 truncate">
                    {codeInfo.shortLabel}
                  </span>
                  {day.precipitationProbabilityMax > 20 && (
                    <span className="text-[11px] text-sky-400 flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      {day.precipitationProbabilityMax}%
                    </span>
                  )}
                </div>
              </div>

              {/* Temperature Min / Max Bar */}
              <div className="col-span-4 sm:col-span-5 flex items-center justify-end sm:justify-between gap-3">
                <span className="text-xs font-mono font-medium text-slate-400 text-right w-10">
                  {formatTemp(day.tempMin, unit)}
                </span>

                {/* Visual Bar Gauge (Visible on sm screens) */}
                <div className="hidden sm:block flex-1 h-2 bg-slate-800 rounded-full overflow-hidden relative">
                  <div
                    className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`,
                    }}
                  />
                </div>

                <span className="text-xs font-mono font-bold text-white w-10">
                  {formatTemp(day.tempMax, unit)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
