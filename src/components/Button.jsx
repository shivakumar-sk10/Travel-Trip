import React from 'react';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'danger'
  disabled = false,
  loading = false,
  style = {},
  ...props
}) {
  const getButtonClass = () => {
    if (variant === 'primary') return 'btn btn-primary';
    if (variant === 'secondary') return 'btn btn-secondary';
    return 'btn';
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={getButtonClass()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        cursor: (disabled || loading) ? 'not-allowed' : 'pointer',
        opacity: (disabled || loading) ? 0.6 : 1,
        ...style
      }}
      {...props}
    >
      {loading ? (
        <>
          {/* Dynamic loading spinner */}
          <span style={{
            width: '18px',
            height: '18px',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderTopColor: '#ffffff',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'spin 0.8s linear infinite'
          }} />
          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
