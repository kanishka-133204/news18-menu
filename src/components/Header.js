import './Header.css';

function Header() {
    return (
        <div className="header">
            <div className="logo-section">
                <h1>NEWS18</h1>
                <span>English Edition</span>
            </div>

            <div className="header-buttons">
                <button>Download App</button>
                <button>Watch Live TV</button>
                <button>Sign In</button>
            </div>
        </div>
    );
}

export default Header;