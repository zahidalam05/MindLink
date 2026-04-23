import React from 'react';
import { Link } from 'react-router-dom';
import placeholderImg from '../assets/image.png';

const EmotionCard = ({ title, image, active = false, path = "#" }) => {
  return (
    <Link to={active ? path : "#"} className={`emotion-card ${!active ? 'inactive' : ''}`}>
      <div className="card-image">
        <img src={image || placeholderImg} alt={title} className="placeholder-fix" />
        <div className="card-overlay"></div>
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <p className="card-hint">{active ? 'Understand this' : 'Coming soon'}</p>
      </div>
      <style jsx>{`
        .emotion-card {
          background: white;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
          border: 1px solid var(--neutral-100);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .emotion-card:hover {
          transform: translateY(-12px);
          box-shadow: var(--shadow-xl);
          border-color: var(--primary-light);
        }
        .inactive {
          cursor: default;
          opacity: 0.7;
          filter: grayscale(0.5);
        }
        .inactive:hover {
          transform: none;
          box-shadow: var(--shadow-md);
        }
        .card-image {
          height: 180px;
          position: relative;
          background: var(--primary-light);
          overflow: hidden;
        }
        .placeholder-fix {
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* Frame the subjects better, avoiding the top browser UI parts of the screenshot */
          object-position: center 20%; 
          filter: contrast(1.1) brightness(0.9);
          opacity: 0.85;
          transition: transform 0.6s ease;
        }
        .emotion-card:hover .placeholder-fix {
          transform: scale(1.1);
        }
        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.1) 100%);
        }
        .card-content {
          padding: 1.75rem;
          text-align: center;
        }
        .card-content h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.4rem;
          color: var(--neutral-900);
        }
        .card-hint {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
      `}</style>
    </Link>
  );
};

export default EmotionCard;
