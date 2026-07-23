import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  RefreshCw,
  Bookmark,
  BookmarkCheck,
  Compass,
  X,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { GeoLocationResult, TemperatureUnit } from '../types';
import { searchCities } from '../services/weatherApi';

interface NavbarProps {
  currentLocation?: GeoLocationResult;
  onSelectLocation: (loc: GeoLocationResult) => void;
  onUseCurrentLocation: () => void;
  isLoadingLocation: boolean;
  unit: TemperatureUnit;
  onToggleUnit: (unit: TemperatureUnit) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  favorites: GeoLocationResult[];
  onToggleFavorite: (loc: GeoLocationResult) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLocation,
  onSelectLocation,
  onUseCurrentLocation,
  isLoadingLocation,
  unit,
  onToggleUnit,
  onRefresh,
  isRefreshing,
  favorites,
  onToggleFavorite,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocationResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Debounced search logic
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchError(null);
      try {
        const results = await searchCities(searchQuery);
        setSuggestions(results);
        setShowDropdown(true);
      } catch (err) {
        setSearchError('Search failed. Please try again.');
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside listener to dismiss dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city: GeoLocationResult) => {
    onSelectLocation(city);
    setSearchQuery('');
    setShowDropdown(false);
  };

  const isCurrentFavorite = currentLocation
    ? favorites.some((f) => f.id === currentLocation.id || (f.name === currentLocation.name && f.country === currentLocation.country))
    : false;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-sky-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-200 to-blue-400">
              Weather Intelligence
            </span>
            <span className="hidden md:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Open-Meteo
            </span>
          </div>
        </div>

        {/* Search Bar with Autocomplete */}
        <div ref={searchRef} className="relative flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => {
                if (suggestions.length > 0) setShowDropdown(true);
              }}
              placeholder="Search city (e.g., Tokyo, London, Paris)..."
              className="w-full pl-10 pr-10 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
            />
            {isSearching ? (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-400 animate-spin" />
            ) : searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSuggestions([]);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            ) : null}
          </div>

          {/* Autocomplete Dropdown */}
          {showDropdown && (suggestions.length > 0 || searchError) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-800/60 max-h-72 overflow-y-auto">
              {searchError ? (
                <div className="p-3 text-xs text-rose-400">{searchError}</div>
              ) : (
                suggestions.map((city) => (
                  <button
                    key={`${city.id}-${city.name}`}
                    type="button"
                    onClick={() => handleSelect(city)}
                    className="w-full text-left px-4 py-2.5 hover:bg-slate-800/80 flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
                      <div>
                        <span className="font-medium text-sm text-slate-100">{city.name}</span>
                        {city.admin1 && (
                          <span className="text-xs text-slate-400 ml-1.5">{city.admin1},</span>
                        )}
                        {city.country && (
                          <span className="text-xs text-slate-400 ml-1">{city.country}</span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      {city.latitude.toFixed(1)}°, {city.longitude.toFixed(1)}°
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Current Location Button */}
          <button
            type="button"
            onClick={onUseCurrentLocation}
            disabled={isLoadingLocation}
            title="Use Current Location"
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700/60 text-xs font-medium flex items-center gap-2 transition-all hover:text-white disabled:opacity-50"
          >
            {isLoadingLocation ? (
              <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
            ) : (
              <MapPin className="w-4 h-4 text-sky-400" />
            )}
            <span className="hidden sm:inline">My Location</span>
          </button>

          {/* Refresh Button */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh weather data"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
          </button>

          {/* Toggle Favorite Bookmark */}
          {currentLocation && (
            <button
              type="button"
              onClick={() => onToggleFavorite(currentLocation)}
              title={isCurrentFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={`p-2 rounded-xl border transition-all ${
                isCurrentFavorite
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-slate-800 hover:bg-slate-700/80 border-slate-700/60 text-slate-400 hover:text-white'
              }`}
            >
              {isCurrentFavorite ? (
                <BookmarkCheck className="w-4 h-4 text-amber-400 fill-amber-400/20" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Unit Switcher (°C / °F) */}
          <div className="flex items-center p-0.5 rounded-xl bg-slate-800 border border-slate-700/60 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onToggleUnit('C')}
              className={`px-2.5 py-1.5 rounded-lg transition-all ${
                unit === 'C'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => onToggleUnit('F')}
              className={`px-2.5 py-1.5 rounded-lg transition-all ${
                unit === 'F'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
