import './NewsLayout.css';
import TopNewsSection from './TopNewsSection';

//import from data file
import { liveTvShows, sidebarNews } from '../data/news';

function NewsLayout() {
  return (
    <div className="news-layout">

      {/* Left — Top News */}
      <div className="top-news">
        <TopNewsSection />
      </div>

      {/* Middle — Live TV */}
      <div className="live-tv">
        <h2 className="section-title">LIVE TV</h2>

        {/* Video Player Placeholder */}
        <div className="video-player">
          <div className="play-button">▶</div>
          <p>Watch News18 Live</p>
        </div>

        {/* TV Schedule */}
        <div className="tv-schedule">
          <h3 className="schedule-title">Today's Schedule</h3>
          {liveTvShows.map((item, index) => (
            <div key={index} className="schedule-item">
              <span className="show-time">{item.time}</span>
              <span className="show-name">{item.show}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Sidebar */}
      <div className="sidebar">
        <h2 className="section-title">LATEST NEWS</h2>

        {sidebarNews.map((news, index) => (
          <div key={index} className="sidebar-news-item">
            <span className="sidebar-number">{index + 1}</span>
            <p>{news}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default NewsLayout;