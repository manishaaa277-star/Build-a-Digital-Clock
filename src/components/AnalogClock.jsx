import React from 'react';

const AnalogClock = ({ time, isSmooth, isTickingSound }) => {
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const milliseconds = time.getMilliseconds();

  // Angle calculations
  let secondsAngle = seconds * 6;
  if (isSmooth) {
    secondsAngle += milliseconds * 0.006;
  }
  
  // Minute hand moves fractionally with seconds
  const minutesAngle = minutes * 6 + (secondsAngle / 60);
  
  // Hour hand moves fractionally with minutes
  const hoursAngle = (hours % 12) * 30 + (minutesAngle / 12);

  // Generate 60 ticks around the dial
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const isFiveMin = i % 5 === 0;
    ticks.push(
      <div
        key={i}
        className={`clock-mark ${isFiveMin ? 'five-min' : ''}`}
        style={{
          transform: `rotate(${i * 6}deg)`
        }}
      />
    );
  }

  // Generate numbers 1 to 12
  const numbers = [];
  for (let i = 1; i <= 12; i++) {
    numbers.push(
      <div
        key={i}
        className="clock-number"
        style={{
          transform: `rotate(${i * 30}deg) translate(0, -105px) rotate(${-i * 30}deg)`
        }}
      >
        {i}
      </div>
    );
  }

  return (
    <div className="analog-clock-container glass-panel">
      <div className="clock-face">
        {/* Ticks */}
        {ticks}

        {/* Numbers */}
        {numbers}

        {/* Hands */}
        <div 
          className="clock-hand hour" 
          style={{ transform: `rotate(${hoursAngle}deg)` }} 
        />
        <div 
          className="clock-hand minute" 
          style={{ transform: `rotate(${minutesAngle}deg)` }} 
        />
        <div 
          className={`clock-hand second ${isSmooth ? '' : 'clock-hand-smooth'}`} 
          style={{ transform: `rotate(${secondsAngle}deg)` }} 
        />

        {/* Center Pin */}
        <div className="clock-center-pin" />

        {/* Tick indicator (visual pulse for ticking sound) */}
        {isTickingSound && (
          <div className={`tick-flash ${seconds % 2 === 0 ? 'active' : ''}`}>
            <span className="indicator" />
            <span>Tick</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalogClock;
