import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  const userData = localStorage.getItem('user');
  const token = localStorage.getItem('token');

  if (!token || !userData) {
    navigate('/login');
    return;
  }

  try {
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
  } catch (error) {
    console.error('Invalid user data in localStorage, redirecting to login.');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  }
}, [navigate]);


  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <Navbar />
      
      <main className="profile-main">
        <div className="container">
          <div className="profile-card glass">
            <div className="profile-header">
              <div className="avatar">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <h1>{user.fullName}</h1>
              <p className="email">{user.email}</p>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-value">Active</span>
                <span className="stat-label">Member Status</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{new Date().toLocaleDateString()}</span>
                <span className="stat-label">Last Login</span>
              </div>
            </div>

            <div className="profile-actions">
              <button onClick={() => navigate('/')} className="action-btn secondary">Back to Home</button>
              <button onClick={handleLogout} className="action-btn logout">Logout</button>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .profile-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.05), transparent 40%),
                      radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.05), transparent 40%);
        }
        .profile-main {
          flex: 1;
          padding: 6rem 0;
          display: flex;
          align-items: center;
        }
        .profile-card {
          max-width: 500px;
          margin: 0 auto;
          padding: 3rem;
          border-radius: 40px;
          text-align: center;
        }
        .profile-header {
          margin-bottom: 2.5rem;
        }
        .avatar {
          width: 100px;
          height: 100px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          font-weight: 800;
          margin: 0 auto 1.5rem;
          box-shadow: var(--shadow-xl);
        }
        .profile-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          color: var(--neutral-900);
        }
        .email {
          color: var(--neutral-600);
          font-size: 1.1rem;
        }
        .profile-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 3rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 20px;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .stat-value {
          font-weight: 700;
          color: var(--primary);
          font-size: 1.1rem;
        }
        .stat-label {
          font-size: 0.85rem;
          color: var(--neutral-500);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .profile-actions {
          display: flex;
          gap: 1rem;
        }
        .action-btn {
          flex: 1;
          padding: 1rem;
          border-radius: 16px;
          font-weight: 700;
          font-size: 1rem;
          transition: all 0.2s ease;
          cursor: pointer;
          border: none;
        }
        .action-btn.secondary {
          background: var(--neutral-100);
          color: var(--neutral-900);
        }
        .action-btn.logout {
          background: #fee2e2;
          color: #ef4444;
        }
        .action-btn:hover {
          transform: translateY(-2px);
          filter: brightness(0.95);
        }
      `}</style>
    </div>
  );
};

export default Profile;
