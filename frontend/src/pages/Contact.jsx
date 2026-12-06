
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <span className="dashboard-label">GET IN TOUCH</span>
        <h1>Contact Us</h1>

        <p className="contact-intro">
          Have a question about SkillConnect? We would love to hear from you.
        </p>

        <div className="contact-card">
          <div className="contact-icon">💬</div>
          <h2>We're here to help</h2>
          <p>
            For questions about courses, enrollment, or your learning
            experience, please get in touch with the SkillConnect team.
          </p>

          <Link to="/courses" className="dashboard-browse-btn">
            Explore Courses
          </Link>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Contact;
