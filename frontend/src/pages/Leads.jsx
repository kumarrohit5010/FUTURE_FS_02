
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Trash2, Eye } from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [error, setError] = useState("");

  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads", {
        params: { search, status },
      });

      setLeads(res.data.leads);
      setError("");
    } catch (err) {
      setError("Unable to fetch leads.");
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [search, status]);

  const updateStatus = async (id, newStatus) => {
    try {
      await API.patch(`/leads/${id}/status`, {
        status: newStatus,
      });

      fetchLeads();
    } catch {
      setError("Unable to update status.");
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }

    try {
      await API.delete(`/leads/${id}`);
      fetchLeads();
    } catch {
      setError("Unable to delete lead.");
    }
  };

  return (
    <div>
      <Navbar title="All Leads" />

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h3>Lead Management</h3>
            <p>Manage and track all client inquiries.</p>
          </div>

          <Link className="primary-link " to="/add-lead">
            + Add Lead
          </Link>
        </div>

        <div className="filter-row">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search name, email or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Company</th>
                <th>Source</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id}>
                  <td>
                    <strong>{lead.name}</strong>
                    <small className="table-email">{lead.email}</small>
                  </td>

                  <td>{lead.company || "—"}</td>
                  <td>{lead.source}</td>

                  <td>
                    <select
                      className="status-select"
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus(lead._id, e.target.value)
                      }
                    >
                      <option>New</option>
                      <option>Contacted</option>
                      <option>Converted</option>
                    </select>
                  </td>

                  <td>
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/leads/${lead._id}`}
                        className="icon-button"
                        aria-label="View lead"
                      >
                        <Eye size={17} />
                      </Link>

                      <button
                        className="icon-button delete-button"
                        onClick={() => deleteLead(lead._id)}
                        aria-label="Delete lead"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {leads.length === 0 && (
                <tr>
                  <td colSpan="6">No leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
