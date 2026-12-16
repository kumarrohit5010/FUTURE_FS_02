
import { useEffect, useState } from "react";
import { Users, UserPlus, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import API from "../services/api";
import StatCard from "../components/StatCard";
import Navbar from "../components/Navbar";

const COLORS = ["#2563EB", "#F59E0B", "#16A34A"];

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/dashboard/stats");
        setData(res.data);
      } catch (err) {
        setError("Unable to load dashboard data.");
      }
    };

    fetchStats();
  }, []);

  const stats = data?.stats;

  const chartData = stats
    ? [
        { name: "New", value: stats.newLeads },
        { name: "Contacted", value: stats.contactedLeads },
        { name: "Converted", value: stats.convertedLeads },
      ]
    : [];

  return (
    <div>
      <Navbar title="Dashboard" />

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <StatCard
          title="Total Leads"
          value={stats?.totalLeads}
          icon={Users}
          color="#2563EB"
        />

        <StatCard
          title="New Leads"
          value={stats?.newLeads}
          icon={UserPlus}
          color="#F59E0B"
        />

        <StatCard
          title="Contacted"
          value={stats?.contactedLeads}
          icon={Phone}
          color="#8B5CF6"
        />

        <StatCard
          title="Converted"
          value={stats?.convertedLeads}
          icon={CheckCircle}
          color="#16A34A"
        />
      </div>

      <div className="dashboard-grid">
        <div className="content-card">
          <div className="section-heading">
            <div>
              <h3>Recent Leads</h3>
              <p>Latest client inquiries</p>
            </div>

            <Link to="/leads">View all</Link>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Source</th>
                </tr>
              </thead>

              <tbody>
                {data?.recentLeads?.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>
                      <span className={`status ${lead.status.toLowerCase()}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>{lead.source}</td>
                  </tr>
                ))}

                {!data?.recentLeads?.length && (
                  <tr>
                    <td colSpan="4">No leads available yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="content-card">
          <h3>Lead Overview</h3>
          <p>Distribution by status</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <h2 className="conversion-number">
            {stats?.conversionRate ?? 0}%
          </h2>
          <p>Lead conversion rate</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
