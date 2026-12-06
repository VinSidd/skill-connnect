
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            SkillConnect
          </Link>

          <p>
            Connect with knowledge. Learn new skills.
            Grow towards your future.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Support through SkillConnect</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} SkillConnect. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
