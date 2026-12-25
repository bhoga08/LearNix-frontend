
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  FiUsers,
  FiSearch,
  FiTrash2,
  FiUser,
  FiPhone,
  FiRefreshCw,
  FiAlertCircle,
  FiX,
  FiHash
} from "react-icons/fi";

import "./Users.css";
import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "./components/AdminNavbar";

const API_URL = "https://my-project-nsjg.onrender.com/api/admin/users";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(API_URL, {
        withCredentials: true
      });

      setUsers(Array.isArray(res.data.users) ? res.data.users : []);

    } catch (err) {
      console.error("Fetch Users Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search users
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) => {
      const username = (user.username || "").toLowerCase();
      const mobile = String(user.mobileNumber || "");
      const userId = String(user._id || "").toLowerCase();

      return (
        username.includes(query) ||
        mobile.toLowerCase().includes(query) ||
        userId.includes(query)
      );
    });
  }, [users, search]);

  // Delete user
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await axios.delete(`${API_URL}/${id}`, {
        withCredentials: true
      });

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );

    } catch (err) {
      console.error("Delete User Error:", err);

      window.alert(
        err.response?.data?.message || "Unable to delete user."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <AdminSidebar
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      {/* Main Content */}
      <main className="users-dashboard">

        {/* Navbar */}
        <AdminNavbar
          toggleSidebar={() => setIsOpen((prev) => !prev)}
          isOpen={isOpen}
        />

        <div className="users-page">

          {/* Page Heading */}
          <div className="users-heading">
            <div>
              <span className="users-eyebrow">
                ADMINISTRATION / USERS
              </span>

              <h1>Users Management</h1>

              <p>
                Manage, monitor and organize all registered users.
              </p>
            </div>

            <button
              className="refresh-btn"
              onClick={fetchUsers}
              disabled={loading}
            >
              <FiRefreshCw className={loading ? "refresh-spinning" : ""} />
              <span>{loading ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>

          {/* Statistics */}
          <div className="users-stats">

            <div className="users-stat-card">
              <div className="users-stat-top">
                <div className="users-stat-icon blue-icon">
                  <FiUsers />
                </div>

                <span className="stat-label">TOTAL USERS</span>
              </div>

              <h2>{users.length}</h2>

              <p>All registered accounts</p>
            </div>

            <div className="users-stat-card">
              <div className="users-stat-top">
                <div className="users-stat-icon green-icon">
                  <FiUser />
                </div>

                <span className="stat-label">SHOWING USERS</span>
              </div>

              <h2>{filteredUsers.length}</h2>

              <p>
                {search ? "Matching search results" : "Currently displayed users"}
              </p>
            </div>

            <div className="users-stat-card">
              <div className="users-stat-top">
                <div className="users-stat-icon purple-icon">
                  <FiSearch />
                </div>

                <span className="stat-label">SEARCH STATUS</span>
              </div>

              <h2>{search ? "Active" : "All"}</h2>

              <p>{search ? "Search filter applied" : "No active filters"}</p>
            </div>

          </div>

          {/* Users Table Card */}
          <section className="users-table-container">

            <div className="table-header">
              <div>
                <div className="table-title-row">
                  <h2>All Users</h2>

                  <span className="users-count-badge">
                    {filteredUsers.length}
                  </span>
                </div>

                <p>View and manage registered accounts</p>
              </div>

              <div className="users-search">
                <FiSearch />

                <input
                  type="text"
                  placeholder="Search name, mobile or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                  <button
                    type="button"
                    className="clear-search"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <FiX />
                  </button>
                )}
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="users-error">
                <FiAlertCircle />

                <div>
                  <strong>Something went wrong</strong>
                  <p>{error}</p>
                </div>

                <button onClick={fetchUsers}>
                  Try Again
                </button>
              </div>
            )}

            {/* Desktop Table */}
            {!error && (
              <div className="users-table-wrapper">

                <table className="users-table">

                  <thead>
                    <tr>
                      <th>USER</th>
                      <th>MOBILE NUMBER</th>
                      <th>USER ID</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>

                    {loading ? (
                      <tr>
                        <td colSpan="4" className="empty-users">
                          <div className="users-loader"></div>
                          Loading users...
                        </td>
                      </tr>
                    ) : filteredUsers.length > 0 ? (

                      filteredUsers.map((user) => (
                        <tr key={user._id}>

                          <td>
                            <div className="user-info">
                              <div className="user-avatar">
                                <FiUser />
                              </div>

                              <div className="user-details">
                                <strong>
                                  {user.username || "Unknown User"}
                                </strong>

                                <small>Registered User</small>
                              </div>
                            </div>
                          </td>

                          <td>
                            <div className="mobile-info">
                              <FiPhone />
                              {user.mobileNumber || "Not available"}
                            </div>
                          </td>

                          <td>
                            <span className="user-id">
                              {user._id?.slice(-8) || "N/A"}
                            </span>
                          </td>

                          <td>
                            <button
                              className="delete-user"
                              onClick={() => deleteUser(user._id)}
                              disabled={deletingId === user._id}
                            >
                              <FiTrash2 />

                              {deletingId === user._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </td>

                        </tr>
                      ))

                    ) : (
                      <tr>
                        <td colSpan="4" className="empty-users">
                          <FiUsers />
                          <strong>No users found</strong>
                          <span>Try changing your search keyword.</span>
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>

              </div>
            )}

            {/* Mobile User Cards */}
            {!error && (
              <div className="mobile-users-list">

                {loading ? (
                  <div className="mobile-empty-state">
                    <div className="users-loader"></div>
                    <p>Loading users...</p>
                  </div>
                ) : filteredUsers.length > 0 ? (

                  filteredUsers.map((user) => (
                    <div className="mobile-user-card" key={user._id}>

                      <div className="mobile-user-top">

                        <div className="user-info">
                          <div className="user-avatar">
                            <FiUser />
                          </div>

                          <div className="user-details">
                            <strong>
                              {user.username || "Unknown User"}
                            </strong>
                            <small>Registered User</small>
                          </div>
                        </div>

                        <span className="mobile-user-status">
                          Registered
                        </span>

                      </div>

                      <div className="mobile-user-meta">

                        <div>
                          <FiPhone />
                          <span>
                            {user.mobileNumber || "Not available"}
                          </span>
                        </div>

                        <div>
                          <FiHash />
                          <span>
                            {user._id?.slice(-8) || "N/A"}
                          </span>
                        </div>

                      </div>

                      <button
                        className="delete-user mobile-delete"
                        onClick={() => deleteUser(user._id)}
                        disabled={deletingId === user._id}
                      >
                        <FiTrash2 />

                        {deletingId === user._id
                          ? "Deleting..."
                          : "Delete User"}
                      </button>

                    </div>
                  ))

                ) : (
                  <div className="mobile-empty-state">
                    <FiUsers />
                    <strong>No users found</strong>
                    <p>Try changing your search keyword.</p>
                  </div>
                )}

              </div>
            )}

            {/* Footer */}
            <div className="table-footer">
              <span>
                Showing <strong>{filteredUsers.length}</strong> of{" "}
                <strong>{users.length}</strong> users
              </span>

              {search && (
                <button onClick={clearSearch}>
                  Clear filters
                </button>
              )}
            </div>

          </section>

        </div>
      </main>
    </div>
  );
};

export default Users;
