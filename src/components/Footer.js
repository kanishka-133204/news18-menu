import './Footer.css';

const footerLinks = {
  "Company": ["About Us", "Contact Us", "Advertise", "Careers"],
  "News": ["India", "World", "Politics", "Sports", "Business"],
  "Entertainment": ["Movies", "Music", "Television", "Lifestyle"],
  "More": ["Tech2", "Cricket", "Cities", "Explainers"],
};

function Footer() {
  return (
    <footer className="footer">

      {/* Top — Links Grid */}
      <div className="footer-links">
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category} className="footer-column">
            <h4 className="footer-heading">{category}</h4>
            <ul>
              {links.map((link) => (
                <li key={link}>
                  <button className="footer-link">{link}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <hr className="footer-divider" />

      {/* Bottom — Copyright + Social */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          © 2026 News18. All rights reserved.
        </p>
        <div className="footer-social">
          <button className="footer-social-btn whatsapp">💬</button>
          <button className="footer-social-btn facebook">f</button>
          <button className="footer-social-btn twitter">𝕏</button>
          <button className="footer-social-btn youtube">▶</button>
          <button className="footer-social-btn instagram">📷</button>
        </div>
      </div>

    </footer>
  );
}

export default Footer;