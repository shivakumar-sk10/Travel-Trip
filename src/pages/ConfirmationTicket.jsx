import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

export default function ConfirmationTicket() {
  const { booking, calculateTotal, resetBooking } = useBooking();
  const navigate = useNavigate();

  const handlePlanNextTrip = () => {
    resetBooking(); // Resets context (leaves user logged in)
    navigate('/user-details'); // Back to Step 1
  };

  const totalAmount = calculateTotal();
  const pkg = booking.selectedPackage;

  // Format date safely
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <main className="main-content fade-in" style={{ maxWidth: '700px' }}>
        {/* Step progress bar - active step 7 */}
        <StepProgress activeStep={7} />

        {/* Dynamic Success Checkmark Draw Animation */}
        <div className="success-checkmark">
          <svg className="checkmark-svg" viewBox="0 0 52 52">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.85rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '0.25rem'
          }}>
            Booking Confirmed!
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--success)', fontWeight: 500 }}>
            Your boarding pass is ready. A copy was sent to {booking.user.email}
          </p>
        </div>

        {/* Boarding Pass Confirmation Ticket Card */}
        <div className="ticket-wrapper">
          <div className="ticket">
            {/* Ticket header */}
            <div className="ticket-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#030712" strokeWidth="2.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  Boarding Pass
                </span>
              </div>
              <span style={{
                background: 'rgba(3, 7, 18, 0.1)',
                padding: '0.25rem 0.6rem',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                CONFIRMED
              </span>
            </div>

            {/* Ticket body */}
            <div className="ticket-body">
              {/* Visual Ticket Side Cuts/Tears */}
              <div className="ticket-tear-left" />
              <div className="ticket-tear-right" />

              <div className="ticket-info-grid">
                <div className="ticket-info-item">
                  <label>Passenger Name</label>
                  <span>{booking.userDetails.name || 'N/A'}</span>
                </div>

                <div className="ticket-info-item">
                  <label>Booking ID</label>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    {booking.bookingId || 'TT-000000-DEL'}
                  </span>
                </div>

                <div className="ticket-info-item">
                  <label>Departure Place</label>
                  <span>{booking.userDetails.startLocation || 'N/A'}</span>
                </div>

                <div className="ticket-info-item">
                  <label>Destination</label>
                  <span>{booking.userDetails.endLocation || 'N/A'}</span>
                </div>

                <div className="ticket-info-item">
                  <label>Departure Date</label>
                  <span>{formatDate(booking.dates.startDate)}</span>
                </div>

                <div className="ticket-info-item">
                  <label>Return Date</label>
                  <span>{formatDate(booking.dates.endDate)}</span>
                </div>

                <div className="ticket-info-item">
                  <label>Travelers</label>
                  <span>
                    {booking.guests.adults} Adults
                    {booking.guests.children > 0 && `, ${booking.guests.children} Children`}
                    {booking.guests.infants > 0 && `, ${booking.guests.infants} Infants`}
                  </span>
                </div>

                <div className="ticket-info-item">
                  <label>Assistance Service</label>
                  <span>{booking.assistance}</span>
                </div>
              </div>

              {pkg && (
                <>
                  <div className="ticket-divider" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '10px',
                      overflow: 'hidden'
                    }}>
                      <img 
                        src={pkg.image} 
                        alt={pkg.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <h5 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {pkg.name}
                      </h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {pkg.state}, India
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Ticket barcode footer */}
            <div className="ticket-footer">
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Total Package Fare
                </span>
                <span style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: 'var(--primary)',
                  fontFamily: 'var(--font-display)'
                }}>
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Pseudo Boarding Ticket Barcode */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: '130px',
                  height: '40px',
                  background: '#f9fafb',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0.85
                }}>
                  <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                    {/* Simulated barcode lines */}
                    <rect x="0" y="0" width="2" height="30" fill="black" />
                    <rect x="3" y="0" width="1" height="30" fill="black" />
                    <rect x="6" y="0" width="4" height="30" fill="black" />
                    <rect x="12" y="0" width="1" height="30" fill="black" />
                    <rect x="15" y="0" width="2" height="30" fill="black" />
                    <rect x="18" y="0" width="3" height="30" fill="black" />
                    <rect x="22" y="0" width="1" height="30" fill="black" />
                    <rect x="25" y="0" width="4" height="30" fill="black" />
                    <rect x="31" y="0" width="2" height="30" fill="black" />
                    <rect x="34" y="0" width="1" height="30" fill="black" />
                    <rect x="37" y="0" width="3" height="30" fill="black" />
                    <rect x="42" y="0" width="1" height="30" fill="black" />
                    <rect x="45" y="0" width="2" height="30" fill="black" />
                    <rect x="49" y="0" width="4" height="30" fill="black" />
                    <rect x="55" y="0" width="1" height="30" fill="black" />
                    <rect x="58" y="0" width="2" height="30" fill="black" />
                    <rect x="62" y="0" width="3" height="30" fill="black" />
                    <rect x="67" y="0" width="1" height="30" fill="black" />
                    <rect x="70" y="0" width="4" height="30" fill="black" />
                    <rect x="76" y="0" width="2" height="30" fill="black" />
                    <rect x="80" y="0" width="1" height="30" fill="black" />
                    <rect x="83" y="0" width="3" height="30" fill="black" />
                    <rect x="88" y="0" width="2" height="30" fill="black" />
                    <rect x="92" y="0" width="1" height="30" fill="black" />
                    <rect x="95" y="0" width="5" height="30" fill="black" />
                  </svg>
                </div>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '0.2rem', letterSpacing: '1px' }}>
                  GATE PASS #2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button to Plan Next Trip */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '3rem',
          width: '100%'
        }}>
          <Button 
            type="button" 
            onClick={handlePlanNextTrip}
            style={{
              padding: '1rem 2.5rem',
              fontSize: '1rem',
              boxShadow: '0 8px 30px var(--primary-glow)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '0.25rem' }}>
              <path d="M23 4v6h-6"></path>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
            <span>Plan Next Trip</span>
          </Button>
        </div>
      </main>
    </div>
  );
}
