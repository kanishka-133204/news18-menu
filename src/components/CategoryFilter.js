import { useState } from 'react';
import './CategoryFilter.css';
import { newsCards } from '../data/news';

const categories = ["All", "INDIA", "WORLD", "BUSINESS", "SPORTS", "TECHNOLOGY"];

function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter news based on selected category
  const filteredNews = activeCategory === "All"
    ? newsCards
    : newsCards.filter(card => card.category === activeCategory);

  return (
    <div className="category-section">

      {/* Filter Buttons */}
      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered News Grid */}
      <div className="filtered-grid">
        {filteredNews.length === 0 ? (
          <p className="no-news">No news found.</p>
        ) : (
          filteredNews.map((card) => (
            <div key={card.id} className="filtered-card">
              <img
                src={card.image}
                alt={card.title}
                className="filtered-card-image"
              />
              <div className="filtered-card-content">
                <span className="filtered-category">{card.category}</span>
                <h3 className="filtered-title">{card.title}</h3>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default CategoryFilter;