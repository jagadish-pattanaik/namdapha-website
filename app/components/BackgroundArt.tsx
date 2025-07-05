import React from "react";

const BackgroundArt = () => (
  <div className="nh-bg-art" aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
    {/* SVG lines overlay only, no PNGs */}
    <svg width="100%" height="100%" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
      <g opacity="0.5" stroke="#fff" strokeWidth="1">
        <path d="M0 900C400 600 800 300 1440 0" />
        <path d="M0 800C400 500 800 200 1440 0" />
        <path d="M0 700C400 400 800 100 1440 0" />
        <path d="M0 600C400 300 800 0 1440 0" />
        <path d="M0 500C400 200 800 -100 1440 0" />
        <circle cx="200" cy="200" r="100" />
        <circle cx="1200" cy="700" r="150" />
        <circle cx="400" cy="800" r="200" />
        <circle cx="1300" cy="200" r="120" />
        <line x1="1300" y1="600" x2="1400" y2="800" />
        <line x1="100" y1="100" x2="300" y2="300" />
      </g>
    </svg>
  </div>
);

export default BackgroundArt; 