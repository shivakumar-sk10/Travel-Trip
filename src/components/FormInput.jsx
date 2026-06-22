import React from 'react';

export default function FormInput({
  label,
  reminder,
  type = 'text',
  value,
  onChange,
  placeholder,
  name,
  icon,
  error,
  required = false,
  min,
  max,
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label" style={{
          color: error ? '#ff4f79' : 'var(--text-secondary)'
        }}>
          {label} {required && <span style={{ color: 'var(--accent)' }}>*</span>}
        </label>
      )}
      
      <div className="form-input-container">
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          className="form-input"
          style={{
            borderColor: error ? 'rgba(255, 8, 68, 0.4)' : 'var(--glass-border)',
            paddingRight: icon ? '2.5rem' : '1rem',
            background: error ? 'rgba(255, 8, 68, 0.03)' : 'rgba(11, 21, 40, 0.6)'
          }}
          {...props}
        />
        
        {icon && (
          <div className="form-input-icon" style={{
            color: error ? '#ff4f79' : 'var(--text-muted)'
          }}>
            {icon}
          </div>
        )}
      </div>

      {/* Reminder Text / Guidance Text */}
      {reminder && !error && (
        <span className="form-reminder">{reminder}</span>
      )}

      {/* Error Text */}
      {error && (
        <span style={{
          fontSize: '0.75rem',
          color: '#ff4f79',
          marginTop: '0.35rem',
          display: 'block',
          fontWeight: 500
        }}>
          {error}
        </span>
      )}
    </div>
  );
}
