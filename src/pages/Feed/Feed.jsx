import "./Feed.css";
import {FeedData} from "../../data/mockDashboard";

const Feed = () => {
  return (
    <div className="feed">
      <div className="feed-header">
        <h1>Activity Feed</h1>
        <p>Latest update from your platform</p>
      </div>

      <div className="feed-list">
        {FeedData.map((item) => (
          <div className="feed-card" key={item.id}>
            <div className="feed-avatar">
              <img src={item.avatar} alt={item.user} />
            </div>
            <div className="feed-content">
              <div className="feed-top">
                <h3>{item.user}</h3>
                <span>{item.time}</span>
              </div>
              <p>{item.message}</p>

              <div className="feed-tags">
                <span>{item.category}</span>
              </div>
              </div>  
      </div>
        ))}
      </div>  
    </div>
  );
} 

export default Feed;