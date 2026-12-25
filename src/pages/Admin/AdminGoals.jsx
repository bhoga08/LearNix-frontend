
import React, { useEffect, useMemo, useState } from "react";

import {
  FiTarget,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiSearch,
  FiPlus,
  FiMoreVertical,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiUsers,
  FiRefreshCw
} from "react-icons/fi";

import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "../Admin/components/AdminNavbar";

import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal
} from "./goalsService";

import "./Goals.css";

const initialForm = {
  title: "",
  userName: "",
  description: "",
  dueDate: "",
  status: "Pending",
  priority: "Medium"
};

const Goals = () => {
  const [goals, setGoals] = useState([]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 6;

  // Load goals
  const fetchGoals = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getGoals();
      setGoals(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Goals fetch error:", err);
      setError("Unable to load goals. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  // Statistics
  const stats = useMemo(() => ({
    total: goals.length,
    completed: goals.filter(g => g.status === "Completed").length,
    progress: goals.filter(g => g.status === "In Progress").length,
    pending: goals.filter(g => g.status === "Pending").length
  }), [goals]);

  // Search and filters
  const filteredGoals = useMemo(() => {
    return goals.filter(goal => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        goal.title?.toLowerCase().includes(searchValue) ||
        goal.userName?.toLowerCase().includes(searchValue) ||
        goal.description?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || goal.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || goal.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [goals, search, statusFilter, priorityFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredGoals.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedGoals = filteredGoals.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const startItem = filteredGoals.length
    ? (safePage - 1) * itemsPerPage + 1
    : 0;

  const endItem = Math.min(
    safePage * itemsPerPage,
    filteredGoals.length
  );

  // Open add modal
  const openAddModal = () => {
    setFormData(initialForm);
    setSelectedGoal(null);
    setModalMode("add");
    setModalOpen(true);
    setActiveMenu(null);
  };

  // Open edit modal
  const openEditModal = goal => {
    setSelectedGoal(goal);
    setFormData({
      title: goal.title || "",
      userName: goal.userName || "",
      description: goal.description || "",
      dueDate: goal.dueDate || "",
      status: goal.status || "Pending",
      priority: goal.priority || "Medium"
    });

    setModalMode("edit");
    setModalOpen(true);
    setActiveMenu(null);
  };

  // Open details modal
  const openViewModal = goal => {
    setSelectedGoal(goal);
    setModalMode("view");
    setModalOpen(true);
    setActiveMenu(null);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setSelectedGoal(null);
    setFormData(initialForm);
  };

  // Handle form inputs
  const handleChange = e => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Create or update goal
  const handleSubmit = async e => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.userName.trim()) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (modalMode === "edit" && selectedGoal) {
        const updated = await updateGoal(
          selectedGoal._id,
          formData
        );

        setGoals(prev =>
          prev.map(goal =>
            goal._id === selectedGoal._id
              ? updated
              : goal
          )
        );
      } else {
        const newGoal = await createGoal(formData);
        setGoals(prev => [newGoal, ...prev]);
        setCurrentPage(1);
      }

      setModalOpen(false);
      setSelectedGoal(null);
      setFormData(initialForm);
    } catch (err) {
      console.error("Goal save error:", err);
      setError("Unable to save goal. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Delete goal
  const handleDelete = async goal => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${goal.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteGoal(goal._id);

      setGoals(prev =>
        prev.filter(item => item._id !== goal._id)
      );

      setActiveMenu(null);
    } catch (err) {
      console.error("Goal delete error:", err);
      setError("Unable to delete goal. Please try again.");
    }
  };

  const getStatusClass = status => {
    switch (status) {
      case "Completed":
        return "completed";

      case "In Progress":
        return "in-progress";

      default:
        return "pending";
    }
  };

  const getPriorityClass = priority => {
    switch (priority) {
      case "High":
        return "high";

      case "Low":
        return "low";

      default:
        return "medium";
    }
  };

  const handleSearch = value => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = value => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handlePriorityFilter = value => {
    setPriorityFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="admin-layout">

      <AdminSidebar
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <main className="admin-dashboard goals-page">

        <AdminNavbar
          toggleSidebar={() => setSidebarOpen(prev => !prev)}
          isOpen={sidebarOpen}
        />

        <div className="goals-content">

          {/* Header */}
          <div className="goals-header">
            <div>
              <span className="goals-eyebrow">
                LEARNIX ADMINISTRATION
              </span>

              <h1>Goals Management</h1>

              <p>
                Manage, monitor and organize student learning goals.
              </p>
            </div>

            <button
              className="add-goal-btn"
              onClick={openAddModal}
            >
              <FiPlus />
              Create New Goal
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="goals-error">
              <FiAlertCircle />
              {error}
              <button onClick={() => setError("")}>
                <FiX />
              </button>
            </div>
          )}

          {/* Stats */}
          <section className="goals-stats">

            <div className="goal-stat-card">
              <div className="goal-stat-icon total">
                <FiTarget />
              </div>
              <div>
                <span>Total Goals</span>
                <h2>{stats.total}</h2>
              </div>
            </div>

            <div className="goal-stat-card">
              <div className="goal-stat-icon completed">
                <FiCheckCircle />
              </div>
              <div>
                <span>Completed</span>
                <h2>{stats.completed}</h2>
              </div>
            </div>

            <div className="goal-stat-card">
              <div className="goal-stat-icon progress">
                <FiClock />
              </div>
              <div>
                <span>In Progress</span>
                <h2>{stats.progress}</h2>
              </div>
            </div>

            <div className="goal-stat-card">
              <div className="goal-stat-icon pending">
                <FiAlertCircle />
              </div>
              <div>
                <span>Pending</span>
                <h2>{stats.pending}</h2>
              </div>
            </div>

          </section>

          {/* Goals Table Section */}
          <section className="goals-table-section">

            <div className="goals-table-header">
              <div>
                <h2>All Goals</h2>
                <p>View and manage all student goals.</p>
              </div>

              <button
                className="goals-refresh-btn"
                onClick={fetchGoals}
                disabled={loading}
              >
                <FiRefreshCw className={loading ? "spin" : ""} />
                Refresh
              </button>
            </div>

            {/* Filters */}
            <div className="goals-toolbar">

              <div className="goals-search">
                <FiSearch />
                <input
                  type="text"
                  placeholder="Search goals or users..."
                  value={search}
                  onChange={e => handleSearch(e.target.value)}
                />
              </div>

              <div className="goals-filters">

                <select
                  value={statusFilter}
                  onChange={e => handleStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <select
                  value={priorityFilter}
                  onChange={e => handlePriorityFilter(e.target.value)}
                >
                  <option value="All">All Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>

              </div>

            </div>

            {/* Table */}
            <div className="goals-table-wrapper">

              <table className="goals-table">

                <thead>
                  <tr>
                    <th>GOAL</th>
                    <th>ASSIGNED USER</th>
                    <th>DUE DATE</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (
                    <tr>
                      <td colSpan="6" className="goals-empty">
                        Loading goals...
                      </td>
                    </tr>
                  ) : paginatedGoals.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="goals-empty">
                        <FiTarget />
                        <strong>No goals found</strong>
                        <span>
                          Try changing your search or filters.
                        </span>
                      </td>
                    </tr>
                  ) : (
                    paginatedGoals.map(goal => (
                      <tr key={goal._id}>

                        <td>
                          <div className="goal-name-cell">
                            <div className="goal-row-icon">
                              <FiTarget />
                            </div>

                            <div>
                              <strong>{goal.title}</strong>
                              <span>{goal.description}</span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="goal-user-cell">
                            <div className="goal-avatar">
                              {goal.userName?.charAt(0)?.toUpperCase() || "U"}
                            </div>
                            <span>{goal.userName}</span>
                          </div>
                        </td>

                        <td>
                          <div className="goal-date">
                            <FiCalendar />
                            {goal.dueDate
                              ? new Date(
                                  `${goal.dueDate}T00:00:00`
                                ).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric"
                                })
                              : "Not set"}
                          </div>
                        </td>

                        <td>
                          <span className={`priority-badge ${getPriorityClass(goal.priority)}`}>
                            {goal.priority}
                          </span>
                        </td>

                        <td>
                          <span className={`goal-status ${getStatusClass(goal.status)}`}>
                            <span></span>
                            {goal.status}
                          </span>
                        </td>

                        <td>
                          <div className="goal-actions">

                            <button
                              title="View"
                              onClick={() => openViewModal(goal)}
                            >
                              <FiEye />
                            </button>

                            <button
                              title="Edit"
                              onClick={() => openEditModal(goal)}
                            >
                              <FiEdit2 />
                            </button>

                            <button
                              title="Delete"
                              className="delete-action"
                              onClick={() => handleDelete(goal)}
                            >
                              <FiTrash2 />
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>

            {/* Pagination */}
            <div className="goals-pagination">

              <span>
                Showing {startItem}–{endItem} of {filteredGoals.length} goals
              </span>

              <div className="pagination-controls">

                <button
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                >
                  <FiChevronLeft />
                </button>

                <span>
                  Page {safePage} of {totalPages}
                </span>

                <button
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                >
                  <FiChevronRight />
                </button>

              </div>

            </div>

          </section>

        </div>

        {/* Add / Edit / View Modal */}
        {modalOpen && (
          <div
            className="goal-modal-overlay"
            onMouseDown={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >

            <div className="goal-modal">

              <div className="goal-modal-header">

                <div>
                  <h2>
                    {modalMode === "add"
                      ? "Create New Goal"
                      : modalMode === "edit"
                      ? "Edit Goal"
                      : "Goal Details"}
                  </h2>

                  <p>
                    {modalMode === "view"
                      ? "View student goal information."
                      : "Enter the details below to manage this goal."}
                  </p>
                </div>

                <button
                  className="modal-close-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  <FiX />
                </button>

              </div>

              {modalMode === "view" ? (

                <div className="goal-details">

                  <div className="detail-item">
                    <span>Goal Title</span>
                    <strong>{selectedGoal?.title}</strong>
                  </div>

                  <div className="detail-item">
                    <span>Assigned User</span>
                    <strong>{selectedGoal?.userName}</strong>
                  </div>

                  <div className="detail-item">
                    <span>Description</span>
                    <p>{selectedGoal?.description || "No description"}</p>
                  </div>

                  <div className="detail-grid">
                    <div className="detail-item">
                      <span>Due Date</span>
                      <strong>{selectedGoal?.dueDate || "Not set"}</strong>
                    </div>

                    <div className="detail-item">
                      <span>Priority</span>
                      <strong>{selectedGoal?.priority}</strong>
                    </div>

                    <div className="detail-item">
                      <span>Status</span>
                      <strong>{selectedGoal?.status}</strong>
                    </div>
                  </div>

                  <button
                    className="modal-submit-btn"
                    onClick={() => openEditModal(selectedGoal)}
                  >
                    <FiEdit2 />
                    Edit Goal
                  </button>

                </div>

              ) : (

                <form
                  className="goal-form"
                  onSubmit={handleSubmit}
                >

                  <div className="form-group">
                    <label>Goal Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter goal title"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Assigned User *</label>
                    <input
                      type="text"
                      name="userName"
                      value={formData.userName}
                      onChange={handleChange}
                      placeholder="Enter student name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Write goal description..."
                      rows="3"
                    />
                  </div>

                  <div className="form-grid">

                    <div className="form-group">
                      <label>Due Date</label>
                      <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>Priority</label>
                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                  </div>

                  <div className="goal-form-actions">

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={closeModal}
                      disabled={saving}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="modal-submit-btn"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving..."
                        : modalMode === "edit"
                        ? "Save Changes"
                        : "Create Goal"}
                    </button>

                  </div>

                </form>

              )}

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default Goals;
