import React from 'react';

export default function GuestCounter({
  title,
  subtitle,
  value,
  onChange,
  min = 0,
  max = 9,
  icon
}) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="counter-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Dynamic visual indicator */}
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.03)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          color: 'var(--primary)',
          border: '1px solid var(--glass-border)'
        }}>
          {icon}
        </div>

        <div>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-display)'
          }}>
            {title}
          </h4>
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginTop: '0.1rem'
          }}>
            {subtitle}
          </p>
        </div>
      </div>

      <div className="counter-controls">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className="counter-btn"
          aria-label={`Decrease ${title}`}
        >
          −
        </button>
        
        <span className="counter-value" aria-live="polite">
          {value}
        </span>
        
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className="counter-btn"
          aria-label={`Increase ${title}`}
        >
          +
        </button>
      </div>
    </div>
  );
}
