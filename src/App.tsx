import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { FavoriteCitiesBar, POPULAR_CITIES } from './components/FavoriteCitiesBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { HourlyForecastList } from './components/HourlyForecastList';
import { SevenDayForecast } from './components/SevenDayForecast';
import { WeatherMetricsGrid } from './components/WeatherMetricsGrid';
import { InteractiveChart } from './components/InteractiveChart';
import { PlanningRecommendations } from './components/PlanningRecommendations';
import { LoadingSkeleton, ErrorDisplay } from './components/LoadingSkeleton';
import { GeoLocationResult, WeatherData, TemperatureUnit, SpeedUnit } from './types';
import { fetchWeatherData, reverseGeocode } from './services/weatherApi';

const LOCAL_STORAGE_FAVS = 'weather_intelligence_favs';
const LOCAL_STORAGE_UNIT = 'weather_intelligence_unit';
const LOCAL_STORAGE_LAST_LOC = 'weather_intelligence_last_loc';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [currentLocation, setCurrentLocation] = useState<GeoLocationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Units
  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_UNIT);
    return saved === 'F' ? 'F' : 'C';
  });
  const speedUnit: SpeedUnit = unit === 'F' ? 'mph' : 'kmh';

  // Favorites
  const [favorites, setFavorites] = useState<GeoLocationResult[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_FAVS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse favorites:', e);
    }
    return [POPULAR_CITIES[0], POPULAR_CITIES[1]]; // Default Tokyo & London
  });

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_FAVS, JSON.stringify(favorites));
  }, [favorites]);

  // Save unit to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_UNIT, unit);
  }, [unit]);

  // Main weather loader
  const loadWeather = useCallback(async (location: GeoLocationResult) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(location.latitude, location.longitude, location);
      setWeatherData(data);
      setCurrentLocation(data.location);
      localStorage.setItem(LOCAL_STORAGE_LAST_LOC, JSON.stringify(data.location));
    } catch (err) {
      console.error('Error loading weather:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to Open-Meteo weather servers. Please check your connection.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial Load on mount
  useEffect(() => {
    try {
      const lastLoc = localStorage.getItem(LOCAL_STORAGE_LAST_LOC);
      if (lastLoc) {
        const parsed = JSON.parse(lastLoc);
        loadWeather(parsed);
        return;
      }
    } catch (e) {
      console.warn('Could not restore last location:', e);
    }
    // Default fallback to Tokyo
    loadWeather(POPULAR_CITIES[0]);
  }, [loadWeather]);

  // Handle Current Geolocation
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const revLoc = await reverseGeocode(latitude, longitude);
          loadWeather(revLoc);
        } catch (e) {
          loadWeather({
            id: Date.now(),
            name: 'Current Location',
            latitude,
            longitude,
          });
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setIsLoadingLocation(false);
        alert('Could not access current location. Please search for your city name.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Toggle favorite city
  const handleToggleFavorite = (loc: GeoLocationResult) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (f) => f.id === loc.id || (f.name.toLowerCase() === loc.name.toLowerCase() && f.country === loc.country)
      );
      if (exists) {
        return prev.filter(
          (f) => f.id !== loc.id && f.name.toLowerCase() !== loc.name.toLowerCase()
        );
      } else {
        return [...prev, loc];
      }
    });
  };

  // Remove favorite city
  const handleRemoveFavorite = (loc: GeoLocationResult) => {
    setFavorites((prev) =>
      prev.filter(
        (f) => f.id !== loc.id && f.name.toLowerCase() !== loc.name.toLowerCase()
      )
    );
  };

  const handleRefresh = () => {
    if (currentLocation) {
      setIsRefreshing(true);
      loadWeather(currentLocation);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentLocation={currentLocation || undefined}
        onSelectLocation={loadWeather}
        onUseCurrentLocation={handleUseCurrentLocation}
        isLoadingLocation={isLoadingLocation}
        unit={unit}
        onToggleUnit={setUnit}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Quick Select Favorite Cities Bar */}
      <FavoriteCitiesBar
        currentCity={currentLocation || undefined}
        favorites={favorites}
        onSelectCity={loadWeather}
        onRemoveFavorite={handleRemoveFavorite}
      />

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorDisplay
            message={error}
            onRetry={() => {
              if (currentLocation) loadWeather(currentLocation);
              else loadWeather(POPULAR_CITIES[0]);
            }}
            onSelectCity={loadWeather}
          />
        ) : weatherData ? (
          <div className="space-y-6 animate-fadeIn">
            {/* Hero Section: Current Weather Display */}
            <CurrentWeatherCard
              data={weatherData}
              unit={unit}
              speedUnit={speedUnit}
            />

            {/* Smart Daily Guidance & Recommendations */}
            <PlanningRecommendations data={weatherData} />

            {/* 24-Hour Timeline */}
            <HourlyForecastList
              hourly={weatherData.hourly}
              unit={unit}
              speedUnit={speedUnit}
            />

            {/* Interactive Charts & 7-Day Forecast Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Trend Chart */}
              <div className="lg:col-span-7">
                <InteractiveChart
                  hourly={weatherData.hourly}
                  daily={weatherData.daily}
                  unit={unit}
                  speedUnit={speedUnit}
                />
              </div>

              {/* 7-Day Daily Forecast List */}
              <div className="lg:col-span-5">
                <SevenDayForecast
                  daily={weatherData.daily}
                  unit={unit}
                  speedUnit={speedUnit}
                />
              </div>
            </div>

            {/* Detailed Weather Metrics Grid */}
            <WeatherMetricsGrid
              data={weatherData}
              unit={unit}
              speedUnit={speedUnit}
            />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            Weather data powered by free public{' '}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 hover:underline font-medium"
            >
              Open-Meteo API
            </a>{' '}
            (No private keys required).
          </p>
          <p>© {new Date().getFullYear()} Weather Intelligence Application</p>
        </div>
      </footer>
    </div>
  );
}
