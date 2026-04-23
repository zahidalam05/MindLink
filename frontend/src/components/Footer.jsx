import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">MindLink</div>
          <p className="disclaimer">
            MindLink is a student project. The information provided is for educational purposes only and not a substitute for professional medical advice, diagnosis, or treatment.
          </p>
          <div className="footer-links">
            <Link to="/developer" className="footer-link">Meet the Developers</Link>
          </div>
          <div className="copyright">
            MindLink © 2026. A safe space for emotional wellbeing.
          </div>
        </div>
      </div>
      <style jsx>{`
        .footer {
          padding: 3rem 0;
          background: white;
          margin-top: 4rem;
          border-top: 1px solid #f3f4f6;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        .footer-content {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .footer-logo {
          font-size: 1.25rem;
          font-weight: 700;
          color: #4f46e5;
        }
        .disclaimer {
          max-width: 600px;
          font-size: 0.85rem;
          color: #6b7280;
          line-height: 1.6;
        }
        .footer-links {
          margin: 0.5rem 0;
        }
        .footer-link {
          color: #4f46e5;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          display: inline-block;
        }
        .footer-link:hover {
          background: rgba(79, 70, 229, 0.1);
          transform: translateY(-2px);
        }
        .copyright {
          font-size: 0.9rem;
          color: #9ca3af;
          margin-top: 1rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
