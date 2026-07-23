import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, CloudRain, Wind, Thermometer } from 'lucide-react';
import { HourlyForecastItem, DailyForecastItem, TemperatureUnit, SpeedUnit } from '../types';
import { cToF } from '../utils/weatherCodes';

interface InteractiveChartProps {
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
  speedUnit?: SpeedUnit;
}

type ChartTab = 'temp24' | 'precip24' | 'temp7d' | 'windUv';

export const InteractiveChart: React.FC<InteractiveChartProps> = ({
  hourly,
  daily,
  unit,
  speedUnit = 'kmh' as SpeedUnit,
}) => {
  const [activeTab, setActiveTab] = useState<ChartTab>('temp24');

  // Format 24h temperature data
  const hourlyChartData = hourly.slice(0, 24).map((h) => ({
    time: h.formattedTime,
    temp: unit === 'F' ? cToF(h.temperature) : Math.round(h.temperature),
    feelsLike: unit === 'F' ? cToF(h.apparentTemperature) : Math.round(h.apparentTemperature),
    rainProb: h.precipitationProbability,
    rainMm: h.precipitation,
    wind: Math.round(h.windSpeed),
    uv: h.uvIndex,
  }));

  // Format 7-day temperature data
  const dailyChartData = daily.map((d) => ({
    day: d.dayName,
    date: d.formattedDate,
    maxTemp: unit === 'F' ? cToF(d.tempMax) : Math.round(d.tempMax),
    minTemp: unit === 'F' ? cToF(d.tempMin) : Math.round(d.tempMin),
    rainProb: d.precipitationProbabilityMax,
    rainSum: d.precipitationSum,
  }));

  const unitLabel = unit === 'F' ? '°F' : '°C';

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-5">
      {/* Chart Header & Tab Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Weather Analytics & Trends</h3>
            <p className="text-xs text-slate-400">Interactive visual weather metrics over time</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-xs overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('temp24')}
            className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all shrink-0 ${
              activeTab === 'temp24'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>24h Temp</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('precip24')}
            className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all shrink-0 ${
              activeTab === 'precip24'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rain Chance</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('temp7d')}
            className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all shrink-0 ${
              activeTab === 'temp7d'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>7-Day High/Low</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('windUv')}
            className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all shrink-0 ${
              activeTab === 'windUv'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind & UV</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'temp24' ? (
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit={unitLabel} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                name={`Temperature (${unitLabel})`}
                stroke="#38bdf8"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#tempGradient)"
              />
            </AreaChart>
          ) : activeTab === 'precip24' ? (
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rainGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit="%" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="rainProb"
                name="Rain Probability (%)"
                stroke="#60a5fa"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#rainGradient)"
              />
            </AreaChart>
          ) : activeTab === 'temp7d' ? (
            <LineChart data={dailyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit={unitLabel} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="maxTemp"
                name={`High Temp (${unitLabel})`}
                stroke="#f43f5e"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="minTemp"
                name={`Low Temp (${unitLabel})`}
                stroke="#38bdf8"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          ) : (
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="wind"
                name="Wind Speed (km/h)"
                stroke="#f59e0b"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#windGradient)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
