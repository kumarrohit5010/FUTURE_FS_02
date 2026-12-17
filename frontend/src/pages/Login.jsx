
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Lock, Mail } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import CreatePublicLead from "./CreatePublicLead";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
 

    // Debugging logs
  console.log("Login button clicked");
  console.log("Email:", email);
   setError("");
  setLoading(true);

  

    try {
      await login(email, password);
    
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to login"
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

        <h1>Welcome to LeadFlow</h1>
       
        <p>Sign in to manage your client leads.</p>

        {error && <div className="error-message">{error}</div>}

        <label>Email Address</label>
        <div className="input-icon">
          <Mail size={18} />
          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label>Password</label>
        <div className="input-icon">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

       

        <button className="primary-btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        

        
        <small className="login-footer">
          Secure administrator access
        </small>
      </form>
      
<div className="button-group">
  <button
    type="button"
    className="primary-btn"
    onClick={() => navigate("/setup")}
  >
    Setup Admin Account
  </button>

  <button
    type="button"
    className="primary-btn"
    onClick={() => navigate("/contact")}
  >
    Create Public Lead Form
  </button>
</div>

       
    </div>
  );
};

export default Login;
