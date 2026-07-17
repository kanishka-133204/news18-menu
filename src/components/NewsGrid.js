import './NewsGrid.css';

//import from data file 
import { newsCards } from '../data/news';

function NewsGrid() {
  return (
    <div className="news-grid-section">
      <h2 className="news-grid-title">LATEST STORIES</h2>
      <div className="news-grid">
        {newsCards.map((card) => (
          <div key={card.id} className="news-card">
            <img src={card.image} alt={card.title} className="news-card-image" />
            <div className="news-card-content">
              <span className="news-card-category">{card.category}</span>
              <h3 className="news-card-title">{card.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewsGrid;