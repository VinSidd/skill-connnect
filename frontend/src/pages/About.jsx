
import { Link } from "react-router-dom";

function About() {
  return (
   <div className="about-page" id="about">

      {/* Hero Section */}
      <section className="about-hero">
        <span className="about-tag">ABOUT SKILLCONNECT</span>

        <h1>
          Learn Today. <span>Grow Tomorrow.</span>
        </h1>

        <p>
          SkillConnect is a learning platform designed to help students
          discover courses, develop practical skills, and move closer
          to their career goals.
        </p>

        <Link to="/courses" className="about-primary-btn">
          Explore Courses →
        </Link>
      </section>

      {/* About Section */}
      <section className="about-content">
        <div className="about-text">
          <span className="about-section-tag">WHO WE ARE</span>

          <h2>Making Learning More Accessible</h2>

          <p>
            SkillConnect brings learners and learning opportunities
            together in one platform. Students can explore different
            courses, understand course details, and enroll in programs
            that match their interests.
          </p>

          <p>
            Our goal is to make the learning journey simple, organized,
            and accessible through an easy-to-use digital platform.
          </p>
        </div>

        <div className="about-visual">
          <div className="about-visual-icon">🎓</div>
          <h3>Build Skills With Confidence</h3>
          <p>Discover. Learn. Improve. Achieve.</p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-mission-section">
        <div className="about-section-heading">
          <span className="about-section-tag">OUR PURPOSE</span>
          <h2>What Drives SkillConnect</h2>
          <p>Focused on creating a better learning experience.</p>
        </div>

        <div className="about-purpose-grid">

          <div className="about-purpose-card">
            <div className="purpose-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide students with an organized platform where
              they can discover courses and develop valuable skills
              for their future.
            </p>
          </div>

          <div className="about-purpose-card">
            <div className="purpose-icon">🚀</div>
            <h3>Our Vision</h3>
            <p>
              To make skill development more accessible and encourage
              continuous learning through technology.
            </p>
          </div>

        </div>
      </section>

      {/* Platform Features */}
      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-section-tag">WHY SKILLCONNECT</span>
          <h2>Everything You Need to Start Learning</h2>
        </div>

        <div className="about-feature-grid">

          <div className="about-feature-card">
            <span>📚</span>
            <h3>Explore Courses</h3>
            <p>Browse courses across different learning categories.</p>
          </div>

          <div className="about-feature-card">
            <span>👨‍🏫</span>
            <h3>Trainer Details</h3>
            <p>Understand course information and trainer details.</p>
          </div>

          <div className="about-feature-card">
            <span>📝</span>
            <h3>Easy Enrollment</h3>
            <p>Choose courses and manage your enrollments.</p>
          </div>

          <div className="about-feature-card">
            <span>📊</span>
            <h3>Learning Dashboard</h3>
            <p>View your enrolled courses in one place.</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Begin Your Learning Journey?</h2>
        <p>Explore courses and take the next step towards your goals.</p>
        <Link to="/courses" className="about-primary-btn">
          Browse Courses →
        </Link>
      </section>

    </div>
  );
}

export default About;
