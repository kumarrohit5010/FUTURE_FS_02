
import { useState } from "react";
import API from "../services/api";

const CreatePublicLead = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/leads", form);

      setMessage("Your inquiry was submitted successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Submission failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="public-contact">
      <div className="contact-card">
        <h1>Let's Work Together</h1>
        <p>Tell us about your project. Our team will contact you.</p>

        {message && <div className="success-message">{message}</div>}

        <form onSubmit={handleSubmit}>
          {["name", "email", "phone", "company", "service"].map(
            (field) => (
              <div className="form-group" key={field}>
                <label>
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>

                <input
                  type={field === "email" ? "email" : "text"}
                  placeholder={`Enter ${field}`}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                  required={["name", "email"].includes(field)}
                />
              </div>
            )
          )}

          <div className="form-group">
            <label>Project Message</label>
            <textarea
              rows="4"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />
          </div>

          <button className="primary-btn" disabled={loading}>
          {loading ? "Creating public lead form..." : "Create Public Lead Form"}
        </button>

        


        </form>
      </div>
    </div>
  );
};

export default CreatePublicLead;
