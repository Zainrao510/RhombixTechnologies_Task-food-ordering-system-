import React from 'react';
import '../styles/loader.css';

export const Loader = () => {
  return (
    <div className="loader-container">
      <div className="spinner-border text-custom" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p>Loading...</p>
    </div>
  );
};
