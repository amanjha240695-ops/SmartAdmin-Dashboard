import "./Dashboard.css";

import {
  dashboardStats,
  recentActivity,
  trendingTopics,
} from "../../data/mockDashboard";
import { useNavigate } from "react-router-dom";
import PlatformChart from "../../components/PlatformChart/PlatformChart";

import {
  FiUsers,
  FiBarChart2,
  FiFileText,
  FiSettings,
  FiArrowRight,
} from "react-icons/fi";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* ================= Header ================= */}

      <div className="dashboard-header">
        <div>
          <h1>Welcome Back, Admin 👋</h1>
          <p>
            Here's what's happening across your platform today. Monitor
            performance, track engagement, and manage your business efficiently.
          </p>
        </div>

       <button
  className="report-btn"
  onClick={() => navigate("/reports")}
>
  View Reports
  <FiArrowRight />
</button>
      </div>

      {/* ================= Stats ================= */}

      <div className="stats-grid">
        {dashboardStats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-info">
              <span>{item.title}</span>
              <h2>{item.value}</h2>
            </div>

            <div className="stat-icon">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* ================= Platform Chart ================= */}

      <div className="dashboard-card chart-card">
        <div className="card-header">
          <h3>Platform Growth</h3>
          <p>Performance overview for the last 6 months</p>
        </div>

        <PlatformChart />
      </div>

      {/* ================= Bottom Grid ================= */}

      <div className="bottom-grid">

        {/* Recent Activity */}

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <p>Latest updates from your platform</p>
          </div>

          <div className="activity-list">
            {recentActivity.map((activity, index) => (
              <div className="activity-item" key={index}>
                <div className="activity-dot"></div>

                <div>
                  <h4>{activity.title}</h4>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending */}

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Trending Topics</h3>
            <p>Most searched categories</p>
          </div>

          <div className="trending-list">
            {trendingTopics.map((topic, index) => (
              <div className="trend-item" key={index}>
                <span>{topic.name}</span>

                <strong>{topic.count}</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ================= Quick Actions ================= */}

      <div className="dashboard-card">

        <div className="card-header">
          <h3>Quick Actions</h3>
          <p>Frequently used shortcuts</p>
        </div>

        <div className="quick-actions">

          <button>
            <FiUsers />
            <span>Add User</span>
          </button>

          <button>
            <FiBarChart2 />
            <span>Analytics</span>
          </button>

          <button>
            <FiFileText />
            <span>Reports</span>
          </button>

          <button>
            <FiSettings />
            <span>Settings</span>
          </button>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;