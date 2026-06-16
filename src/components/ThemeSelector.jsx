import React from 'react';

const ThemeSelector = ({
  theme,
  setTheme,
  is24Hour,
  setIs24Hour,
  isSmooth,
  setIsSmooth,
  isTickingSound,
  setIsTickingSound,
  layout,
  setLayout
}) => {
  const themes = [
    { id: 'cyberpunk', name: 'Cyberpunk Neon', class: 'cyberpunk' },
    { id: 'midnight-gold', name: 'Midnight Gold', class: 'midnight-gold' },
    { id: 'forest-emerald', name: 'Forest Emerald', class: 'forest-emerald' },
    { id: 'polar-glacier', name: 'Polar Glacier', class: 'polar-glacier' }
  ];

  return (
    <div className="control-panel glass-panel">
      {/* View Layout Switcher */}
      <div className="control-group">
        <span className="control-group-title">Display View</span>
        <div className="layout-switch">
          <button 
            className={`layout-btn ${layout === 'both' ? 'active' : ''}`}
            onClick={() => setLayout('both')}
          >
            Split
          </button>
          <button 
            className={`layout-btn ${layout === 'digital' ? 'active' : ''}`}
            onClick={() => setLayout('digital')}
          >
            Digital
          </button>
          <button 
            className={`layout-btn ${layout === 'analog' ? 'active' : ''}`}
            onClick={() => setLayout('analog')}
          >
            Analog
          </button>
        </div>
      </div>

      {/* Theme Selector */}
      <div className="control-group">
        <span className="control-group-title">Color Theme</span>
        <div className="theme-options">
          {themes.map((t) => (
            <button
              key={t.id}
              className={`theme-btn ${t.class} ${theme === t.id ? 'active' : ''}`}
              onClick={() => setTheme(t.id)}
            >
              <span className="theme-dot" />
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* 12h/24h toggle */}
      <div className="control-group">
        <span className="control-group-title">Settings</span>
        
        <div className="switch-control">
          <div className="switch-label">
            Time Format
            <span>Toggle between 12-hour and 24-hour</span>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={is24Hour} 
              onChange={(e) => setIs24Hour(e.target.checked)} 
            />
            <span className="slider" />
          </label>
        </div>

        {/* Sweep / Ticking Second hand */}
        <div className="switch-control">
          <div className="switch-label">
            Smooth Sweep
            <span>Continuous vs ticking second hand</span>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isSmooth} 
              onChange={(e) => setIsSmooth(e.target.checked)} 
            />
            <span className="slider" />
          </label>
        </div>

        {/* Audio Ticking */}
        <div className="switch-control">
          <div className="switch-label">
            Acoustic Ticking
            <span>Synthesized ticking sound</span>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isTickingSound} 
              onChange={(e) => setIsTickingSound(e.target.checked)} 
            />
            <span className="slider" />
          </label>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
