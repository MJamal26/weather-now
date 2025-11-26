import React, { useState, useEffect } from 'react';
import { API_KEY, API_BASE_URL } from './config';
import Header from './components/Header';
import SearchSection from './components/SearchSection';
import ErrorMessage from './components/ErrorMessage';
import Loading from './components/Loading';
import EmptyState from './components/EmptyState';
import CurrentWeather from './components/CurrentWeather';
import ForecastSection from './components/ForecastSection';
import './styles/App.css';

function App() {
  const [unit, setUnit] = useState('metric');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [locationInput, setLocationInput] = useState('');

  // Fetch weather by coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError('');

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`),
        fetch(`${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`)
      ]);

      if (!currentRes.ok || !forecastRes.ok) {
        throw new Error('Failed to fetch weather data. Please check your API key.');
      }

      const current = await currentRes.json();
      const forecast = await forecastRes.json();

      setWeatherData(current);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please check your API key and try again.');
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by city name
  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError('');

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`),
        fetch(`${API_BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`)
      ]);

      if (!currentRes.ok || !forecastRes.ok) {
        if (currentRes.status === 404) {
          throw new Error('City not found. Please check the spelling and try again.');
        }
        if (currentRes.status === 401) {
          throw new Error('Invalid API key. Please check your OpenWeather API key.');
        }
        throw new Error('Failed to fetch weather data');
      }

      const current = await currentRes.json();
      const forecast = await forecastRes.json();

      setWeatherData(current);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please try again.');
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
      },
      (err) => {
        setError('Unable to retrieve your location. Please enter a city name manually.');
        setLoading(false);
        console.error('Geolocation error:', err);
      }
    );
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (locationInput.trim()) {
      fetchWeatherByCity(locationInput.trim());
    }
  };

  // Handle unit change
  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
  };

  // Refetch data when unit changes
  useEffect(() => {
    if (weatherData && weatherData.coord) {
      fetchWeatherByCoords(weatherData.coord.lat, weatherData.coord.lon);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  // Auto-dismiss error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="container">
      <Header />
      
      <SearchSection 
        locationInput={locationInput}
        setLocationInput={setLocationInput}
        handleSearch={handleSearch}
        getCurrentLocation={getCurrentLocation}
        unit={unit}
        handleUnitChange={handleUnitChange}
        loading={loading}
      />

      <ErrorMessage error={error} />
      <Loading loading={loading} />
      
      <EmptyState show={!weatherData && !loading} />

      {weatherData && !loading && (
        <div className="weather-content show">
          <CurrentWeather weatherData={weatherData} unit={unit} />
          <ForecastSection forecastData={forecastData} unit={unit} />
        </div>
      )}
    </div>
  );
}

export default App;
