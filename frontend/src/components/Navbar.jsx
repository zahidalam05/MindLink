import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
  }, [location]); // Re-check on route change

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar glass">
      <div className="container nav-grid">
        <Link to="/" className="nav-logo">
          Mind<span className="accent">Link</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links-centered">
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link
            to="/chat"
            className={`nav-link ${isActive("/chat") ? "active" : ""}`}
          >
            AI Doctor
          </Link>
          <Link
            to="/talk-to-strangers"
            className={`nav-link ${isActive("/talk-to-strangers") ? "active" : ""}`}
          >
            Talk To Strangers
          </Link>

          {user && user.role === "admin" && ( 
            <Link
              to="/admin"
              className={`nav-link ${isActive("/admin") ? "active" : ""}`}
            >
              Admin
            </Link>
          )}
        </div>

        {/* Desktop Auth */}
        <div className="nav-auth">
          {user ? (
            <Link to="/profile" className="nav-profile-link">
              <div className="profile-mini">
                <div className="mini-avatar">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="profile-info">
                  <span className="profile-name">
                    {user.fullName.split(" ")[0]}
                  </span>
                  <span className="profile-email">{user.email}</span>
                </div>
              </div>
            </Link>
          ) : (
            <Link to="/register" className="nav-register">
              Join Us
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={mobileMenuOpen ? "open" : ""}></span>
          <span className={mobileMenuOpen ? "open" : ""}></span>
          <span className={mobileMenuOpen ? "open" : ""}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-links">
          <Link
            to="/"
            className={`mobile-link ${isActive("/") ? "active" : ""}`}
          >
            <span className="link-icon">🏠</span>
            Home
          </Link>
          <Link
            to="/chat"
            className={`mobile-link ${isActive("/chat") ? "active" : ""}`}
          >
            <span className="link-icon">🤖</span>
            AI Doctor
          </Link>
          <Link
            to="/talk-to-strangers"
            className={`mobile-link ${isActive("/talk-to-strangers") ? "active" : ""}`}
          >
            <span className="link-icon">👥</span>
            Talk To Strangers
          </Link>

          {user && user.role === "admin" && (
            <Link
              to="/admin"
              className={`mobile-link ${isActive("/admin") ? "active" : ""}`}
            >
              <span className="link-icon">🛡️</span>
              Admin
            </Link>
          )}
        </div>
        <div className="mobile-auth">
          {user ? (
            <Link to="/profile" className="mobile-profile">
              <div className="mini-avatar">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <span className="profile-name">{user.fullName}</span>
                <span className="profile-email">{user.email}</span>
              </div>
            </Link>
          ) : (
            <Link to="/register" className="mobile-register">
              Join Us
            </Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .nav-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          position: relative;
        }
        .nav-logo {
          font-size: 2rem;
          font-weight: 800;
          color: var(--neutral-900);
          letter-spacing: -0.04em;
          justify-self: start;
        }
        .nav-logo .accent {
          color: var(--primary);
        }
        .nav-links-centered {
          display: flex;
          gap: 0.5rem;
          align-items: center;
          background: rgba(255, 255, 255, 0.5);
          padding: 0.4rem;
          border-radius: 100px;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
        .nav-link {
          color: var(--neutral-600);
          font-weight: 600;
          font-size: 0.85rem;
          padding: 0.6rem 1rem;
          border-radius: 100px;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: var(--primary);
          background: rgba(99, 102, 241, 0.05);
        }
        .nav-link.active {
          color: var(--primary);
          background: white;
          box-shadow: var(--shadow-sm);
        }
        .nav-auth {
          justify-self: end;
        }
        .nav-register {
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-register:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          background: var(--neutral-900);
        }

        .nav-profile-link {
          text-decoration: none;
          color: inherit;
        }
        .profile-mini {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.4rem 1rem 0.4rem 0.4rem;
          background: white;
          border-radius: 12px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--neutral-200);
          transition: all 0.2s ease;
        }
        .profile-mini:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-md);
        }
        .mini-avatar {
          width: 32px;
          height: 32px;
          background: var(--primary);
          color: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
        }
        .profile-info {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .profile-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--neutral-900);
        }
        .profile-email {
          font-size: 0.7rem;
          color: var(--neutral-500);
        }

        /* Hamburger Menu */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          justify-self: end;
        }
        .hamburger span {
          width: 25px;
          height: 3px;
          background: var(--neutral-900);
          border-radius: 3px;
          transition: all 0.3s ease;
        }
        .hamburger span.open:nth-child(1) {
          transform: rotate(45deg) translate(7px, 7px);
        }
        .hamburger span.open:nth-child(2) {
          opacity: 0;
        }
        .hamburger span.open:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -7px);
        }

        /* Mobile Menu */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 73px;
          left: 0;
          right: 0;
          background: white;
          border-bottom: 1px solid var(--neutral-200);
          box-shadow: var(--shadow-lg);
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        .mobile-menu.open {
          max-height: 600px;
        }
        .mobile-links {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .mobile-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 12px;
          color: var(--neutral-700);
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .mobile-link:hover {
          background: var(--neutral-100);
          color: var(--primary);
        }
        .mobile-link.active {
          background: var(--primary-light);
          color: var(--primary);
        }
        .link-icon {
          font-size: 1.5rem;
        }
        .mobile-auth {
          padding: 1rem;
          border-top: 1px solid var(--neutral-200);
        }
        .mobile-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: var(--neutral-50);
          border-radius: 12px;
          color: inherit;
          text-decoration: none;
        }
        .mobile-profile .mini-avatar {
          width: 40px;
          height: 40px;
          font-size: 1rem;
        }
        .mobile-register {
          display: block;
          text-align: center;
          background: var(--primary);
          color: white;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
        }

        /* Responsive Styles */
        @media (max-width: 1100px) {
          .nav-link {
            font-size: 0.8rem;
            padding: 0.6rem 0.85rem;
          }
        }

        @media (max-width: 900px) {
          .nav-grid {
            grid-template-columns: 1fr auto;
          }
          .nav-links-centered,
          .nav-auth {
            display: none;
          }
          .hamburger {
            display: flex;
          }
          .mobile-menu {
            display: block;
          }
        }

        @media (max-width: 480px) {
          .nav-logo {
            font-size: 1.25rem;
          }
          .profile-info {
            max-width: 150px;
          }
          .profile-email {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
