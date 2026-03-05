import React, { useState, useEffect } from 'react';
import './ReminderCounter.css';

const ReminderCounter = () => {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });
  const [isActive, setIsActive] = useState(false);
  const [direction, setDirection] = useState('up'); 

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setTime((prev) => {
          const currentTotal = prev.h * 3600 + prev.m * 60 + prev.s;
          let nextTotal;

          if (direction === 'down') {
            if (currentTotal <= 0) {
              clearInterval(interval);
              setIsActive(false);
              alert("Time Up!");
              return prev;
            }
            nextTotal = currentTotal - 1;
          } else {

            nextTotal = currentTotal + 1;
        
            if (nextTotal > 10) {
              clearInterval(interval);
              setIsActive(false);
              alert("You have reached the limit (10s)!");
              return prev;
            }
          }

          return {
            h: Math.floor(nextTotal / 3600),
            m: Math.floor((nextTotal % 3600) / 60),
            s: nextTotal % 60
          };
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, direction]);

  const handleInputChange = (e, unit) => {
    const val = Math.max(0, parseInt(e.target.value) || 0);
    setTime(prev => ({ ...prev, [unit]: val }));
  };

  // Buttons click handler
  const handleStart = (mode) => {
    const total = time.h * 3600 + time.m * 60 + time.s;
    if (mode === 'down' && total <= 0) {
      alert("Pehle time set karo!");
      return;
    }
    setDirection(mode);
    setIsActive(true);
  };

  const resetCounter = () => {
    setIsActive(false);
    setTime({ h: 0, m: 0, s: 0 });
  };

  const format = (n) => String(n).padStart(2, '0');

  return (
    <div className="container">
      <div className="status-text" style={{ color: direction === 'up' ? '#3b82f6' : '#ef4444' }}>
        {isActive ? `Mode: ${direction === 'up' ? 'Increasing' : 'Decreasing'}` : "Ready"}
      </div>

      <div className="display">
        {format(time.h)}:{format(time.m)}:{format(time.s)}
      </div>

      <div className="input-container">
        {['h', 'm', 's'].map((unit) => (
          <div key={unit} className="input-group">
            <label>{unit.toUpperCase()}</label>
            <input
              className="input-field"
              type="number"
              value={time[unit]}
              onChange={(e) => handleInputChange(e, unit)}
              disabled={isActive}
            />
          </div>
        ))}
      </div>

      <div className="button-group">
        {!isActive ? (
          <>
            <button className="btn btn-decrease" onClick={() => handleStart('down')}>
              Decrease
            </button>
            <button className="btn btn-increase" onClick={() => handleStart('up')}>
              Increase
            </button>
          </>
        ) : (
          <button className="btn btn-stop" onClick={() => setIsActive(false)}>
            Stop
          </button>
        )}
        <button className="btn btn-reset" onClick={resetCounter}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ReminderCounter;