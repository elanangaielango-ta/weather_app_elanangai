import React from 'react';
import { MapPin, Star, Trash2 } from 'lucide-react';
import { GeoLocationResult } from '../types';

export const POPULAR_CITIES: GeoLocationResult[] = [
  { id: 1850147, name: 'Tokyo', latitude: 35.6762, longitude: 139.6503, country: 'Japan' },
  { id: 2643743, name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'United Kingdom' },
  { id: 5128581, name: 'New York', latitude: 40.7128, longitude: -74.006, country: 'United States' },
  { id: 2988507, name: 'Paris', latitude: 48.8566, longitude: 2.3522, country: 'France' },
  { id: 2147714, name: 'Sydney', latitude: -33.8688, longitude: 151.2093, country: 'Australia' },
  { id: 292223, name: 'Dubai', latitude: 25.2048, longitude: 55.2708, country: 'United Arab Emirates' },
  { id: 1880252, name: 'Singapore', latitude: 1.3521, longitude: 103.8198, country: 'Singapore' },
];

interface FavoriteCitiesBarProps {
  currentCity?: GeoLocationResult;
  favorites: GeoLocationResult[];
  onSelectCity: (city: GeoLocationResult) => void;
  onRemoveFavorite: (city: GeoLocationResult) => void;
}

export const FavoriteCitiesBar: React.FC<FavoriteCitiesBarProps> = ({
  currentCity,
  favorites,
  onSelectCity,
  onRemoveFavorite,
}) => {
  // Combine favorites and popular cities without duplicates
  const allCities = [...favorites];
  POPULAR_CITIES.forEach((pop) => {
    if (!allCities.some((c) => c.name.toLowerCase() === pop.name.toLowerCase())) {
      allCities.push(pop);
    }
  });

  return (
    <div className="flex items-center gap-2 overflow-x-auto py-3 px-4 sm:px-6 max-w-7xl mx-auto scrollbar-none no-scrollbar">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 shrink-0 mr-1">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
        <span>Quick Select:</span>
      </div>

      {allCities.map((city) => {
        const isCurrent =
          currentCity &&
          (currentCity.id === city.id ||
            currentCity.name.toLowerCase() === city.name.toLowerCase());
        const isFav = favorites.some(
          (f) => f.name.toLowerCase() === city.name.toLowerCase()
        );

        return (
          <div key={`${city.id}-${city.name}`} className="group relative shrink-0">
            <button
              type="button"
              onClick={() => onSelectCity(city)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all border ${
                isCurrent
                  ? 'bg-sky-500 text-white border-sky-400 shadow-lg shadow-sky-500/20 font-semibold'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border-slate-700/60'
              }`}
            >
              <MapPin className="w-3 h-3 opacity-70" />
              <span>{city.name}</span>
              {isFav && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
            </button>

            {isFav && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(city);
                }}
                title="Remove bookmark"
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
