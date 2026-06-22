import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import TouristCard from '../components/TouristCard';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

const indianDestinations = [
  {
    id: 'pkg-agra',
    name: 'Taj Mahal Heritage Tour',
    state: 'Uttar Pradesh',
    description: 'Witness the eternal monument of love. Tour the glorious Taj Mahal, the red Agra Fort, and the ancient city Fatehpur Sikri with royal meals.',
    basePrice: 6500,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pkg-kerala',
    name: 'Serene Backwaters Houseboat',
    state: 'Kerala',
    description: 'Cruise along the iconic channels of Alleppey on a private luxury houseboat. Surrounded by coconut groves, exotic birds, and village cuisines.',
    basePrice: 12000,
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pkg-jaipur',
    name: 'Royal Forts & Palaces',
    state: 'Rajasthan',
    description: 'Experience majestic Rajput heritage. Visit the Amber Fort, City Palace, Wind Palace (Hawa Mahal), and enjoy traditional folk dances.',
    basePrice: 8500,
    image: 'https://images.unsplash.com/photo-1477584322813-ac28e7ec9e2a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pkg-goa',
    name: 'Tropical Beach Paradise',
    state: 'Goa',
    description: 'Relax on sun-kissed beaches, try thrilling water sports parasailing, explore old Portuguese churches, and enjoy fresh seafood shacks.',
    basePrice: 9900,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pkg-ladakh',
    name: 'Mystical Ladakh Adventure',
    state: 'Ladakh',
    description: 'Traverse the highest motorable road, visit ancient Buddhist monasteries, and gaze at the crystal blue waters of Pangong Tso Lake.',
    basePrice: 18500,
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80'
  }
];

export default function TouristPlaces() {
  const { booking, selectPackage } = useBooking();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSelectPackage = (pkg) => {
    selectPackage(pkg);
    setError(''); // Clear error
  };

  const handleNext = () => {
    if (!booking.selectedPackage) {
      setError('Please select a travel package to continue');
      // Scroll error into view
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }
    navigate('/assistance');
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-3" />
      <div className="bg-orb bg-orb-2" />

      <main className="main-content fade-in" style={{ maxWidth: '1200px' }}>
        <StepProgress activeStep={4} />

        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '0.5rem'
          }}>
            India’s Top Destinations
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Choose a curated travel package. Pricing is automatically tailored to your passenger configuration.
          </p>
        </div>

        {/* Validation Warning Alert */}
        {error && (
          <div style={{
            background: 'rgba(255, 8, 68, 0.1)',
            border: '1px solid rgba(255, 8, 68, 0.2)',
            borderRadius: '12px',
            padding: '1rem',
            marginBottom: '2rem',
            textAlign: 'center',
            color: '#ff4f79',
            fontSize: '0.9rem',
            fontWeight: 600,
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto 2rem auto',
            boxShadow: '0 4px 15px rgba(255, 8, 68, 0.05)'
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Tourist Grid layout */}
        <div className="places-grid">
          {indianDestinations.map((dest) => (
            <TouristCard
              key={dest.id}
              place={dest}
              isSelected={booking.selectedPackage?.id === dest.id}
              onSelect={handleSelectPackage}
            />
          ))}
        </div>

        {/* Navigation Section */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '3.5rem',
          width: '100%',
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '2rem'
        }}>
          <Button 
            type="button" 
            variant="secondary" 
            onClick={() => navigate('/guests')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: 'scaleX(-1)' }}>
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
            <span>Previous</span>
          </Button>

          <Button type="button" onClick={handleNext}>
            <span>Travel Assistance</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Button>
        </div>
      </main>
    </div>
  );
}
