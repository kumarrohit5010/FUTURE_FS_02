
import { Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ title }) => {
  const { admin } = useAuth();

  return (
    <header className="navbar">
      <div>
        <h2>{title}</h2>
        <p>Welcome back, {admin?.name || "Admin"}</p>
      </div>

      <div className="navbar-actions">
        <button className="icon-button" aria-label="Search">
          <Search size={20} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="avatar">
          {admin?.name?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
