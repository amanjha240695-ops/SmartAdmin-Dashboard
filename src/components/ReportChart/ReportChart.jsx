import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { reportGrowth } from "../../data/mockDashboard";
import "./ReportChart.css";


const ReportChart = () => {
  return (
    <div className="report-chart-card">

      <div className="report-chart-header">
        <h3>Report Generation Overview</h3>
        <p>Monthly generated reports</p>
      </div>


      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={reportGrowth}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="reports"
            fill="#2563eb"
            radius={[8,8,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>


    </div>
  );
};


export default ReportChart;