import "./Analytics.css";

import {
  analyticsCards,
  trafficSources,
  topPages,
} from "../../data/mockDashboard";

import PlatformChart from "../../components/PlatformChart/PlatformChart";
import RevenueChart from "../../components/RevenueChart/RevenueChart";


const Analytics = () => {
  return (
    <div className="analytics">

      {/* Header */}
      <div className="analytics-header">
        <h1>Analytics</h1>
        <p>
          Track your website performance and user engagement.
        </p>
      </div>


      {/* Stats Cards */}
      <div className="analytics-cards">

        {analyticsCards.map((card, index) => (
          <div className="analytics-card" key={index}>

            <h4>{card.title}</h4>

            <h2>{card.value}</h2>

            <span>{card.growth}</span>

          </div>
        ))}

      </div>



      {/* Charts Section */}
      <div className="charts-grid">

        <div className="chart-card">
          <PlatformChart />
        </div>


        <div className="chart-card">
          <RevenueChart />
        </div>

      </div>




      {/* Traffic Sources */}
      <div className="traffic-card">

        <h3>Traffic Sources</h3>


        {trafficSources.map((item, index) => (

          <div className="traffic-item" key={index}>

            <div className="traffic-info">

              <span>{item.source}</span>

              <span>{item.percentage}%</span>

            </div>


            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: `${item.percentage}%`
                }}
              ></div>

            </div>


          </div>

        ))}

      </div>




      {/* Top Pages */}

      <div className="top-pages">

        <h3>Top Pages</h3>


        <table>

          <thead>

            <tr>
              <th>Page</th>
              <th>Views</th>
            </tr>

          </thead>


          <tbody>

            {topPages.map((page, index) => (

              <tr key={index}>

                <td>{page.page}</td>

                <td>{page.views}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


    </div>
  );
};


export default Analytics;