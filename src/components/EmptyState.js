import React from 'react';

const EmptyState = ({ show }) => {
  if (!show) return null;

  return (
    <div className="empty-state">
      <div className="empty-state-icon">🌍</div>
      <h2>Welcome to WeatherNow</h2>
      <p>Search for a city or use your current location to get started</p>
    </div>
  );
};

export default EmptyState;