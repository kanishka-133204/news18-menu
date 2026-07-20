import './Header.css';

function Header() {
    return (
        <div className="header">
            {/* Logo Section */}
            <div className="logo-section">
                <div className="logo-box">
                    <span className="logo-news">NEWS</span>
                    <span className="logo-18">18</span>
                </div>
                <div className="logo-meta">
                    <span className="edition">English Edition</span>
                    <span className="date">Mon, Jul 20, 2026</span>
                </div>
            </div>

            {/* Header Buttons */}
            <div className="header-buttons">
                <button className="btn-download">📱 Download App</button>
                <button className="btn-livetv">📺 Watch Live TV</button>
                <button className="btn-signin">Sign In</button>
            </div>
        </div>
    );
}

export default Header;