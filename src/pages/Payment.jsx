import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

export default function Payment() {
  const { 
    booking, 
    updateSection, 
    calculateTotal, 
    generateBooking 
  } = useBooking();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState(booking.payment.method || 'upi');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: booking.payment.cardNumber || '',
    cardExpiry: booking.payment.cardExpiry || '',
    cardCvv: booking.payment.cardCvv || '',
    cardName: booking.payment.cardName || ''
  });
  const [upiId, setUpiId] = useState(booking.payment.upiId || 'traveltrip@okaxis');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleCardChange = (e) => {
    let { name, value } = e.target;

    // Automatic formatting for card number (xxxx xxxx xxxx xxxx)
    if (name === 'cardNumber') {
      value = value.replace(/\D/g, '').substring(0, 16);
      value = value.match(/.{1,4}/g)?.join(' ') || value;
    }

    // Automatic formatting for expiry date (MM/YY)
    if (name === 'cardExpiry') {
      value = value.replace(/\D/g, '').substring(0, 4);
      if (value.length >= 2) {
        value = `${value.substring(0, 2)}/${value.substring(2)}`;
      }
    }

    // Restrict CVV
    if (name === 'cardCvv') {
      value = value.replace(/\D/g, '').substring(0, 3);
    }

    setCardDetails((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleUpiChange = (e) => {
    setUpiId(e.target.value);
    if (errors.upiId) setErrors((prev) => ({ ...prev, upiId: '' }));
  };

  const handlePay = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (paymentMethod === 'upi') {
      if (!upiId || !upiId.includes('@')) {
        newErrors.upiId = 'Please enter a valid UPI address (e.g. name@okaxis)';
      }
    } else if (paymentMethod === 'credit_card' || paymentMethod === 'debit_card') {
      const pureCardNo = cardDetails.cardNumber.replace(/\s+/g, '');
      if (pureCardNo.length !== 16) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (cardDetails.cardExpiry.length !== 5) {
        newErrors.cardExpiry = 'Expiry must be in MM/YY format';
      }
      if (cardDetails.cardCvv.length !== 3) {
        newErrors.cardCvv = 'CVV must be 3 digits';
      }
      if (cardDetails.cardName.trim().length < 3) {
        newErrors.cardName = 'Enter cardholder name';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Save payment details in context
    updateSection('payment', {
      method: paymentMethod,
      ...cardDetails,
      upiId
    });

    // Simulate payment transaction loading state
    setTimeout(() => {
      generateBooking(); // Generates booking ID and date
      setLoading(false);
      navigate('/ticket');
    }, 1800);
  };

  const totalAmount = calculateTotal();
  const pkg = booking.selectedPackage;

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <main className="main-content fade-in" style={{ maxWidth: '1000px' }}>
        <StepProgress activeStep={6} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '2rem',
          width: '100%'
        }}>
          {/* Main Checkout Section */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
              borderBottom: '1px solid var(--glass-border)',
              paddingBottom: '0.75rem'
            }}>
              Choose Payment Method
            </h3>

            {/* Payment Method Selector Cards */}
            <div className="payment-methods">
              {[
                { id: 'upi', label: 'UPI / QR', icon: '⚡' },
                { id: 'credit_card', label: 'Credit Card', icon: '💳' },
                { id: 'debit_card', label: 'Debit Card', icon: '🔒' },
                { id: 'net_banking', label: 'Net Banking', icon: '🏦' }
              ].map((method) => (
                <div
                  key={method.id}
                  onClick={() => {
                    setPaymentMethod(method.id);
                    setErrors({});
                  }}
                  className={`pay-method-card ${paymentMethod === method.id ? 'selected' : ''}`}
                >
                  <span className="method-icon">{method.icon}</span>
                  <label>{method.label}</label>
                </div>
              ))}
            </div>

            <form onSubmit={handlePay} noValidate>
              {/* UPI Options */}
              {paymentMethod === 'upi' && (
                <div className="fade-in">
                  <FormInput
                    label="UPI ID Address"
                    type="text"
                    name="upiId"
                    value={upiId}
                    onChange={handleUpiChange}
                    placeholder="e.g. name@okaxis"
                    reminder="Secure payment using BHIM, GooglePay, PhonePe, or Paytm"
                    error={errors.upiId}
                    required
                  />

                  {/* QR Code Scanned Simulation */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px dashed var(--glass-border)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    marginTop: '1.5rem',
                    textAlign: 'center'
                  }}>
                    {/* Glowing QR Scanner */}
                    <div style={{
                      width: '130px',
                      height: '130px',
                      background: '#ffffff',
                      borderRadius: '12px',
                      padding: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 20px rgba(0, 242, 254, 0.15)',
                      position: 'relative'
                    }}>
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=traveltrip@okaxis%26pn=TravelTrip%26am=1%26cu=INR" 
                        alt="UPI Payment QR Code"
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                      {/* Laser scanner effect */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '2px',
                        background: 'var(--accent)',
                        boxShadow: '0 0 10px var(--accent)',
                        animation: 'scannerLaser 2s linear infinite'
                      }} />
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.85rem' }}>
                      Scan QR Code using any UPI App to Pay instantly
                    </span>
                    <style>{`
                      @keyframes scannerLaser {
                        0% { top: 0px; }
                        50% { top: 130px; }
                        100% { top: 0px; }
                      }
                    `}</style>
                  </div>
                </div>
              )}

              {/* Cards Options */}
              {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <FormInput
                    label="Cardholder Name"
                    type="text"
                    name="cardName"
                    value={cardDetails.cardName}
                    onChange={handleCardChange}
                    placeholder="Name exactly as printed on card"
                    error={errors.cardName}
                    required
                  />

                  <FormInput
                    label="Card Number"
                    type="text"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleCardChange}
                    placeholder="0000 0000 0000 0000"
                    error={errors.cardNumber}
                    required
                  />

                  <div className="grid-2">
                    <FormInput
                      label="Expiry Date"
                      type="text"
                      name="cardExpiry"
                      value={cardDetails.cardExpiry}
                      onChange={handleCardChange}
                      placeholder="MM/YY"
                      error={errors.cardExpiry}
                      required
                    />

                    <FormInput
                      label="CVV Code"
                      type="password"
                      name="cardCvv"
                      value={cardDetails.cardCvv}
                      onChange={handleCardChange}
                      placeholder="•••"
                      error={errors.cardCvv}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Net Banking Option */}
              {paymentMethod === 'net_banking' && (
                <div className="fade-in">
                  <div className="form-group">
                    <label htmlFor="bank-select" className="form-label">
                      Select Your Bank
                    </label>
                    <select
                      id="bank-select"
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="assistance-dropdown-styled"
                    >
                      <option style={{ background: '#0b1528' }}>HDFC Bank</option>
                      <option style={{ background: '#0b1528' }}>State Bank of India</option>
                      <option style={{ background: '#0b1528' }}>ICICI Bank</option>
                      <option style={{ background: '#0b1528' }}>Axis Bank</option>
                      <option style={{ background: '#0b1528' }}>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                    You will be redirected to your secure bank gateway to authorize the transaction.
                  </span>
                </div>
              )}

              {/* Secure payment shield */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: 'rgba(16, 185, 129, 0.03)',
                border: '1px solid rgba(16, 185, 129, 0.12)',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                marginTop: '2rem'
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--success)' }}>128-bit SSL Secured Gateway.</strong> Your financial details are fully encrypted and protected.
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
                  onClick={() => navigate('/assistance')}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: 'scaleX(-1)' }}>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                  <span>Previous</span>
                </Button>

                <Button 
                  type="submit"
                  loading={loading}
                  style={{
                    boxShadow: '0 0 20px var(--success-glow)',
                    background: 'var(--grad-primary)'
                  }}
                >
                  {!loading && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="22" x2="12" y2="2"></line>
                      <path d="M12 2L5 9"></path>
                      <path d="M12 2l7 7"></path>
                    </svg>
                  )}
                  <span>Authorize & Pay ₹{totalAmount.toLocaleString('en-IN')}</span>
                </Button>
              </div>
            </form>
          </div>

          {/* Booking Summary Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '1rem'
              }}>
                Order Summary
              </h4>

              {pkg && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{
                    width: '100%',
                    height: '110px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    position: 'relative'
                  }}>
                    <img 
                      src={pkg.image} 
                      alt={pkg.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '0.5rem',
                      left: '0.5rem',
                      background: 'var(--grad-primary)',
                      color: '#030712',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '8px'
                    }}>
                      {pkg.state}
                    </div>
                  </div>

                  <div>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {pkg.name}
                    </h5>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {booking.userDetails.startLocation} → {booking.userDetails.endLocation}
                    </p>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--glass-border)',
                    paddingTop: '0.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Travelers:</span>
                      <strong>
                        {booking.guests.adults + booking.guests.children + booking.guests.infants}
                      </strong>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Departure:</span>
                      <strong>
                        {new Date(booking.dates.startDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </strong>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Return:</span>
                      <strong>
                        {new Date(booking.dates.endDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </strong>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Service add-on:</span>
                      <strong style={{ color: 'var(--primary)' }}>
                        {booking.assistance}
                      </strong>
                    </div>
                  </div>

                  {/* Calculated Breakdown */}
                  <div style={{
                    borderTop: '1px dashed var(--glass-border)',
                    paddingTop: '1rem',
                    marginTop: '0.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline'
                    }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Total Due</span>
                      <span style={{
                        fontSize: '1.4rem',
                        fontWeight: 800,
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)'
                      }}>
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                      All inclusive package, local tourist levies, and assistance booking fees.
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
