import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import GuestCounter from '../components/GuestCounter';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

export default function GuestDetails() {
  const { booking, updateSection } = useBooking();
  const navigate = useNavigate();

  const [guests, setGuests] = useState({
    adults: booking.guests.adults || 1,
    children: booking.guests.children || 0,
    infants: booking.guests.infants || 0
  });

  const handleCounterChange = (category, newValue) => {
    setGuests((prev) => ({
      ...prev,
      [category]: newValue
    }));
  };

  const handleNext = () => {
    updateSection('guests', guests);
    navigate('/places');
  };

  const totalGuests = guests.adults + guests.children + guests.infants;

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <main className="main-content fade-in">
        <StepProgress activeStep={3} />

        <div className="glass-card" style={{ maxWidth: '640px' }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Who is Travelling?
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Specify the number of travelers. Room and ticket pricing adjust automatically.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Adults Counter */}
            <GuestCounter
              title="Adults"
              subtitle="Age 13 years and above"
              value={guests.adults}
              onChange={(val) => handleCounterChange('adults', val)}
              min={1}
              max={9}
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
            />

            {/* Children Counter */}
            <GuestCounter
              title="Children"
              subtitle="Age 2 to 12 years"
              value={guests.children}
              onChange={(val) => handleCounterChange('children', val)}
              min={0}
              max={9}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="11" cy="7" r="4" />
                </svg>
              }
            />

            {/* Infants Counter */}
            <GuestCounter
              title="Infants"
              subtitle="Under 2 years"
              value={guests.infants}
              onChange={(val) => handleCounterChange('infants', val)}
              min={0}
              max={4}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              }
            />
          </div>

          {/* Combined passenger summary banner */}
          <div style={{
            background: 'var(--grad-glass)',
            border: '1px solid var(--glass-border)',
            borderRadius: '16px',
            padding: '1.25rem',
            marginTop: '2rem',
            textAlign: 'center',
            boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.02)'
          }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Selected Configuration:{' '}
              <strong style={{ color: 'var(--primary)', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
                {totalGuests} {totalGuests === 1 ? 'Traveler' : 'Travelers'}
              </strong>
            </span>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '0.5rem',
              fontSize: '0.8rem',
              color: 'var(--text-muted)'
            }}>
              <span>👨 {guests.adults} {guests.adults === 1 ? 'Adult' : 'Adults'}</span>
              {guests.children > 0 && <span>👦 {guests.children} {guests.children === 1 ? 'Child' : 'Children'}</span>}
              {guests.infants > 0 && <span>👶 {guests.infants} {guests.infants === 1 ? 'Infant' : 'Infants'}</span>}
            </div>
          </div>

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
              onClick={() => navigate('/dates')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: 'scaleX(-1)' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
              <span>Previous</span>
            </Button>

            <Button type="button" onClick={handleNext}>
              <span>Select Destination</span>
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
