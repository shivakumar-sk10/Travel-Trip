import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function Navbar() {
  const { booking, logout } = useBooking();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      left: 0,
      width: '100%',
      background: 'rgba(3, 7, 18, 0.4)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      zIndex: 1000,
      padding: '0.85rem 1.5rem',
      transition: 'var(--transition-smooth)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Brand Logo */}
        <Link to={booking.user.isLoggedIn ? '/user-details' : '/'} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none'
        }}>
          <div style={{
            background: 'var(--grad-primary)',
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px var(--primary-glow)'
          }}>
            {/* Plane SVG Icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#030712" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <span className="title-gradient" style={{
            fontSize: '1.4rem',
            letterSpacing: '0.5px'
          }}>
            Travel Trip
          </span>
        </Link>

        {/* User Navigation Area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {booking.user.isLoggedIn ? (
            <>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '0.4rem 0.8rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--success)',
                  boxShadow: '0 0 8px var(--success)'
                }} />
                <span>{booking.userDetails.name || booking.user.email.split('@')[0]}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="btn"
                style={{
                  padding: '0.45rem 1rem',
                  fontSize: '0.8rem',
                  borderRadius: '20px',
                  background: 'rgba(255, 8, 68, 0.1)',
                  color: '#ff4f79',
                  border: '1px solid rgba(255, 8, 68, 0.2)'
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>Secure Gateway</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
