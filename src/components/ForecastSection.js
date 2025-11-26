import React from 'react';
import { getWeatherIcon, formatDate } from '../utils/weatherHelpers';

const ForecastSection = ({ forecastData, unit }) => {
  if (!forecastData) return null;

  const unitSymbol = unit === 'metric' ? '°C' : '°F';

  // Process forecast data
  const dailyData = {};
  forecastData.list.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyData[date]) {
      dailyData[date] = item;
    }
  });

  const dailyForecasts = Object.values(dailyData).slice(0, 5);

  return (
    <div className="forecast-section">
      <h2 className="forecast-title">5-Day Forecast</h2>
      <div className="forecast-grid">
        {dailyForecasts.map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-date">{formatDate(day.dt)}</div>
            <div className="forecast-icon">
              {getWeatherIcon(day.weather[0].icon)}
            </div>
            <div className="forecast-temp">
              {Math.round(day.main.temp)}{unitSymbol}
            </div>
            <div className="forecast-desc">{day.weather[0].description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastSection;