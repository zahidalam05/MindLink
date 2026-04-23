import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SessionCard from "../components/SessionCard";
import CreateSessionModal from "../components/CreateSessionModal";


const TalkToStrangers = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isJoining, setIsJoining] = useState(null); // stores session ID being joined
  const [isCreating, setIsCreating] = useState(false); // prevents double submission
  const [showPastSessions, setShowPastSessions] = useState(false); // for collapsible past sessions

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isAuthenticated = !!token;

  // Get current user ID for session ownership identification
  const currentUser = localStorage.getItem("user");
  let currentUserId = null;

  if (currentUser) {
    try {
      const userObj = JSON.parse(currentUser);
      // Handle both 'id' and '_id' properties
      currentUserId = userObj._id || userObj.id;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
    }
  } else if (token) {
    // Fallback: decode JWT token to get user ID
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      currentUserId = payload.userId || payload.id || payload._id;
      console.log("Extracted user ID from token:", currentUserId);
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  }

  console.log("TalkToStrangers - Current User ID:", currentUserId);

  const fetchSessions = async () => {
    try {
      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};
      const response = await axios.get("/api/sessions", config);

      // Defensive check: ensure response.data is an array
      if (Array.isArray(response.data)) {
        setSessions(response.data);
      } else {
        console.warn("API returned non-array data:", response.data);
        setSessions([]);
      }
    } catch (error) {
      console.error("Error fetching sessions:", error);
      setSessions([]); // Reset to empty array on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
    // Refresh sessions every minute to handle expiration
    const interval = setInterval(fetchSessions, 60000);
    return () => clearInterval(interval);
  }, [token]);

  const handleCreateSession = async (formData) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (isCreating) return; // Prevent double submission

    setIsCreating(true);
    try {
      await axios.post("/api/sessions", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsModalOpen(false);
      fetchSessions();
    } catch (error) {
      alert(error.response?.data?.message || "Error creating session");
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinSession = async (sessionId) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setIsJoining(sessionId);
    try {
      await axios.post(
        `/api/sessions/${sessionId}/join`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchSessions();
    } catch (error) {
      alert(error.response?.data?.message || "Error joining session");
    } finally {
      setIsJoining(null);
    }
  };

  return (
    <div className="talk-to-strangers-page">
      <Navbar />

      {/* Hero Section */}
      <div className="hero-section">
        <div className="container">
          <header className="page-header">
            <div className="hero-badge">Anonymous Support</div>
            <h1>
              Talk to a <span className="gradient-text">Stranger</span>
            </h1>
            <p className="intro-text">
              "Sometimes, talking to a stranger can help more than we expect.
              This space is designed for open, respectful conversations."
            </p>
            <button
              className="create-btn"
              onClick={() =>
                isAuthenticated ? setIsModalOpen(true) : navigate("/login")
              }
            >
              + Create a Session
            </button>
          </header>
        </div>
      </div>

      <main className="main-content">
        <div className="container">
          {/* Main Content Layout with Active Sessions in Middle */}
          <div className="content-layout">
            {/* Left Space - For future content or spacing */}
            <div className="left-space"></div>

            {/* Active Sessions - Middle Section */}
            <section className="sessions-section">
              <div className="section-header-row">
                <h2>Active Sessions</h2>
                <button
                  className="refresh-btn"
                  onClick={fetchSessions}
                  title="Refresh Sessions"
                >
                  🔄
                </button>
              </div>

              {loading ? (
                <div className="loading-state">Loading sessions...</div>
              ) : (
                (() => {
                  // Separate active and past sessions
                  const activeSessions = sessions.filter(
                    (session) => !session.isPast,
                  );
                  const pastSessions = sessions.filter(
                    (session) => session.isPast,
                  );

                  return (
                    <>
                      {/* Active Sessions Grid */}
                      {activeSessions.length > 0 ? (
                        <div className="sessions-grid">
                          {activeSessions.map((session) => (
                            <SessionCard
                              key={session._id}
                              session={session}
                              onJoin={handleJoinSession}
                              isJoining={isJoining === session._id}
                              currentUserId={currentUserId}
                              isPast={false}
                            />
                          ))}
                          {/* Placeholder for spacing/future sessions */}
                          <div className="session-placeholder"></div>
                        </div>
                      ) : (
                        <div className="empty-state glass">
                          <p>
                            No active sessions available. Create one to get
                            started.
                          </p>
                        </div>
                      )}

                      {/* Past Sessions Section - Collapsible */}
                      {pastSessions.length > 0 && (
                        <div className="past-sessions-section">
                          <div
                            className="collapsible-header"
                            onClick={() =>
                              setShowPastSessions(!showPastSessions)
                            }
                          >
                            <h3>Past Sessions ({pastSessions.length})</h3>
                            <span className="toggle-icon">
                              {showPastSessions ? "▼" : "▶"}
                            </span>
                          </div>

                          {showPastSessions && (
                            <div className="sessions-grid">
                              {pastSessions.map((session) => (
                                <SessionCard
                                  key={session._id}
                                  session={session}
                                  onJoin={handleJoinSession}
                                  isJoining={false}
                                  currentUserId={currentUserId}
                                  isPast={true}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  );
                })()
              )}
            </section>

            {/* Right Space - For future sessions */}
            <div className="right-space"></div>
          </div>
        </div>
      </main>

      {/* How it Works - Bottom Section Above Footer */}
      <section className="how-it-works-bottom">
        <div className="container">
          <div className="guide-content glass">
            <div className="guide-header">
              <h2>
                How MindLink <span className="gradient-text">Works</span>
              </h2>
              <p>
                We've built a secure environment for meaningful human
                connection.
              </p>
            </div>

            <div className="steps-container-horizontal">
              <div className="step-card">
                <div className="step-icon">📝</div>
                <h3>Create or Choose</h3>
                <p>
                  Start a new discussion on a topic you care about, or browse
                  existing sessions.
                </p>
              </div>
              <div className="step-card">
                <div className="step-icon">⏳</div>
                <h3>Wait for Others</h3>
                <p>
                  Meeting links appear automatically once at least 2 people have
                  joined.
                </p>
              </div>
              <div className="step-card">
                <div className="step-icon">🤝</div>
                <h3>Connect & Share</h3>
                <p>
                  Join the secure meeting and engage in a respectful, anonymous
                  conversation.
                </p>
              </div>
            </div>

            <div className="guide-footer">
              <p>
                <strong>Note:</strong> All sessions are anonymous. No personal
                names are shown.
              </p>
            </div>
          </div>
        </div>
      </section>



      <CreateSessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateSession}
        isCreating={isCreating}
      />



      <Footer />

      <style jsx>{`
        .talk-to-strangers-page {
          min-height: 100vh;
          background: var(--neutral-50);
        }
        .hero-section {
          padding: 6rem 0 3rem;
          background: radial-gradient(
            circle at top right,
            rgba(99, 102, 241, 0.05),
            transparent 40%
          );
        }
        .page-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }
        .page-header h1 {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          letter-spacing: -0.04em;
          color: var(--neutral-900);
        }
        .gradient-text {
          background: linear-gradient(90deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .intro-text {
          font-size: 1.25rem;
          color: var(--neutral-600);
          margin-bottom: 3rem;
          line-height: 1.6;
        }
        .create-btn {
          padding: 1.1rem 2.5rem;
          border-radius: 18px;
          border: none;
          background: var(--neutral-900);
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-lg);
        }
        .create-btn:hover {
          background: var(--primary);
          transform: translateY(-3px);
          box-shadow: var(--shadow-xl);
        }

        .main-content {
          padding-bottom: 4rem;
        }

        .content-layout {
          display: grid;
          grid-template-columns: 1fr minmax(320px, 1200px) 1fr;
          gap: 2rem;
          align-items: start;
        }

        .left-space,
        .right-space {
          min-height: 100px;
        }

        .sessions-section {
          padding: 4rem 0;
          margin-bottom: 4rem;
        }
        .section-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .section-header-row h2 {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--neutral-900);
        }
        .refresh-btn {
          background: white;
          border: 1px solid var(--neutral-200);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          font-size: 1.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .refresh-btn:hover {
          border-color: var(--primary);
          transform: rotate(180deg);
        }

        .sessions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2.5rem;
        }
        .session-placeholder {
          /* Ensures the grid looks balanced even with few sessions */
          min-height: 100px;
        }

        .loading-state,
        .empty-state {
          text-align: center;
          padding: 5rem 2rem;
          border-radius: 40px;
          font-size: 1.25rem;
          color: var(--neutral-600);
          background: rgba(255, 255, 255, 0.4);
        }

        /* Past Sessions Section */
        .past-sessions-section {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 2px solid var(--neutral-200);
        }

        .collapsible-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 2rem;
        }

        .collapsible-header:hover {
          background: rgba(255, 255, 255, 0.8);
          transform: translateY(-2px);
        }

        .collapsible-header h3 {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--neutral-700);
          margin: 0;
        }

        .toggle-icon {
          font-size: 1.25rem;
          color: var(--neutral-600);
          transition: transform 0.2s ease;
        }

        /* How it Works - Bottom Section Above Footer */
        .how-it-works-bottom {
          padding: 6rem 0 8rem;
          background: radial-gradient(
            circle at bottom left,
            rgba(99, 102, 241, 0.05),
            transparent 40%
          );
        }
        .guide-content {
          padding: 4rem 3rem;
          border-radius: 40px;
          text-align: center;
        }
        .guide-header {
          margin-bottom: 4rem;
        }
        .guide-header h2 {
          font-size: 2.75rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .guide-header p {
          font-size: 1.25rem;
          color: var(--neutral-600);
        }

        .steps-container-horizontal {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .step-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          padding: 2rem;
          border-radius: 24px;
          transition: transform 0.3s ease;
        }
        .step-card:hover {
          transform: translateY(-8px);
        }
        .step-icon {
          font-size: 3rem;
          background: var(--primary-light);
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          margin-bottom: 0.5rem;
        }
        .step-card h3 {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .step-card p {
          font-size: 1rem;
          color: var(--neutral-600);
          line-height: 1.6;
        }
        .guide-footer {
          padding-top: 2rem;
          border-top: 1px solid var(--neutral-200);
          font-size: 1rem;
          color: var(--neutral-600);
        }

        @media (max-width: 1200px) {
          .content-layout {
            grid-template-columns: 1fr;
          }
          .left-space,
          .right-space {
            display: none;
          }
          .sessions-section {
            padding: 4rem 1rem;
          }
        }

        @media (max-width: 1024px) {
          .steps-container-horizontal {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .page-header h1 {
            font-size: 3rem;
          }
          .guide-content {
            padding: 3rem 2rem;
          }
        }
        @media (max-width: 640px) {
          .sessions-grid {
            grid-template-columns: 1fr;
          }
          .guide-header h2 {
            font-size: 2.25rem;
          }
        }

        /* Complaint Section Styles */
        .complaint-section {
          padding: 4rem 0;
          background: var(--neutral-50);
        }
        .complaint-content {
          padding: 3rem;
          border-radius: 30px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
        .complaint-header h2 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .complaint-header p {
          font-size: 1.1rem;
          color: var(--neutral-600);
          margin-bottom: 2rem;
        }
        .complaint-buttons {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .view-complaints-btn,
        .book-complaint-btn {
          padding: 0.9rem 2rem;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .view-complaints-btn {
          background: transparent;
          border: 2px solid var(--neutral-300);
          color: var(--neutral-700);
        }
        .view-complaints-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .book-complaint-btn {
          background: var(--neutral-900);
          color: white;
          border: none;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .book-complaint-btn:hover {
          background: var(--primary);
          transform: translateY(-2px);
          box-shadow: 0 8px 12px rgba(99, 102, 241, 0.2);
        }
        @media (max-width: 640px) {
          .complaint-buttons {
            flex-direction: column;
            gap: 1rem;
          }
          .complaint-content {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default TalkToStrangers;
