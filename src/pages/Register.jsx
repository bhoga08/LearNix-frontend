import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  const [formData, setFormData] = useState({
    username: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Form Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobileNumber.trim())) {
      newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Register + Automatic Login

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const registerResponse = await axios.post(
        "https://my-project-nsjg.onrender.com/api/v1/users/register",
        {
          username: formData.username.trim(),
          mobileNumber: formData.mobileNumber.trim(),
          password: formData.password,
        },
        { withCredentials: true },
      );

      const loginResponse = await axios.post(
        "https://my-project-nsjg.onrender.com/api/v1/users/login",
        {
          username: formData.username.trim(),
          password: formData.password,
        },
        { withCredentials: true },
      );

      const { user } = loginResponse.data.data;

      if (loginResponse.data.success && user) {
        setPopupType("success");
        setPopupMessage("Your account has been created successfully!");
        setShowPopup(true);

        setFormData({
          username: "",
          mobileNumber: "",
          password: "",
          confirmPassword: "",
        });

        setTimeout(() => {
          navigate(user.role === "admin" ? "/admin" : "/app-home", {
            replace: true,
          });
        }, 2000);
      } else {
        throw new Error("Automatic login failed.");
      }
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);

      setPopupType("error");
      setPopupMessage(
        error.response?.data?.message ||
          error.message ||
          "Registration failed. Please try again.",
      );
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      {showPopup && (
  <div className="register-popup-overlay">
    <div className={`register-popup ${popupType}`}>
      <div className="popup-icon">
        {popupType === "success" ? "✓" : "✕"}
      </div>

      <h2>
        {popupType === "success"
          ? "Congratulations!"
          : "Oops! Something went wrong"}
      </h2>

      <p>{popupMessage}</p>

      {popupType === "success" && (
        <span>Redirecting to your dashboard...</span>
      )}

      {popupType === "error" && (
        <button onClick={() => setShowPopup(false)}>
          Try Again
        </button>
      )}
    </div>
  </div>
)}
      <form className="register-card" onSubmit={onSubmit}>
        <h1 className="register-heading">
          Create your <span className="highlight">Learnix</span> Account
        </h1>

        <p className="register-subtext">
          Join now and track your learning journey 🚀
        </p>

        {/* Username */}
        <label>Username</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter username"
          className="register-input"
        />

        {errors.username && <p className="error">{errors.username}</p>}

        {/* Mobile Number */}
        <label>Mobile Number</label>
        <input
          type="tel"
          name="mobileNumber"
          value={formData.mobileNumber}
          onChange={handleChange}
          placeholder="Enter 10-digit mobile number"
          className="register-input"
          maxLength={10}
        />

        {errors.mobileNumber && <p className="error">{errors.mobileNumber}</p>}

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
          className="register-input"
        />

        {errors.password && <p className="error">{errors.password}</p>}

        {/* Confirm Password */}
        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password"
          className="register-input"
        />

        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}

        {/* Register Button */}
        <button type="submit" className="register-button" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>

        {/* Footer */}
        <div className="register-footer-text">
          Already have an account?{" "}
          <Link to="/login" className="register-link">
            Login here
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
