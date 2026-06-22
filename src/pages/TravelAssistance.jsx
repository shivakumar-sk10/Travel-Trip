import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

const assistanceOptions = [
  {
    value: 'Flight Booking',
    label: 'Flight Booking',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"></path>
      </svg>
    ),
    description: 'Get premium airline bookings with window seats and inflight meals.'
  },
  {
    value: 'Train Booking',
    label: 'Train Booking',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="18" rx="2" ry="2"></rect>
        <line x1="9" y1="7" x2="15" y2="7"></line>
        <line x1="9" y1="11" x2="15" y2="11"></line>
        <line x1="9" y1="15" x2="15" y2="15"></line>
      </svg>
    ),
    description: 'Reserve high-speed express train tickets (AC tier classes).'
  },
  {
    value: 'Hotel Booking',
    label: 'Hotel Booking',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    ),
    description: 'Book luxury 4-star and 5-star stays with complimentary breakfasts.'
  },
  {
    value: 'Car Rental',
    label: 'Car Rental',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect>
        <path d="M5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path>
        <path d="M1 10h22"></path>
      </svg>
    ),
    description: 'Chauffeur-driven or self-drive premium SUVs and sedans.'
  },
  {
    value: 'Bus Booking',
    label: 'Bus Booking',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
        <line x1="9" y1="18" x2="15" y2="18"></line>
        <circle cx="8" cy="6" r="2"></circle>
        <circle cx="16" cy="6" r="2"></circle>
      </svg>
    ),
    description: 'Book premium multi-axle sleeper bus and Volvo tickets.'
  }
];

export default function TravelAssistance() {
  const { booking, setAssistance } = useBooking();
  const navigate = useNavigate();

  const handleSelectOption = (value) => {
    setAssistance(value);
  };

  const handleDropdownChange = (e) => {
    setAssistance(e.target.value);
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-3" />

      <main className="main-content fade-in" style={{ maxWidth: '800px' }}>
        <StepProgress activeStep={5} />

        <div className="glass-card">
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Custom Travel Assistance
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Add a transit option or lodging facility to make your travel completely stress-free.
            </p>
          </div>

          {/* Core Feature: Stylish Custom Dropdown Form Selector */}
          <div className="form-group" style={{ marginBottom: '2.5rem', maxWidth: '400px', margin: '0 auto 2.5rem auto' }}>
            <label htmlFor="assistance-dropdown" className="form-label" style={{ textAlign: 'center', display: 'block', marginBottom: '0.75rem' }}>
              Select Accommodation or Transit Choice
            </label>
            <select
              id="assistance-dropdown"
              value={booking.assistance}
              onChange={handleDropdownChange}
              className="assistance-dropdown-styled"
            >
              {assistanceOptions.map((opt) => (
                <option 
                  key={opt.value} 
                  value={opt.value}
                  style={{ background: '#0b1528', color: '#f9fafb' }}
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Premium UI grid cards */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <h4 style={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderBottom: '1px solid var(--glass-border)',
              paddingBottom: '0.5rem'
            }}>
              Explore Options Summary:
            </h4>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginTop: '0.5rem'
            }}>
              {assistanceOptions.map((opt) => {
                const isSelected = booking.assistance === opt.value;
                return (
                  <div
                    key={opt.value}
                    onClick={() => handleSelectOption(opt.value)}
                    className={`assistance-option-card ${isSelected ? 'selected' : ''}`}
                    style={{
                      minHeight: '160px'
                    }}
                  >
                    <div className="assistance-icon-wrapper">
                      {opt.icon}
                    </div>
                    <label style={{ margin: 0 }}>{opt.label}</label>
                    <p style={{
                      fontSize: '0.7rem',
                      color: isSelected ? 'var(--text-secondary)' : 'var(--text-muted)',
                      marginTop: '0.25rem',
                      lineHeight: '1.4'
                    }}>
                      {opt.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Previous/Next Navigation */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '2.5rem',
            borderTop: '1px solid var(--glass-border)',
            paddingTop: '1.5rem'
          }}>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => navigate('/places')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: 'scaleX(-1)' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
              <span>Previous</span>
            </Button>

            <Button type="button" onClick={() => navigate('/payment')}>
              <span>Proceed to Pay</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
