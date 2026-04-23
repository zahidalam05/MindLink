import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import zahidImg from '../assets/md-zahid-alam.jpeg';

const Developer = () => {
  const developer = {
    name: 'Md Zahid Alam',
    role: 'Full Stack Developer',
    linkedin: 'https://www.linkedin.com/in/mdzahidalam/', 
    image: zahidImg,
    bio: 'Passionate Full Stack Developer with a focus on building impactful AI-driven solutions and meaningful user experiences.'
  };

  return (
    <div className="developer-page">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="dev-hero">
          <div className="container">
            <h1>Meet the <span className="gradient-text">Developer</span></h1>
            <p className="subtitle">The mind behind MindLink</p>
          </div>
        </section>

        {/* Project Info Section */}
        <section className="project-info">
          <div className="container">
            <div className="info-card glass">
              <h2>About MindLink</h2>
              <p>
                MindLink is a comprehensive mental health and wellness platform designed to provide accessible emotional support. 
                The platform combines cutting-edge AI technology with human connection to create a safe, judgment-free space for mental wellbeing.
              </p>
              <div className="features-grid">
                <div className="feature-item">
                  <span className="feature-icon">🤖</span>
                  <h4>AI Doctor</h4>
                  <p>24/7 compassionate AI-powered emotional support and guidance</p>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">👥</span>
                  <h4>Anonymous Sessions</h4>
                  <p>Connect with real people in safe, moderated group conversations</p>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🧘</span>
                  <h4>Wellness Resources</h4>
                  <p>Curated content on diet, yoga, and holistic mental health practices</p>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔒</span>
                  <h4>Privacy First</h4>
                  <p>End-to-end encryption and complete anonymity for all interactions</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Developers Section - Single Card Centered */}
        <section className="developers-section">
          <div className="container">
            <div className="developer-showcase">
              <div className="developer-card glass animate-fade-in">
                <div className="dev-image-wrapper">
                  <img src={developer.image} alt={developer.name} className="dev-image" />
                </div>
                <div className="dev-info">
                  <div className="role-badge">{developer.role}</div>
                  <h3>{developer.name}</h3>
                  <p className="dev-bio">{developer.bio}</p>
                  
                  <div className="dev-social">
                    <a 
                      href={developer.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="linkedin-btn"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Home */}
        <section className="back-section">
          <div className="container">
            <Link to="/" className="cta-btn primary">Back to Home</Link>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .developer-page {
          overflow-x: hidden;
          background: linear-gradient(180deg, #f9fafb 0%, #ffffff 100%);
        }

        /* Hero Section */
        .dev-hero {
          padding: 8rem 0 5rem;
          text-align: center;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: white;
          position: relative;
        }
        .dev-hero h1 {
          font-size: 4.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -0.04em;
          color: #ffffff;
        }
        .dev-hero .subtitle {
          font-size: 1.5rem;
          color: #94a3b8;
          font-weight: 500;
        }

        /* Project Info Section */
        .project-info {
          padding: 5rem 0;
          margin-top: -3rem;
          position: relative;
          z-index: 2;
        }
        .info-card {
          padding: 4rem;
          border-radius: 40px;
          max-width: 1000px;
          margin: 0 auto;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
        }
        .info-card h2 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: var(--neutral-900);
        }
        .info-card > p {
          font-size: 1.2rem;
          line-height: 1.8;
          color: var(--neutral-700);
          margin-bottom: 4rem;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
        }
        .feature-item {
          text-align: center;
        }
        .feature-icon {
          font-size: 3.5rem;
          display: block;
          margin-bottom: 1.5rem;
        }
        .feature-item h4 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          color: var(--neutral-900);
        }
        .feature-item p {
          font-size: 1rem;
          color: var(--neutral-600);
          line-height: 1.6;
        }

        /* Developers Section */
        .developers-section {
          padding: 5rem 0;
          background: var(--neutral-50);
        }
        .developer-showcase {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
        }
        .developer-card {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 4rem;
          padding: 4rem;
          border-radius: 40px;
          background: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.08);
          backdrop-filter: blur(20px);
        }
        .dev-image-wrapper {
          flex-shrink: 0;
          width: 250px;
          height: 250px;
          border-radius: 32px;
          overflow: hidden;
          border: 4px solid var(--primary-light);
          box-shadow: var(--shadow-2xl);
        }
        .dev-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .dev-info {
          flex: 1;
        }
        .role-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .dev-info h3 {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: var(--neutral-900);
          letter-spacing: -0.02em;
        }
        .dev-bio {
          font-size: 1.15rem;
          color: var(--neutral-600);
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }
        .linkedin-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          background: #0077b5;
          color: white;
          border-radius: 16px;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .linkedin-btn:hover {
          background: #005885;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 119, 181, 0.2);
        }

        /* Back Section */
        .back-section {
          padding: 4rem 0 6rem;
          text-align: center;
        }
        .cta-btn.primary {
          padding: 1.25rem 3rem;
          background: var(--neutral-900);
          color: white;
          border-radius: 20px;
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .cta-btn.primary:hover {
          background: var(--primary);
          transform: translateY(-3px);
          box-shadow: var(--shadow-xl);
        }

        .gradient-text {
          background: linear-gradient(90deg, #818cf8, #c084fc, #f472b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .developer-card {
            flex-direction: column;
            padding: 3rem 2rem;
            text-align: center;
            gap: 2.5rem;
          }
          .dev-image-wrapper {
            width: 200px;
            height: 200px;
          }
          .dev-info h3 {
            font-size: 2.5rem;
          }
        }
        @media (max-width: 640px) {
          .dev-hero h1 {
            font-size: 3rem;
          }
          .info-card {
            padding: 2.5rem 1.5rem;
          }
          .info-card h2 {
            font-size: 2rem;
          }
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Developer;
