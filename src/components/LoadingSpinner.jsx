import React from 'react';

export default function LoadingSpinner({ message = 'Processing…' }) {
  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="spinner" aria-hidden="true" />
        <p className="loading-message">{message}</p>
      </div>
    </div>
  );
}
