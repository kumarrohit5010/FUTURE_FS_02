
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  ArrowLeft
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const SetupAdmin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    setupKey: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/auth/setup`,
        {
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          setupKey: formData.setupKey
        }
      );

      setSuccess(
        response.data.message || "Admin account created successfully!"
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        setupKey: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Admin registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <BriefcaseBusiness size={30} />
        </div>

        <h1>Set Up Admin</h1>
        <p>Create your LeadFlow administrator account.</p>

        {error && (
          <div className="error-message">{error}</div>
        )}

        {success && (
          <div className="success-message">{success}</div>
        )}

        <label>Full Name</label>
        <div className="input-icon">
          <User size={18} />
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <label>Email Address</label>
        <div className="input-icon">
          <Mail size={18} />
          <input
            type="email"
            name="email"
            placeholder="admin@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <label>Password</label>
        <div className="input-icon">
          <Lock size={18} />
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            minLength={8}
            required
          />
        </div>

        <label>Confirm Password</label>
        <div className="input-icon">
          <Lock size={18} />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            minLength={8}
            required
          />
        </div>

        <label>Setup Key</label>
        <div className="input-icon">
          <Lock size={18} />
          <input
            type="password"
            name="setupKey"
            placeholder="Enter the backend setup key"
            value={formData.setupKey}
            onChange={handleChange}
            autoComplete="off"
            required
          />
        </div>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Creating Admin..." : "Create Admin Account"}
        </button>

        <button
          type="button"
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          <ArrowLeft size={18} />
          Back to Login
        </button>

        <small className="login-footer">
          Secure LeadFlow Administrator Registration
        </small>
      </form>
    </div>
  );
};

export default SetupAdmin;
