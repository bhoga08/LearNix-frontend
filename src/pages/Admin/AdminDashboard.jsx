
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  FiUsers,
  FiBookOpen,
  FiTarget,
  FiActivity,
  FiRefreshCw,
  FiTrendingUp,
  FiBarChart2,
  FiPieChart,
  FiAlertCircle
} from "react-icons/fi";

import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "./components/AdminNavbar";
import "./AdminDashboard.css";

const API_URL = "https://my-project-nsjg.onrender.com/api/admin/dashboard";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSessions: 0,
    totalGoals: 0,
    activeUsers: 0
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing dashboard API
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(API_URL, {
        withCredentials: true
      });

      setStats({
        totalUsers: Number(res.data.totalUsers) || 0,
        totalSessions: Number(res.data.totalSessions) || 0,
        totalGoals: Number(res.data.totalGoals) || 0,
        activeUsers: Number(res.data.activeUsers) || 0
      });

    } catch (err) {
      console.error("Dashboard API Error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Chart data from actual API response
  const chartData = useMemo(() => [
    {
      label: "Users",
      value: stats.totalUsers,
      color: "#6366f1"
    },
    {
      label: "Sessions",
      value: stats.totalSessions,
      color: "#06b6d4"
    },
    {
      label: "Goals",
      value: stats.totalGoals,
      color: "#f59e0b"
    },
    {
      label: "Active Users",
      value: stats.activeUsers,
      color: "#10b981"
    }
  ], [stats]);

  const maxValue = Math.max(
    ...chartData.map(item => item.value),
    1
  );

  // Active / Inactive calculation
  const activeUsers = Math.min(
    stats.activeUsers,
    stats.totalUsers
  );

  const inactiveUsers = Math.max(
    stats.totalUsers - activeUsers,
    0
  );

  const activePercentage = stats.totalUsers
    ? Math.round((activeUsers / stats.totalUsers) * 100)
    : 0;

  const inactivePercentage = 100 - activePercentage;

  // Analytics cards
  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <FiUsers />,
      color: "purple",
      description: "Registered users"
    },
    {
      title: "Total Sessions",
      value: stats.totalSessions,
      icon: <FiBookOpen />,
      color: "cyan",
      description: "Learning sessions"
    },
    {
      title: "Total Goals",
      value: stats.totalGoals,
      icon: <FiTarget />,
      color: "orange",
      description: "Created goals"
    },
    {
      title: "Active Users",
      value: stats.activeUsers,
      icon: <FiActivity />,
      color: "green",
      description: "Currently active"
    }
  ];

  return (
    <div className="admin-layout">

      <AdminSidebar
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <main className="admin-dashboard">

        <AdminNavbar
          toggleSidebar={() => setSidebarOpen(prev => !prev)}
          isOpen={sidebarOpen}
        />

        <div className="dashboard-content">

          {/* Dashboard Header */}
          <div className="dashboard-header">
            <div>
              <span className="dashboard-eyebrow">
                LEARNIX ADMINISTRATION
              </span>

              <h1>Dashboard Overview</h1>

              <p>
                Monitor your platform's performance and analytics.
              </p>
            </div>

            <button
              className="refresh-btn"
              onClick={fetchDashboard}
              disabled={loading}
            >
              <FiRefreshCw className={loading ? "spin" : ""} />
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="dashboard-error">
              <FiAlertCircle />
              <span>{error}</span>
            </div>
          )}

          {/* Analytics Cards */}
          <section className="dashboard-stats">

            {statCards.map((card, index) => (
              <div
                className="stat-card"
                key={index}
              >
                <div className="stat-card-top">
                  <div className={`stat-icon ${card.color}`}>
                    {card.icon}
                  </div>

                  <span className="stat-label">
                    {card.title}
                  </span>
                </div>

                <h2>
                  {card.value.toLocaleString("en-IN")}
                </h2>

                <p>{card.description}</p>
              </div>
            ))}

          </section>

          {/* Analytics Section */}
          <section className="analytics-section">

            <div className="section-heading">
              <div>
                <h2>Platform Analytics</h2>
                <p>Overview based on your dashboard data.</p>
              </div>

              <div className="live-indicator">
                <span></span>
                Live data
              </div>
            </div>

            <div className="analytics-grid">

              {/* Bar Chart */}
              <div className="analytics-card">

                <div className="chart-heading">
                  <div>
                    <div className="chart-icon">
                      <FiBarChart2 />
                    </div>

                    <h3>Platform Statistics</h3>
                    <p>Comparison of platform metrics</p>
                  </div>
                </div>

                <div className="bar-chart">

                  {chartData.map((item, index) => {
                    const height = (item.value / maxValue) * 100;

                    return (
                      <div className="bar-item" key={index}>

                        <div className="bar-value">
                          {item.value.toLocaleString("en-IN")}
                        </div>

                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{
                              height: `${height}%`,
                              background: item.color
                            }}
                          />
                        </div>

                        <span className="bar-label">
                          {item.label}
                        </span>

                      </div>
                    );
                  })}

                </div>

              </div>

              {/* Donut Chart */}
              <div className="analytics-card">

                <div className="chart-heading">
                  <div>
                    <div className="chart-icon">
                      <FiPieChart />
                    </div>

                    <h3>User Activity</h3>
                    <p>Active and inactive users</p>
                  </div>
                </div>

                <div className="donut-wrapper">

                  <div
                    className="donut-chart"
                    style={{
                      background: `conic-gradient(
                        #10b981 0% ${activePercentage}%,
                        #e5e7eb ${activePercentage}% 100%
                      )`
                    }}
                  >
                    <div className="donut-inner">
                      <h2>{activePercentage}%</h2>
                      <span>Active</span>
                    </div>
                  </div>

                </div>

                <div className="donut-legend">

                  <div className="legend-item">
                    <div className="legend-left">
                      <span className="legend-dot active-dot"></span>
                      <span>Active Users</span>
                    </div>

                    <strong>
                      {activeUsers.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="legend-item">
                    <div className="legend-left">
                      <span className="legend-dot inactive-dot"></span>
                      <span>Inactive Users</span>
                    </div>

                    <strong>
                      {inactiveUsers.toLocaleString("en-IN")}
                    </strong>
                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* Bottom Section */}
          <section className="dashboard-bottom">

            <div className="bottom-card">
              <div className="bottom-card-icon">
                <FiTrendingUp />
              </div>

              <div>
                <h3>Platform Performance</h3>
                <p>
                  Your dashboard is displaying the latest available
                  statistics from the Learnix API.
                </p>
              </div>
            </div>

            <div className="bottom-card summary-card">
              <h3>Quick Summary</h3>

              <div className="summary-row">
                <span>Total registered users</span>
                <strong>{stats.totalUsers}</strong>
              </div>

              <div className="summary-row">
                <span>Learning sessions</span>
                <strong>{stats.totalSessions}</strong>
              </div>

              <div className="summary-row">
                <span>Created goals</span>
                <strong>{stats.totalGoals}</strong>
              </div>

              <div className="summary-row">
                <span>Active user percentage</span>
                <strong>{activePercentage}%</strong>
              </div>
            </div>

          </section>

          <footer className="dashboard-footer">
            <p>© {new Date().getFullYear()} Learnix. Admin Dashboard.</p>
          </footer>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
