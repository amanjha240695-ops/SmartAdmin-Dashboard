import "./Dashboard.css";

import {
  dashboardStats,
  recentActivity,
  trendingTopics,
} from "../../data/mockDashboard";

const Dashboard = () => {
  return (
    <div className="dashboard">

      <h1 className="title">Dashboard</h1>

      {/* Stats */}
      <div className="cards">
        {dashboardStats.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Activity + Trending */}
      <div className="dashboard-grid">

        <div className="panel">
          <h2>Recent Activity</h2>

          {recentActivity.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>

        <div className="panel">
          <h2>Trending Topics</h2>

          {trendingTopics.map((item, index) => (
            <p key={index}>🔥 {item}</p>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Dashboard;