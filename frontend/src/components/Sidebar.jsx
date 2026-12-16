
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  LogOut,
  BriefcaseBusiness,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <BriefcaseBusiness size={22} />
        </div>
        <span>LeadFlow</span>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/leads">
          <Users size={19} />
          All Leads
        </NavLink>

        <NavLink to="/add-lead">
          <UserPlus size={19} />
          Add Lead
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings">
          <Settings size={19} />
          Settings
        </NavLink>

        <div className="admin-profile">
          <div className="avatar">
            {admin?.name?.charAt(0).toUpperCase() || "A"}
          </div>

          <div className="admin-info">
            <strong>{admin?.name || "Admin"}</strong>
            <small>Administrator</small>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
