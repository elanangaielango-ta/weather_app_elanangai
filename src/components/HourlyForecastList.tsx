import React, { useState } from 'react';
import { Clock, Droplets, Wind, Sun, ChevronRight, ChevronLeft } from 'lucide-react';
import { HourlyForecastItem, TemperatureUnit, SpeedUnit } from '../types';
import { getWeatherCodeInfo, formatTemp, formatSpeed } from '../utils/weatherCodes';

interface HourlyForecastListProps {
  hourly: HourlyForecastItem[];
  unit: TemperatureUnit;
  speedUnit?: SpeedUnit;
}

export const HourlyForecastList: React.FC<HourlyForecastListProps> = ({
  hourly,
  unit,
  speedUnit = 'kmh' as SpeedUnit,
}) => {
  const [selectedHour, setSelectedHour] = useState<HourlyForecastItem | null>(hourly[0] || null);

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Hourly Outlook</h3>
            <p className="text-xs text-slate-400">Next 24 hours forecast breakdown</p>
          </div>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hourly Timeline Horizontal Scroll */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar snap-x"
      >
        {hourly.map((item, idx) => {
          const codeInfo = getWeatherCodeInfo(item.weatherCode, item.isDay);
          const Icon = codeInfo.icon;
          const isSelected = selectedHour?.timestamp === item.timestamp;

          return (
            <button
              key={`${item.time}-${idx}`}
              type="button"
              onClick={() => setSelectedHour(item)}
              className={`snap-start shrink-0 w-28 p-3.5 rounded-2xl border transition-all flex flex-col items-center justify-between gap-2.5 text-center ${
                isSelected
                  ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/10 scale-[1.02]'
                  : 'bg-slate-800/50 hover:bg-slate-800 border-slate-700/60 text-slate-300 hover:text-white'
              }`}
            >
              <span className="text-xs font-semibold text-slate-300">
                {idx === 0 ? 'Now' : item.formattedTime}
              </span>

              <div className="p-2 rounded-xl bg-white/5">
                <Icon className={`w-7 h-7 ${codeInfo.accentColor}`} />
              </div>

              <span className="text-lg font-bold font-mono text-white">
                {formatTemp(item.temperature, unit)}
              </span>

              {/* Rain Chance */}
              <div className="flex items-center gap-1 text-[11px] font-medium text-sky-400">
                <Droplets className="w-3 h-3" />
                <span>{item.precipitationProbability}%</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Hour Detail Card */}
      {selectedHour && (
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fadeIn">
          <div>
            <span className="text-slate-400 block mb-0.5">Selected Time</span>
            <span className="font-bold text-white text-sm">{selectedHour.formattedTime}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Condition</span>
            <span className="font-semibold text-sky-300">
              {getWeatherCodeInfo(selectedHour.weatherCode, selectedHour.isDay).description}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Precipitation</span>
            <span className="font-semibold text-white">
              {selectedHour.precipitation.toFixed(1)} mm ({selectedHour.precipitationProbability}%)
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Wind & UV</span>
            <span className="font-semibold text-white">
              {formatSpeed(selectedHour.windSpeed, speedUnit)} | UV: {selectedHour.uvIndex}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
