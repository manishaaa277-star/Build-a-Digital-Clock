import React, { useState, useEffect, useRef } from 'react';
import DigitalClock from './components/DigitalClock';
import AnalogClock from './components/AnalogClock';
import ThemeSelector from './components/ThemeSelector';

function App() {
  const [time, setTime] = useState(new Date());
  const [theme, setTheme] = useState('cyberpunk');
  const [is24Hour, setIs24Hour] = useState(false);
  const [isSmooth, setIsSmooth] = useState(true);
  const [isTickingSound, setIsTickingSound] = useState(false);
  const [layout, setLayout] = useState('both'); // both, digital, analog

  const prevSecRef = useRef(-1);

  // Sync theme with HTML data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Audio Ticking and clock updates
  useEffect(() => {
    const updateInterval = isSmooth ? 50 : 250; // Update faster for smooth sweep
    
    const intervalId = setInterval(() => {
      const now = new Date();
      setTime(now);

      const currentSec = now.getSeconds();
      if (isTickingSound && currentSec !== prevSecRef.current) {
        // Synthesize ticking sound
        try {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (AudioContextClass) {
            const audioCtx = new AudioContextClass();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            // Higher click for even seconds, lower for odd seconds
            const pitch = currentSec % 2 === 0 ? 1200 : 950;
            
            osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.03);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + 0.03);
          }
        } catch (e) {
          // Playback blocked or unsupported
        }
        prevSecRef.current = currentSec;
      }
    }, updateInterval);

    return () => clearInterval(intervalId);
  }, [isSmooth, isTickingSound]);

  return (
    <div className="clock-dashboard">
      <header className="dashboard-header">
        <h1>ChronoSphere</h1>
        <p>A highly customizable, premium time display dashboard</p>
      </header>

      {/* Main Clock Showcase Area */}
      <main 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
          width: '100%',
          justifyContent: 'center'
        }}
      >
        {/* Render analog if layout is 'both' or 'analog' */}
        {(layout === 'both' || layout === 'analog') && (
          <AnalogClock 
            time={time} 
            isSmooth={isSmooth} 
            isTickingSound={isTickingSound} 
          />
        )}
        
        {/* Render digital if layout is 'both' or 'digital' */}
        {(layout === 'both' || layout === 'digital') && (
          <DigitalClock 
            time={time} 
            is24Hour={is24Hour} 
          />
        )}
      </main>

      {/* Settings Panel */}
      <aside 
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%'
        }}
      >
        <ThemeSelector
          theme={theme}
          setTheme={setTheme}
          is24Hour={is24Hour}
          setIs24Hour={setIs24Hour}
          isSmooth={isSmooth}
          setIsSmooth={setIsSmooth}
          isTickingSound={isTickingSound}
          setIsTickingSound={setIsTickingSound}
          layout={layout}
          setLayout={setLayout}
        />
      </aside>
    </div>
  );
}

export default App;

