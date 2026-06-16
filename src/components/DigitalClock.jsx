import React from 'react';

const DigitalClock = ({ time, is24Hour }) => {
  let hours = time.getHours();
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');
  
  let ampm = '';
  if (!is24Hour) {
    ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
  }
  const hoursStr = String(hours).padStart(2, '0');

  // Format date: e.g. "MONDAY, JUN 15, 2026"
  const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
  const dateStr = time.toLocaleDateString('en-US', options).toUpperCase();

  return (
    <div className="digital-clock-container glass-panel">
      <div className="date-display">{dateStr}</div>
      <div className="time-slots">
        <div className="time-card">
          <span className="time-val">{hoursStr}</span>
          <span className="time-label">Hours</span>
        </div>
        <div className="time-colon">:</div>
        <div className="time-card">
          <span className="time-val">{minutes}</span>
          <span className="time-label">Mins</span>
        </div>
        <div className="time-colon">:</div>
        <div className="time-card">
          <span className="time-val">{seconds}</span>
          <span className="time-label">Secs</span>
        </div>
        {!is24Hour && (
          <div className="ampm-badge">{ampm}</div>
        )}
      </div>
    </div>
  );
};

export default DigitalClock;
