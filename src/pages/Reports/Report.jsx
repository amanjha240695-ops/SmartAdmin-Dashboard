import "./Report.css";

import {
  reportsData,
  reportSummary,
} from "../../data/mockDashboard";

import ReportChart from "../../components/ReportChart/ReportChart";


const Report = () => {
  return (
    <div className="reports">


      {/* Header */}
      <div className="reports-header">

        <div>
          <h1>Reports</h1>

          <p>
            Manage and monitor all generated reports.
          </p>
        </div>

      </div>



      {/* Summary Cards */}
      <div className="report-summary">

        {reportSummary.map((item, index) => (

          <div className="summary-card" key={index}>

            <h2>{item.value}</h2>

            <p>{item.title}</p>

          </div>

        ))}

      </div>




      {/* Report Chart */}
      <ReportChart />





      {/* Report Table */}
      <div className="report-table">

        <table>

          <thead>

            <tr>

              <th>Report</th>

              <th>Category</th>

              <th>Date</th>

              <th>Status</th>

            </tr>

          </thead>



          <tbody>

            {reportsData.map((report) => (

              <tr key={report.id}>

                <td>{report.title}</td>

                <td>{report.category}</td>

                <td>{report.date}</td>


                <td>

                  <span
                    className={`status ${report.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >

                    {report.status}

                  </span>

                </td>


              </tr>

            ))}

          </tbody>


        </table>

      </div>



    </div>
  );
};


export default Report;