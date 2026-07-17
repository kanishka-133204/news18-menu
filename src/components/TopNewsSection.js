import './TopNewsSection.css';
import topNewsImage from '../assets/images.jpg';

function TopNewsSection() {
    return (
        <div className="top-news-section">
            <h2>TOP NEWS</h2>

            <img
                src={topNewsImage}
                alt="Top News"
                className="main-news-image"
            />

            <h3 className="main-news-title">
                Delhi Rains Turn Roads Into Rivers, Commuters Stranded As Traffic Jams Hit NCR
            </h3>

            <p className="main-news-description">
                Delhi-NCR waterlogging videos show flooded roads and traffic disruptions across the region.
            </p>

            <span className="news-category">
                INDIA
            </span>

            <hr />

            <div className="small-news-item">
                Doctor Assaulted By Shiv Sena Corporator Resigns
            </div>

            <hr />

            <div className="small-news-item">
                Another important news headline goes here
            </div>
        </div>
    );
}

export default TopNewsSection;