import React from 'react';
import { AlertCircle, RefreshCw, MapPin } from 'lucide-react';
import { POPULAR_CITIES } from './FavoriteCitiesBar';
import { GeoLocationResult } from '../types';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6 animate-pulse">
      {/* Current Weather Card Skeleton */}
      <div className="h-72 rounded-3xl bg-slate-800/80 border border-slate-700/60 p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <div className="w-48 h-6 bg-slate-700 rounded-full" />
            <div className="w-32 h-16 bg-slate-700 rounded-2xl" />
          </div>
          <div className="w-20 h-20 bg-slate-700 rounded-2xl" />
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div className="h-12 bg-slate-700 rounded-xl" />
          <div className="h-12 bg-slate-700 rounded-xl" />
          <div className="h-12 bg-slate-700 rounded-xl" />
          <div className="h-12 bg-slate-700 rounded-xl" />
        </div>
      </div>

      {/* Hourly Timeline Skeleton */}
      <div className="h-44 rounded-3xl bg-slate-800/80 border border-slate-700/60 p-6 flex items-center gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-28 h-32 bg-slate-700/80 rounded-2xl shrink-0" />
        ))}
      </div>

      {/* Metrics Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-36 bg-slate-800/80 border border-slate-700/60 rounded-3xl p-5" />
        ))}
      </div>
    </div>
  );
};

interface ErrorDisplayProps {
  message: string;
  onRetry: () => void;
  onSelectCity: (city: GeoLocationResult) => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  message,
  onRetry,
  onSelectCity,
}) => {
  return (
    <div className="max-w-2xl mx-auto my-12 px-4 text-center space-y-6">
      <div className="p-8 rounded-3xl bg-slate-900/90 border border-rose-500/30 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white">Weather Data Unavailable</h3>
          <p className="text-sm text-slate-300">{message}</p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-lg shadow-sky-500/20 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        </div>
      </div>

      {/* Suggested Popular Cities Fallback */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Or choose from popular world cities:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>{city.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
