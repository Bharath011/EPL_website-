import React from 'react';

export default function EarthScene() {
  return (
    <div className="earth-layer" aria-hidden="true">
      <div className="stars" />
      <div className="atmo-line" />

      <div className="earth-wrapper">
        <div className="earth-base" />
        <div className="earth-land" />
        <div className="earth-clouds" />
        <div className="earth-shadow" />
        <div className="earth-atmo" />
      </div>

      <div className="x-mark">x</div>

      <div className="marker-group">
        <div className="marker-label">IIT HYDERABAD</div>
        <div className="pin" />
      </div>

      <div className="vignette" />
    </div>
  );
}
