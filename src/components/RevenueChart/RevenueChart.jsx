import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { revenueData } from "../../data/mockDashboard";
import "./RevenueChart.css";


const RevenueChart = () => {
  return (
    <div className="revenue-chart-card">

      <div className="chart-header">
        <h3>Revenue Overview</h3>
        <p>Monthly revenue performance</p>
      </div>


      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={revenueData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar 
            dataKey="revenue"
            fill="#4f46e5"
            radius={[8,8,0,0]}
          />

        </BarChart>
      </ResponsiveContainer>


    </div>
  );
};


export default RevenueChart;