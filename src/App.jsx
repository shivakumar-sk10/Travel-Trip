import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BookingProvider, useBooking } from './context/BookingContext';
import Login from './pages/Login';
import UserDetails from './pages/UserDetails';
import DateSelection from './pages/DateSelection';
import GuestDetails from './pages/GuestDetails';
import TouristPlaces from './pages/TouristPlaces';
import TravelAssistance from './pages/TravelAssistance';
import Payment from './pages/Payment';
import ConfirmationTicket from './pages/ConfirmationTicket';

// Professional route guard component
function ProtectedRoute({ children }) {
  const { booking } = useBooking();
  return booking.user.isLoggedIn ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Portal Route */}
          <Route path="/" element={<Login />} />

          {/* Secure Wizard Routes */}
          <Route 
            path="/user-details" 
            element={
              <ProtectedRoute>
                <UserDetails />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dates" 
            element={
              <ProtectedRoute>
                <DateSelection />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/guests" 
            element={
              <ProtectedRoute>
                <GuestDetails />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/places" 
            element={
              <ProtectedRoute>
                <TouristPlaces />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/assistance" 
            element={
              <ProtectedRoute>
                <TravelAssistance />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/payment" 
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ticket" 
            element={
              <ProtectedRoute>
                <ConfirmationTicket />
              </ProtectedRoute>
            } 
          />

          {/* Fallback to main secure login portal */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}
