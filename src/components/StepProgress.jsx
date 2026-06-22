import React from 'react';
import { useBooking } from '../context/BookingContext';

const steps = [
  { id: 1, label: 'Details' },
  { id: 2, label: 'Dates' },
  { id: 3, label: 'Guests' },
  { id: 4, label: 'Places' },
  { id: 5, label: 'Assistance' },
  { id: 6, label: 'Payment' },
  { id: 7, label: 'Ticket' }
];

export default function StepProgress({ activeStep }) {
  const {
    isDetailsStepValid,
    isDatesStepValid,
    isGuestsStepValid,
    isPackageStepValid,
    isAssistanceStepValid,
    isPaymentStepValid
  } = useBooking();

  // Determine if a step index (1-indexed) is completed (strictly less than activeStep)
  const isStepCompleted = (stepId) => {
    return stepId < activeStep;
  };

  // Calculate percentage for the active progress line
  const activePercentage = ((activeStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="steps-wrapper">
      <div className="steps-container">
        {/* Progress Line Bar */}
        <div className="steps-bar">
          <div 
            className="steps-bar-active" 
            style={{ width: `${activePercentage}%` }}
          />
        </div>

        {/* Step Nodes */}
        {steps.map((step) => {
          const completed = isStepCompleted(step.id);
          const active = step.id === activeStep;
          let nodeClass = '';
          if (completed) nodeClass = 'completed';
          else if (active) nodeClass = 'active';

          return (
            <div key={step.id} className={`step-node ${nodeClass}`}>
              <div className="step-circle">
                {completed ? (
                  // Green Tick Icon
                  <svg 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              
              {/* Responsive step label */}
              <span className="step-label" style={{
                fontSize: '0.75rem',
                whiteSpace: 'nowrap'
              }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mini Inline Mobile Indicator */}
      <style>{`
        @media (max-width: 580px) {
          .step-label {
            display: none !important;
          }
          .step-node.active .step-label {
            display: block !important;
            position: absolute;
            top: 42px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(11, 21, 40, 0.95);
            padding: 0.2rem 0.6rem;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.08);
            z-index: 10;
          }
        }
      `}</style>
    </div>
  );
}
