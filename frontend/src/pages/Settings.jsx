
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Settings = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const deleteAccount = async () => {
    const confirmed = window.confirm(
      "Delete your administrator account? This cannot be undone. Your leads and notes will be kept, and you will be redirected to admin setup."
    );

    if (!confirmed) {
      return;
    }

    setDeleteError("");
    setDeleting(true);

    try {
      await API.delete("/auth/me");
      logout();
      navigate("/setup", { replace: true });
    } catch (error) {
      setDeleteError(
        error.response?.status === 404
          ? "Delete endpoint not found. Restart the backend to load the account deletion route."
          : error.response?.data?.message || "Unable to delete admin account."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <Navbar title="Settings" />

      <div className="content-card">
        <h3>Administrator Profile</h3>
        <p>Account information</p>

        <div className="details-grid">
          <p><strong>Name:</strong> {admin?.name}</p>
          <p><strong>Email:</strong> {admin?.email}</p>
          <p><strong>Role:</strong> Administrator</p>
        </div>
      </div>

      <div className="content-card danger-zone">
        <div>
          <h3>Delete administrator account</h3>
          <p>
            Permanently remove your admin account. Your leads and notes will
            remain in the system.
          </p>
          {deleteError && (
            <div className="error-message" role="alert">
              {deleteError}
            </div>
          )}
        </div>

        <button
          type="button"
          className="danger-btn"
          onClick={deleteAccount}
          disabled={deleting}
        >
          <Trash2 size={17} />
          {deleting ? "Deleting account..." : "Delete my admin account"}
        </button>
      </div>
    </div>
  );
};

export default Settings;
