import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-col brand">
          <h2>HELI-AI</h2>
          <p className="brand-sub">Spatial Data Engineering</p>
          <p className="brand-desc">
            On premise and on cloud end to end AI powered geospatial tech
            stack and software to get insights from any form of location data
          </p>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-col">
          <h3>Industries</h3>
          <ul>
            <li>Retail</li>
            <li>Banking and Finance</li>
            <li>Logistics</li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-col">
          <h3>Resources</h3>
          <ul>
            <li>Blogs</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* COLUMN 4 */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>
            24 Square, South city-1, Sector-4,<br />
            Gurugram, Haryana 122022, India.
          </p>
          <p className="email">explore@heliware.co.in</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© 2023 Heliware All Rights Reserved.</p>

        <div className="social-icons">
          <span>f</span>
          <span>t</span>
          <span>in</span>
          <span>ig</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
