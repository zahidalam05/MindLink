import React from 'react';

const PrimaryButton = ({ children, onClick, loading, type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`primary-button ${loading ? 'loading' : ''}`}
    >
      {loading ? 'Processing...' : children}

      <style jsx>{`
        .primary-button {
          width: 100%;
          padding: 0.9rem;
          border-radius: 14px;
          background: #4f46e5;
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          margin-top: 0.5rem;
        }
        .primary-button:hover:not(:disabled) {
          background: #4338ca;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
        }
        .primary-button:active:not(:disabled) {
          transform: translateY(0);
        }
        .primary-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .loading {
          position: relative;
        }
      `}</style>
    </button>
  );
};

export default PrimaryButton;
