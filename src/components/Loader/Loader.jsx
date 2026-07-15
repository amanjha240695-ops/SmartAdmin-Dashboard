import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader-screen">
      <div className="loader-content">
        <div className="loader-logo">
          <div className="logo-circle">
            <span>SA</span>
          </div>
        </div>

        <h1>Smart Admin Dashboard</h1>
        <p>Loading Dashboard...</p>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        {/* Skeleton Cards */}
        <div className="skeleton-cards">
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
        </div>

        {/* Chart Skeleton */}
        <div className="chart-skeleton">
          <div className="chart-bar h1"></div>
          <div className="chart-bar h2"></div>
          <div className="chart-bar h3"></div>
          <div className="chart-bar h4"></div>
          <div className="chart-bar h5"></div>
          <div className="chart-bar h6"></div>
        </div>

        {/* Table Skeleton */}
        <div className="table-skeleton">
          <div className="table-line"></div>
          <div className="table-line"></div>
          <div className="table-line"></div>
          <div className="table-line"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;