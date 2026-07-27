import './AdBanner.css';

function AdBanner() {
  return (
    <div className="ad-wrapper">
      <p className="ad-label">ADVERTISEMENT</p>
      <div className="ad-banner">
        <div className="ad-content">
          <div className="ad-left">
            <img
              src="https://placehold.co/120x80/ffcc00/000000?text=AD"
              alt="ad"
            />
          </div>
          <div className="ad-middle">
            <ul>
              <li>✅ Joint life cover for you and your spouse in one policy</li>
              <li>✅ Limited premium payment term</li>
              <li>✅ Guaranteed additions of 7% on total annual payment paid</li>
              <li>✅ Rebates for existing policyholders</li>
              <li>✅ Loan facility available</li>
            </ul>
          </div>
          <div className="ad-right">
            <div className="ad-brand">LIC</div>
            <p>Also Available Online</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdBanner;