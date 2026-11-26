import React from "react";

export default function LoadingOverlay({ loading, error, onRetry }) {
  if (!loading && !error) return null;
  return (
    <div className="loading-overlay" data-testid="loading-overlay">
      {loading && (
        <div className="spinner" aria-label="Loading map data" />
      )}
      {error && (
        <div className="error-box">
          <p>{error}</p>
          {onRetry && (
            <button type="button" className="retry-button" onClick={onRetry}>
              Retry
            </button>
          )}
        </div>
      )}
    </div>
  );
}
