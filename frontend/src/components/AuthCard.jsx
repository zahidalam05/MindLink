import React from 'react';

const AuthCard = ({ children, title, subtitle }) => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="app-logo">MindLink</h1>
          <p className="app-tagline">A safe space for emotional wellbeing</p>
          <div className="auth-titles">
            <h2 className="auth-title">{title}</h2>
            <p className="auth-subtitle">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>

      <style jsx>{`
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 1.5rem;
          width: 100%;
        }
        .auth-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 24px;
          padding: 2.5rem;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .app-logo {
          font-size: 2.2rem;
          font-weight: 700;
          color: #4f46e5;
          margin: 0;
          letter-spacing: -0.02em;
        }
        .app-tagline {
          font-size: 0.9rem;
          color: #6366f1;
          margin: 0.2rem 0 1.5rem 0;
          opacity: 0.8;
        }
        .auth-titles {
          margin-top: 1.5rem;
        }
        .auth-title {
          font-size: 1.8rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }
        .auth-subtitle {
          font-size: 1rem;
          color: #6b7280;
          margin: 0.4rem 0 0 0;
        }
      `}</style>
    </div>
  );
};

export default AuthCard;
