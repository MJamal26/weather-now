import React from 'react';

const SearchSection = ({ 
  locationInput, 
  setLocationInput, 
  handleSearch, 
  getCurrentLocation, 
  unit, 
  handleUnitChange,
  loading 
}) => {
  return (
    <div className="search-section">
      <form className="search-form" onSubmit={handleSearch}>
        <input 
          type="text" 
          className="search-input" 
          value={locationInput}
          onChange={(e) => setLocationInput(e.target.value)}
          placeholder="Enter city name (e.g., London, New York, Tokyo)"
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          <span>🔍</span>
          <span>Search</span>
        </button>
        <button 
          type="button" 
          className="btn btn-secondary" 
          onClick={getCurrentLocation}
          disabled={loading}
        >
          <span>📍</span>
          <span>My Location</span>
        </button>
      </form>

      <div className="unit-toggle">
        <button 
          className={`unit-btn ${unit === 'metric' ? 'active' : ''}`}
          onClick={() => handleUnitChange('metric')}
        >
          Celsius (°C)
        </button>
        <button 
          className={`unit-btn ${unit === 'imperial' ? 'active' : ''}`}
          onClick={() => handleUnitChange('imperial')}
        >
          Fahrenheit (°F)
        </button>
      </div>
    </div>
  );
};

export default SearchSection;