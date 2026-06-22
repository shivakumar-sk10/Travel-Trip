import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import StepProgress from '../components/StepProgress';
import Button from '../components/Button';
import Navbar from '../components/Navbar';

export default function DateSelection() {
  const { booking, updateSection } = useBooking();
  const navigate = useNavigate();

  // Load state from context or initialize
  const [startDate, setStartDate] = useState(booking.dates.startDate || '');
  const [endDate, setEndDate] = useState(booking.dates.endDate || '');

  // Monthly navigation calendar states
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (booking.dates.startDate) {
      return new Date(booking.dates.startDate);
    }
    return new Date();
  });

  const [error, setError] = useState('');

  // Calendar calculations
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth(); // 0-11
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayIndex = (y, m) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayIndex(year, month);

  // Generate date string YYYY-MM-DD
  const formatDateString = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const todayStr = () => {
    const t = new Date();
    return formatDateString(t.getFullYear(), t.getMonth(), t.getDate());
  };

  // Navigating months
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Handling calendar cell click
  const handleDateClick = (dateStr) => {
    setError('');

    // If both dates are already selected, or no dates are selected:
    // Reset selection and make this the start date.
    if ((startDate && endDate) || (!startDate && !endDate)) {
      setStartDate(dateStr);
      setEndDate('');
    } 
    // If only start date is selected:
    else if (startDate && !endDate) {
      if (dateStr < startDate) {
        // If they click an earlier date, make it the new start date
        setStartDate(dateStr);
      } else {
        // Otherwise, set it as the end date
        setEndDate(dateStr);
      }
    }
  };

  // Check if a date string is selected as Start Date
  const isStart = (dateStr) => startDate === dateStr;

  // Check if a date string is selected as End Date
  const isEnd = (dateStr) => endDate === dateStr;

  // Check if a date string is in the selected range
  const isInRange = (dateStr) => {
    if (!startDate || !endDate) return false;
    return dateStr > startDate && dateStr < endDate;
  };

  // Check if date is in the past (prior to today)
  const isPast = (dateStr) => {
    return dateStr < todayStr();
  };

  const handleNext = () => {
    if (!startDate) {
      setError('Please select your departure date from the calendar');
      return;
    }
    if (!endDate) {
      setError('Please select your return date from the calendar');
      return;
    }

    // Save selected range in central context state
    updateSection('dates', { startDate, endDate });
    navigate('/guests');
  };

  const formattedDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Generate blank grids and date grids for calendar
  const cells = [];
  // Blanks
  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(<div key={`blank-${i}`} style={{ opacity: 0 }} />);
  }
  // Days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = formatDateString(year, month, d);
    const disabled = isPast(dateStr);
    const start = isStart(dateStr);
    const end = isEnd(dateStr);
    const range = isInRange(dateStr);

    let cellStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      aspectRatio: '1',
      borderRadius: '50%',
      fontSize: '0.9rem',
      fontWeight: '500',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'var(--transition-bounce)',
      position: 'relative',
      userSelect: 'none',
      color: disabled ? 'var(--text-muted)' : 'var(--text-primary)',
      opacity: disabled ? 0.3 : 1
    };

    let backgroundOverlay = null;

    if (start) {
      cellStyle.background = 'var(--grad-primary)';
      cellStyle.color = '#030712';
      cellStyle.fontWeight = '700';
      cellStyle.boxShadow = '0 0 15px rgba(0, 242, 254, 0.4)';
    } else if (end) {
      cellStyle.background = 'var(--grad-secondary)';
      cellStyle.color = '#ffffff';
      cellStyle.fontWeight = '700';
      cellStyle.boxShadow = '0 0 15px rgba(255, 0, 127, 0.4)';
    } else if (range) {
      cellStyle.borderRadius = '0%';
      cellStyle.background = 'rgba(0, 242, 254, 0.08)';
      cellStyle.color = 'var(--primary)';
      cellStyle.borderTop = '1px dashed rgba(0, 242, 254, 0.3)';
      cellStyle.borderBottom = '1px dashed rgba(0, 242, 254, 0.3)';
    }

    cells.push(
      <div
        key={`day-${d}`}
        style={cellStyle}
        onClick={() => !disabled && handleDateClick(dateStr)}
        className={!disabled ? 'calendar-day-hover' : ''}
      >
        {d}
      </div>
    );
  }

  // Calculate duration
  const totalDays = startDate && endDate
    ? Math.ceil(Math.abs(new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1
    : 0;

  return (
    <div className="app-container">
      <Navbar />

      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <main className="main-content fade-in">
        <StepProgress activeStep={2} />

        <div className="glass-card" style={{ maxWidth: '700px' }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Choose Travel Dates
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Select departure and return dates on the interactive virtual calendar below.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              background: 'rgba(255, 8, 68, 0.1)',
              border: '1px solid rgba(255, 8, 68, 0.2)',
              borderRadius: '12px',
              padding: '0.75rem',
              color: '#ff4f79',
              textAlign: 'center',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.5rem'
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Interactive Selection Output Badges */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {/* Departure Info Box */}
            <div style={{
              background: startDate ? 'rgba(0, 242, 254, 0.03)' : 'rgba(255, 255, 255, 0.01)',
              border: '1px solid ' + (startDate ? 'rgba(0, 242, 254, 0.2)' : 'var(--glass-border)'),
              borderRadius: '12px',
              padding: '0.85rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.2rem'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                🛫 Departure Date
              </span>
              <strong style={{ fontSize: '0.95rem', color: startDate ? 'var(--primary)' : 'var(--text-muted)' }}>
                {startDate ? formattedDate(startDate) : 'Select on Calendar'}
              </strong>
            </div>

            {/* Return Info Box */}
            <div style={{
              background: endDate ? 'rgba(255, 0, 127, 0.03)' : 'rgba(255, 255, 255, 0.01)',
              border: '1px solid ' + (endDate ? 'rgba(255, 0, 127, 0.2)' : 'var(--glass-border)'),
              borderRadius: '12px',
              padding: '0.85rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.2rem'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                🛬 Return Date
              </span>
              <strong style={{ fontSize: '0.95rem', color: endDate ? '#ff007f' : 'var(--text-muted)' }}>
                {endDate ? formattedDate(endDate) : 'Select on Calendar'}
              </strong>
            </div>
          </div>

          {/* VIRTUAL CALENDAR WIDGET */}
          <div style={{
            background: 'rgba(11, 21, 40, 0.4)',
            border: '1px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.2)'
          }}>
            {/* Calendar Controls */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <button
                type="button"
                onClick={handlePrevMonth}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
                className="calendar-btn-hover"
              >
                ‹
              </button>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 600,
                color: 'var(--text-primary)'
              }}>
                {monthNames[month]} {year}
              </h3>

              <button
                type="button"
                onClick={handleNextMonth}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
                className="calendar-btn-hover"
              >
                ›
              </button>
            </div>

            {/* Calendar Weekday Names */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              textAlign: 'center',
              marginBottom: '0.75rem',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              <div>Su</div>
              <div>Mo</div>
              <div>Tu</div>
              <div>We</div>
              <div>Th</div>
              <div>Fr</div>
              <div>Sa</div>
            </div>

            {/* Calendar Grid Cells */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '0.35rem',
              rowGap: '0.5rem'
            }}>
              {cells}
            </div>
          </div>

          {/* Range Duration Banner */}
          {totalDays > 0 && (
            <div style={{
              background: 'rgba(0, 242, 254, 0.03)',
              border: '1px solid rgba(0, 242, 254, 0.1)',
              padding: '0.85rem 1rem',
              borderRadius: '12px',
              marginTop: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem',
              color: 'var(--primary)',
              justifyContent: 'center'
            }}>
              <span>🗓️ Travel Duration: <strong>{totalDays} Days</strong></span>
            </div>
          )}

          {/* Navigation Buttons */}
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
              onClick={() => navigate('/user-details')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: 'scaleX(-1)' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
              <span>Previous</span>
            </Button>

            <Button type="button" onClick={handleNext}>
              <span>Select Guests</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Button>
          </div>
        </div>
      </main>

      {/* Styled Hover rules inside page */}
      <style>{`
        .calendar-day-hover:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          color: var(--text-primary) !important;
          transform: scale(1.1) !important;
        }
        .calendar-btn-hover:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(255, 255, 255, 0.2) !important;
        }
      `}</style>
    </div>
  );
}
