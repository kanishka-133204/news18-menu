import './BreakingNewsTicker.css';

const trendingTopics = [
  "Jantar Mantar Protest",
  "Fifa World Cup Winners",
  "Parliament Monsoon Session",
  "Iran US War",
  "CJP Parliament March",
  "Delhi Rain Alert",
  "PM Modi Australia Visit",
];

function BreakingNewsTicker() {
  return (
    <div className="ticker-wrapper">

      {/* Left — Trending label */}
      <div className="ticker-label">
        📈 TRENDING:
      </div>

      {/* Middle — Scrolling topics */}
      <div className="ticker-scroll">
        <div className="ticker-items">
          {trendingTopics.map((topic, index) => (
            <span key={index} className="ticker-item">
              {topic} &nbsp;|&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Right — Social Icons */}
    <div className="social-icons">
    <button className="social-icon whatsapp">💬</button>
    <button className="social-icon facebook">f</button>
    <button className="social-icon twitter">𝕏</button>
    <button className="social-icon youtube">▶</button>
    <button className="social-icon google">G</button>
    <button className="social-icon instagram">📷</button>
    </div>

    </div>
  );
}

export default BreakingNewsTicker;