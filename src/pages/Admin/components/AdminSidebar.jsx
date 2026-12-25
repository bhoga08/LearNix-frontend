import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiBook,
  FiTarget,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiX,
} from "react-icons/fi";

import "./AdminSidebar.css";

const AdminSidebar = ({
  isOpen,
  closeSidebar,
  onLogout,
}) => {
  const navigate = useNavigate();

  // Close sidebar using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSidebar?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [closeSidebar]);

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: <FiHome />, end: true },
    { name: "Users", path: "/admin/users", icon: <FiUsers /> },
    { name: "Sessions", path: "/admin/sessions", icon: <FiBook /> },
    { name: "Goals", path: "/admin/goals", icon: <FiTarget /> },
    { name: "Analytics", path: "/admin/analytics", icon: <FiBarChart2 /> },
    { name: "Settings", path: "/admin/settings", icon: <FiSettings /> },
  ];

  const handleLogout = () => {
    closeSidebar?.();

    if (onLogout) {
      onLogout();
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${isOpen ? "open" : ""}`}
        aria-label="Admin navigation"
      >

        {/* Logo */}
        <div className="sidebar-logo">

          <div className="logo-icon">L</div>

          <div className="logo-content">
            <h2>Learnix</h2>
            <p>ADMIN PANEL</p>
          </div>

          <button
            className="sidebar-close-btn"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <FiX />
          </button>

        </div>

        {/* Navigation */}
        <div className="sidebar-navigation">

          <p className="sidebar-heading">MAIN MENU</p>

          <nav>
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `admin-link ${isActive ? "active" : ""}`
                }
                onClick={closeSidebar}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

        </div>

        {/* Bottom Section */}
        <div className="sidebar-bottom">

          <div className="sidebar-help">
            <h4>Learnix Admin</h4>
            <p>Manage your platform efficiently.</p>
          </div>

          <button
            className="admin-link logout"
            onClick={handleLogout}
          >
            <span className="sidebar-icon">
              <FiLogOut />
            </span>
            <span>Logout</span>
          </button>

        </div>

      </aside>
    </>
  );
};

export default AdminSidebar;
