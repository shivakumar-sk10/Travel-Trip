import React from 'react';
import { useBooking } from '../context/BookingContext';
import Button from './Button';

export default function TouristCard({ place, onSelect, isSelected }) {
  const { booking } = useBooking();
  const { adults, children, infants } = booking.guests;

  // Calculate pricing breakdown
  const adultPrice = place.basePrice;
  const childPrice = Math.round(place.basePrice * 0.5);
  const infantPrice = Math.round(place.basePrice * 0.1);
  
  const totalCost = Math.round(
    (adults * adultPrice) + 
    (children * childPrice) + 
    (infants * infantPrice)
  );

  return (
    <div className={`place-card ${isSelected ? 'selected' : ''}`} style={{
      borderColor: isSelected ? 'var(--primary)' : 'var(--glass-border)',
      background: isSelected ? 'rgba(0, 242, 254, 0.03)' : 'rgba(255, 255, 255, 0.02)',
      boxShadow: isSelected ? '0 8px 24px rgba(0, 242, 254, 0.1)' : 'none'
    }}>
      <div className="place-img-container">
        <img 
          src={place.image} 
          alt={place.name} 
          className="place-img"
          loading="lazy"
        />
        <div className="place-img-overlay">
          <span className="place-tag">{place.state}</span>
        </div>
      </div>

      <div className="place-card-body">
        <h3 className="place-title">{place.name}</h3>
        <p className="place-desc">{place.description}</p>
        
        {/* Guest Breakdown Display */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '10px',
          padding: '0.6rem 0.8rem',
          marginBottom: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
            Passenger Pricing Breakdown:
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.15rem' }}>
            <span>Adults (×{adults})</span>
            <span>₹{adultPrice.toLocaleString('en-IN')} each</span>
          </div>
          {children > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.15rem' }}>
              <span>Children (×{children})</span>
              <span>₹{childPrice.toLocaleString('en-IN')} each</span>
            </div>
          )}
          {infants > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Infants (×{infants})</span>
              <span>₹{infantPrice.toLocaleString('en-IN')} each</span>
            </div>
          )}
        </div>

        <div className="place-footer">
          <div className="place-price-info">
            <span>Total Package</span>
            <span className="place-price">
              ₹{totalCost.toLocaleString('en-IN')}
            </span>
          </div>

          <Button 
            onClick={() => onSelect(place)}
            variant={isSelected ? 'secondary' : 'primary'}
            style={{
              padding: '0.5rem 1.25rem',
              fontSize: '0.85rem',
              borderRadius: '10px'
            }}
          >
            {isSelected ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Selected
              </span>
            ) : 'Select Package'}
          </Button>
        </div>
      </div>
    </div>
  );
}
