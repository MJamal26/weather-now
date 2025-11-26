import React from 'react';

const Loading = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="loading show">
      <div className="spinner"></div>
      <p>Fetching weather data...</p>
    </div>
  );
};

export default Loading;