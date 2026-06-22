import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import FormInput from '../components/FormInput';
import Button from '../components/Button';

// High-fidelity background images of famous Indian landmarks
const backgrounds = [
  {
    url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    title: 'Taj Mahal, Agra'
  },
  {
    url: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    title: 'Backwaters, Kerala'
  },
  {
    url: 'https://images.unsplash.com/photo-1477584322813-ac28e7ec9e2a?auto=format&fit=crop&w=1200&q=80',
    title: 'Hawa Mahal, Jaipur'
  },
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    title: 'Goa Beaches'
  }
];

export default function Login() {
  const { updateSection } = useBooking();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [bgIndex, setBgIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  // Background image slideshow rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email || !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Simulate short premium auth loading state
    setTimeout(() => {
      updateSection('user', {
        email: formData.email,
        isLoggedIn: true
      });
      setLoading(false);
      navigate('/user-details');
    }, 1200);
  };

  return (
    <div style={{
      position: 'relative',
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Dynamic Slide Background */}
      {backgrounds.map((bg, idx) => (
        <div
          key={bg.url}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${bg.url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: idx === bgIndex ? 0.45 : 0,
            transform: idx === bgIndex ? 'scale(1.05)' : 'scale(1)',
            transition: 'opacity 1.5s ease-in-out, transform 5s ease-in-out',
            zIndex: 0
          }}
        />
      ))}

      {/* Dark overlay effects to guarantee accessibility contrast */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at center, rgba(3, 7, 18, 0.4) 0%, rgba(3, 7, 18, 0.9) 100%)',
        zIndex: 1
      }} />

      {/* Animated glowing lines/orbs */}
      <div className="bg-orb bg-orb-1" style={{ zIndex: 1 }} />
      <div className="bg-orb bg-orb-2" style={{ zIndex: 1 }} />

      {/* Glassmorphic Login Form Box */}
      <div className="fade-in" style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '440px',
        padding: '1rem'
      }}>
        <div className="glass-card" style={{
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 242, 254, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="title-gradient" style={{
              fontSize: '2.2rem',
              marginBottom: '0.5rem',
              letterSpacing: '1px'
            }}>
              Travel Trip
            </h2>
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              Discover India's most extraordinary destinations
            </p>
          </div>

          <form onSubmit={handleLogin} noValidate>
            <FormInput
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email e.g. name@domain.com"
              reminder="Use a valid email to receive booking updates"
              error={errors.email}
              required
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              }
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your secure password"
              reminder="Must be at least 6 characters"
              error={errors.password}
              required
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            <div style={{ marginTop: '2.5rem' }}>
              <Button
                type="submit"
                loading={loading}
                style={{ width: '100%', fontSize: '1rem', padding: '1rem' }}
              >
                {!loading && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '0.25rem' }}>
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                )}
                Sign In & Explore
              </Button>
            </div>
          </form>

          {/* Background Location Label */}
          <div style={{
            marginTop: '1.5rem',
            textAlign: 'center',
            fontSize: '0.75rem',
            color: 'var(--text-muted)'
          }}>
            Featured background: <span style={{ color: 'var(--primary)', fontWeight: 500 }}>{backgrounds[bgIndex].title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
