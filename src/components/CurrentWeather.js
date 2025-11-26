import React from 'react';
import { getWeatherIcon, getCurrentDate } from '../utils/weatherHelpers';

const CurrentWeather = ({ weatherData, unit }) => {
  if (!weatherData) return null;

  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="current-weather">
      <h2 className="location-name">
        {weatherData.name}, {weatherData.sys.country}
      </h2>
      <p>{getCurrentDate()}</p>
      
      <div className="weather-main">
        <div className="weather-icon">
          {getWeatherIcon(weatherData.weather[0].icon)}
        </div>
        <div className="temperature">
          {Math.round(weatherData.main.temp)}{unitSymbol}
        </div>
      </div>

      <p className="weather-description">
        {weatherData.weather[0].description}
      </p>

      <div className="weather-details">
        <div className="detail-item">
          <div className="detail-label">Feels Like</div>
          <div className="detail-value">
            {Math.round(weatherData.main.feels_like)}{unitSymbol}
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Humidity</div>
          <div className="detail-value">{weatherData.main.humidity}%</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Wind Speed</div>
          <div className="detail-value">
            {Math.round(weatherData.wind.speed)} {windUnit}
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Pressure</div>
          <div className="detail-value">{weatherData.main.pressure} hPa</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">Visibility</div>
          <div className="detail-value">
            {(weatherData.visibility / 1000).toFixed(1)} km
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-label">UV Index</div>
          <div className="detail-value">N/A</div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;