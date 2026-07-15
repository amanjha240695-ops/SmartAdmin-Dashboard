import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { platformGrowth } from "../../data/mockDashboard";
import "./PlatformChart.css";

const PlatformChart = () => {
  return (
    <div className="platform-chart-card">
      <div className="chart-header">
        <h3>Platform Growth</h3>
        <p>User growth analytics</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={platformGrowth}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="users"
            stroke="#4f46e5"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlatformChart;