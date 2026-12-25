import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "./components/AdminNavbar";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSessions: 0,
    totalGoals: 0,
    activeUsers: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch dashboard data
  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        "https://my-project-nsjg.onrender.com/api/admin/dashboard",
        { withCredentials: true }
      );

      setStats((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Close sidebar on Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    sessionStorage.removeItem("accessToken");

    setSidebarOpen(false);
    navigate("/login", { replace: true });
  };

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "users",
      color: "blue",
    },
    {
      title: "Total Sessions",
      value: stats.totalSessions,
      icon: "sessions",
      color: "purple",
    },
    {
      title: "Total Goals",
      value: stats.totalGoals,
      icon: "goals",
      color: "green",
    },
    {
      title: "Active Users",
      value: stats.activeUsers,
      icon: "active",
      color: "orange",
    },
  ];

  return (
    <div className="admin-layout">

      {/* Mobile Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="admin-dashboard">

        <AdminNavbar
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
          onRefresh={fetchDashboard}
          onLogout={handleLogout}
          loading={loading}
        />

        {/* Page Heading */}
        <section className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">OVERVIEW</p>
            <h1>Admin Dashboard</h1>
            <p className="dashboard-subtitle">
              Welcome back! Here's what's happening with Learnix.
            </p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchDashboard}
            disabled={loading}
          >
            <span className={loading ? "refresh-icon spinning" : "refresh-icon"}>
              ↻
            </span>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </section>

        {/* Error Message */}
        {error && (
          <div className="dashboard-error" role="alert">
            <span>{error}</span>
            <button onClick={fetchDashboard}>Retry</button>
          </div>
        )}

        {/* Statistics */}
        <section className="stats-container">

          {statCards.map((card) => (
            <article
              className={`stat-card ${card.color}`}
              key={card.title}
            >
              <div className="stat-top">
                <div>
                  <h2>{card.title}</h2>
                  <p className="stat-description">Platform overview</p>
                </div>

                <div className="stat-icon">
                  {card.icon === "users" && "♙"}
                  {card.icon === "sessions" && "◷"}
                  {card.icon === "goals" && "◎"}
                  {card.icon === "active" && "↗"}
                </div>
              </div>

              <div className="stat-value">
                {loading ? (
                  <span className="loading-placeholder">---</span>
                ) : (
                  Number(card.value || 0).toLocaleString("en-IN")
                )}
              </div>
            </article>
          ))}

        </section>

        {/* Bottom Information */}
        <section className="dashboard-info">
          <div>
            <h3>Platform Status</h3>
            <p>Your Learnix administration panel is ready.</p>
          </div>

          <span className="status-indicator">
            <span className="status-dot" />
            Dashboard
          </span>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
