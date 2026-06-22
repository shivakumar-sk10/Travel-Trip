import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

export default function UserDetails() {
  const { booking, updateSection, isDetailsStepValid } = useBooking();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: booking.userDetails.name || '',
    startLocation: booking.userDetails.startLocation || '',
    endLocation: booking.userDetails.endLocation || ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    if (formData.startLocation.trim().length < 2) {
      newErrors.startLocation = 'Starting location is required (min 2 chars)';
    }
    if (formData.endLocation.trim().length < 2) {
      newErrors.endLocation = 'Destination is required (min 2 chars)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save details in context
    updateSection('userDetails', formData);
    navigate('/dates');
  };

  return (
    <div className="app-container">
      <Navbar />

      {/* Floating orbs in background */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-3" />

      <main className="main-content fade-in">
        {/* Step progress bar */}
        <StepProgress activeStep={1} />

        <div className="glass-card" style={{ maxWidth: '640px' }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Where are we travelling?
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Provide your details and tell us your starting point and destination.
            </p>
          </div>

          <form onSubmit={handleContinue} noValidate>
            <FormInput
              label="Passenger Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rajesh Kumar"
              reminder="Enter your name exactly as it appears on your ID card"
              error={errors.name}
              required
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              }
            />

            <div className="grid-2">
              <FormInput
                label="Start Location"
                type="text"
                name="startLocation"
                value={formData.startLocation}
                onChange={handleChange}
                placeholder="e.g. New Delhi"
                reminder="Enter start location"
                error={errors.startLocation}
                required
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              />

              <FormInput
                label="Destination Location"
                type="text"
                name="endLocation"
                value={formData.endLocation}
                onChange={handleChange}
                placeholder="e.g. Manali, Himachal"
                reminder="Enter destination"
                error={errors.endLocation}
                required
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: 'rotate(45deg)' }}>
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                }
              />
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '2.5rem',
              borderTop: '1px solid var(--glass-border)',
              paddingTop: '1.5rem'
            }}>
              <Button type="submit">
                <span>Continue Journey</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
