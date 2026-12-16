
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";

const AddLead = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    source: "Website",
    message: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/leads/admin", form);
      navigate("/leads");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create lead"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar title="Add New Lead" />

      <div className="content-card form-card">
        <h3>Client Information</h3>
        <p>Add a new potential customer to your CRM.</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {[
              ["name", "Full Name"],
              ["email", "Email Address"],
              ["phone", "Phone Number"],
              ["company", "Company"],
              ["service", "Interested Service"],
            ].map(([name, label]) => (
              <div className="form-group" key={name}>
                <label>{label}</label>
                <input
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={["name", "email"].includes(name)}
                  type={name === "email" ? "email" : "text"}
                />
              </div>
            ))}

            <div className="form-group">
              <label>Lead Source</label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
              >
                <option>Website</option>
                <option>LinkedIn</option>
                <option>Referral</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <button className="primary-btn" disabled={loading}>
            {loading ? "Saving..." : "Create Lead"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddLead;
