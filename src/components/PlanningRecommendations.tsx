import React, { useState } from 'react';
import {
  Sparkles,
  Shirt,
  Activity,
  Car,
  SunMedium,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { WeatherData, WeatherRecommendation } from '../types';
import { generateWeatherRecommendations } from '../utils/recommendations';

interface PlanningRecommendationsProps {
  data: WeatherData;
}

type FilterCategory = 'all' | 'activity' | 'attire' | 'commute' | 'health';

export const PlanningRecommendations: React.FC<PlanningRecommendationsProps> = ({ data }) => {
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>('all');
  const recommendations = generateWeatherRecommendations(data);

  const filtered = categoryFilter === 'all'
    ? recommendations
    : recommendations.filter((r) => r.category === categoryFilter);

  const getStatusBadge = (status: WeatherRecommendation['status']) => {
    switch (status) {
      case 'optimal':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Optimal
          </span>
        );
      case 'moderate':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold">
            <Info className="w-3.5 h-3.5" />
            Moderate
          </span>
        );
      case 'caution':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            Caution
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            Warning
          </span>
        );
    }
  };

  const getCategoryIcon = (category: WeatherRecommendation['category']) => {
    switch (category) {
      case 'attire':
        return <Shirt className="w-5 h-5 text-sky-400" />;
      case 'activity':
        return <Activity className="w-5 h-5 text-emerald-400" />;
      case 'commute':
        return <Car className="w-5 h-5 text-amber-400" />;
      case 'health':
        return <SunMedium className="w-5 h-5 text-rose-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Weather Intelligence & Guidance</h3>
            <p className="text-xs text-slate-400">Automated daily planning, clothing & safety tips</p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-xs overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
              categoryFilter === 'all'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Guidance
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('attire')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
              categoryFilter === 'attire'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Attire & Gear
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('activity')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
              categoryFilter === 'activity'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Outdoor Sports
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('commute')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
              categoryFilter === 'commute'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Commute
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('health')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all shrink-0 ${
              categoryFilter === 'health'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            UV & Health
          </button>
        </div>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-700">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                    {item.category}
                  </span>
                </div>
                {getStatusBadge(item.status)}
              </div>

              <h4 className="text-sm font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
            </div>

            {/* Checklist items if available */}
            {item.details && item.details.length > 0 && (
              <div className="pt-3 border-t border-slate-700/50 space-y-1.5">
                {item.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
