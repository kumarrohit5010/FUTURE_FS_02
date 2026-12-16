
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Settings = () => {
  const { admin } = useAuth();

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
    </div>
  );
};

export default Settings;
