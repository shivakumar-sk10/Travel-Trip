import React, { createContext, useState, useContext, useEffect } from 'react';

const BookingContext = createContext();

const initialBookingState = {
  // Login Page info
  user: {
    email: '',
    isLoggedIn: false
  },
  // Step 1: User Details
  userDetails: {
    name: '',
    startLocation: '',
    endLocation: ''
  },
  // Step 2: Date Selection
  dates: {
    startDate: '',
    endDate: ''
  },
  // Step 3: Guest Details
  guests: {
    adults: 1, // Default 1 adult
    children: 0,
    infants: 0
  },
  // Step 4: Tourist Places Selection
  selectedPackage: null, // { id, name, description, image, basePrice }
  // Step 5: Travel Assistance Dropdown
  assistance: 'Flight Booking', // Default Flight Booking
  // Step 6: Payment Details
  payment: {
    method: 'upi', // upi, credit_card, debit_card, net_banking
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    upiId: 'traveltrip@okaxis'
  },
  // Step 7: Confirmation Ticket
  bookingId: '',
  bookingDate: ''
};

export const BookingProvider = ({ children }) => {
  const [booking, setBooking] = useState(() => {
    const saved = localStorage.getItem('travel_trip_booking');
    return saved ? JSON.parse(saved) : initialBookingState;
  });

  useEffect(() => {
    localStorage.setItem('travel_trip_booking', JSON.stringify(booking));
  }, [booking]);

  const updateSection = (section, data) => {
    setBooking((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data
      }
    }));
  };

  const selectPackage = (pkg) => {
    setBooking((prev) => ({
      ...prev,
      selectedPackage: pkg
    }));
  };

  const setAssistance = (option) => {
    setBooking((prev) => ({
      ...prev,
      assistance: option
    }));
  };

  const generateBooking = () => {
    const randomId = 'TT-' + Math.floor(100000 + Math.random() * 900000) + '-' + ['DEL', 'BOM', 'BLR', 'MAA', 'GOI'][Math.floor(Math.random() * 5)];
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    setBooking((prev) => ({
      ...prev,
      bookingId: randomId,
      bookingDate: today
    }));
    return randomId;
  };

  const resetBooking = () => {
    setBooking({
      ...initialBookingState,
      user: {
        ...booking.user // Keep user logged in
      }
    });
  };

  const logout = () => {
    setBooking(initialBookingState);
    localStorage.removeItem('travel_trip_booking');
  };

  // Helper validation methods to check if steps are completed for green ticks
  const isDetailsStepValid = () => {
    return (
      booking.userDetails.name.trim().length >= 2 &&
      booking.userDetails.startLocation.trim().length >= 2 &&
      booking.userDetails.endLocation.trim().length >= 2
    );
  };

  const isDatesStepValid = () => {
    return (
      booking.dates.startDate !== '' &&
      booking.dates.endDate !== '' &&
      new Date(booking.dates.endDate) >= new Date(booking.dates.startDate)
    );
  };

  const isGuestsStepValid = () => {
    return booking.guests.adults > 0;
  };

  const isPackageStepValid = () => {
    return booking.selectedPackage !== null;
  };

  const isAssistanceStepValid = () => {
    return booking.assistance !== '';
  };

  const isPaymentStepValid = () => {
    if (booking.bookingId) return true;
    
    if (booking.payment.method === 'upi') {
      return booking.payment.upiId.trim().includes('@');
    }
    
    if (booking.payment.method === 'credit_card' || booking.payment.method === 'debit_card') {
      return (
        booking.payment.cardNumber.replace(/\s+/g, '').length === 16 &&
        booking.payment.cardExpiry.length === 5 &&
        booking.payment.cardCvv.length === 3 &&
        booking.payment.cardName.trim().length >= 3
      );
    }
    
    return true; // net banking is simulated
  };

  // Dynamic pricing calculation based on passenger structure:
  // - Adults: 100% of package basePrice
  // - Children: 50% of package basePrice
  // - Infants: 10% of package basePrice
  const calculateTotal = () => {
    if (!booking.selectedPackage) return 0;
    const base = booking.selectedPackage.basePrice;
    const adultsCost = booking.guests.adults * base;
    const childrenCost = booking.guests.children * base * 0.5;
    const infantsCost = booking.guests.infants * base * 0.1;
    return Math.round(adultsCost + childrenCost + infantsCost);
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateSection,
        selectPackage,
        setAssistance,
        generateBooking,
        resetBooking,
        logout,
        isDetailsStepValid,
        isDatesStepValid,
        isGuestsStepValid,
        isPackageStepValid,
        isAssistanceStepValid,
        isPaymentStepValid,
        calculateTotal
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
