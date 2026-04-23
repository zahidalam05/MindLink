import React, { useState, useEffect } from "react";
import axios from "../utils/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);
  const [remarkText, setRemarkText] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const [usersRes] = await Promise.all([
        axios.get("/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setUsers(usersRes.data);
    } catch (error) {
      console.error("Error fetching admin data:", error);
      if (error.response && error.response.status === 403) {
        alert("Access denied. Admin only.");
        navigate("/");
      }
    } finally {
      setLoading(false);
    }
  };



  const handleFlagUser = async (userId) => {
    if (
      !window.confirm(
        "Are you sure you want to increase the complaint flags for this user?",
      )
    )
      return;
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `/api/admin/users/${userId}/flag`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      fetchData();
    } catch (error) {
      console.error("Error flagging user:", error);
      alert(error.response?.data?.message || "Failed to flag user");
    }
  };

  const handleBanUser = async (userId) => {
    if (
      !window.confirm(
        "Are you sure you want to BAN this user? This action will prevent them from logging in.",
      )
    )
      return;
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `/api/admin/users/${userId}/ban`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      fetchData();
    } catch (error) {
      console.error("Error banning user:", error);
      alert(error.response?.data?.message || "Failed to ban user");
    }
  };

  return (
    <div className="admin-dashboard">
      <Navbar />
      <div
        className="container"
        style={{ paddingTop: "100px", paddingBottom: "50px" }}
      >
        <header className="dashboard-header">
          <h1>
            Admin <span className="gradient-text">Dashboard</span>
          </h1>
          <div className="tabs">

            <button
              className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
              onClick={() => setActiveTab("users")}
            >
              User Moderation
            </button>

          </div>
        </header>

        {loading ? (
          <div className="loading">Loading dashboard data...</div>
        ) : (
          <div className="dashboard-content">

            {activeTab === "users" && (
              <div className="users-section">
                <h2>User Moderation ({users.length})</h2>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>User ID</th>
                        <th>Name / Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                        <th>Flags</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user._id}
                          className={user.isBanned ? "banned-row" : ""}
                        >
                          <td>
                            <small>{user._id}</small>
                          </td>
                          <td>
                            {user.fullName}
                            <br />
                            <small>{user.email}</small>
                          </td>
                          <td>{user.role}</td>
                          <td>
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            {user.complaintFlag > 0 && (
                              <span className="flag-count">
                                {user.complaintFlag}
                              </span>
                            )}
                            {user.complaintFlag >= 3 && (
                              <span className="warning-badge">High Risk</span>
                            )}
                          </td>
                          <td>
                            <span
                              className={`badge ${user.isBanned ? "danger" : "success"}`}
                            >
                              {user.isBanned ? "Banned" : "Active"}
                            </span>
                          </td>
                          <td>
                            {user.role !== "admin" && !user.isBanned && (
                              <div className="action-buttons">
                                <button
                                  className="flag-btn"
                                  onClick={() => handleFlagUser(user._id)}
                                  title="Increase Flag Count"
                                >
                                  Flag +
                                </button>
                                <button
                                  className="ban-btn"
                                  onClick={() => handleBanUser(user._id)}
                                  title="Ban User"
                                >
                                  🚫 Ban
                                </button>
                              </div>
                            )}
                            {user.isBanned && <span>-</span>}
                            {user.role === "admin" && <span>Admin</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}


          </div>
        )}
      </div>
      <Footer />

      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: var(--neutral-50);
        }
        .dashboard-header {
          margin-bottom: 2rem;
        }
        .dashboard-header h1 {
          font-size: 2.5rem;
          color: var(--neutral-900);
          margin-bottom: 1.5rem;
        }
        .tabs {
          display: flex;
          gap: 1rem;
          border-bottom: 1px solid var(--neutral-200);
        }
        .tab-btn {
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-weight: 600;
          color: var(--neutral-600);
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-btn.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        .dashboard-content {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .table-responsive {
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }
        .admin-table th,
        .admin-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid var(--neutral-200);
        }
        .admin-table th {
          background: var(--neutral-50);
          font-weight: 700;
          color: var(--neutral-700);
        }
        .admin-table tr:hover {
          background: var(--neutral-50);
        }
        .banned-row {
          background: rgba(239, 68, 68, 0.05);
        }

        .badge {
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }
        .badge.success {
          background: #d1fae5;
          color: #059669;
        }
        .badge.pending {
          background: #fef3c7;
          color: #d97706;
        }
        .badge.danger {
          background: #fee2e2;
          color: #dc2626;
        }

        .warning-badge {
          display: inline-block;
          margin-left: 0.5rem;
          background: #fee2e2;
          color: #dc2626;
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 700;
        }

        .action-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .remark-input {
          padding: 0.5rem;
          border: 1px solid var(--neutral-300);
          border-radius: 6px;
          font-size: 0.85rem;
        }
        .resolve-btn {
          padding: 0.5rem 1rem;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 0.85rem;
          cursor: pointer;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }
        .flag-btn {
          padding: 0.4rem 0.8rem;
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fcd34d;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.85rem;
        }
        .ban-btn {
          padding: 0.4rem 0.8rem;
          background: #fee2e2;
          color: #dc2626;
          border: 1px solid #fca5a5;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.85rem;
        }
        .flag-btn:hover {
          background: #fde68a;
        }
        .ban-btn:hover {
          background: #fecaca;
        }
        .meet-link-wrapper {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--neutral-100);
          padding: 0.25rem 0.5rem;
          border-radius: 8px;
          border: 1px solid var(--neutral-200);
        }
        .meet-link-input {
          background: transparent;
          border: none;
          font-size: 0.75rem;
          color: var(--neutral-700);
          width: 120px;
          cursor: text;
          text-overflow: ellipsis;
        }
        .meet-link-input:focus {
          outline: none;
        }
        .copy-mini-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.9rem;
          padding: 2px;
          border-radius: 4px;
          transition: background 0.2s;
        }
        .copy-mini-btn:hover {
          background: var(--neutral-200);
        }
        .no-link {
          font-size: 0.8rem;
          color: var(--neutral-400);
          font-style: italic;
        }

        .gradient-text {
          background: linear-gradient(90deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
