
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-badge">
            LEARN • GROW • SUCCEED
          </span>

          <h1>
            Unlock Your Potential
            <br />
            With <span>SkillConnect</span>
          </h1>

          <p>
            Discover courses, develop new skills, and take the next step
            toward your career goals with learning made simple.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses →
            </Link>

            <Link to="/signup" className="secondary-btn">
              Join Us
            </Link>
          </div>

          <div className="stats">
            <div className="stat-item">
              <h2>50+</h2>
              <p>Courses</p>
            </div>

            <div className="stat-item">
              <h2>10+</h2>
              <p>Categories</p>
            </div>

            <div className="stat-item">
              <h2>Learn</h2>
              <p>At Your Pace</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">🎓</div>

            <h3>Start Learning Today</h3>
            <p>Your next skill is just one course away.</p>

            <div className="progress-item">
              <p>Web Development</p>
              <div className="progress-bar">
                <div className="progress-fill blue"></div>
              </div>
            </div>

            <div className="progress-item">
              <p>Programming</p>
              <div className="progress-bar">
                <div className="progress-fill purple"></div>
              </div>
            </div>

            <div className="hero-card-bottom">
              <span>📚</span>
              <div>
                <h4>Keep growing</h4>
                <p>One step at a time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="section categories-section">
        <div className="section-heading">
          <span>EXPLORE</span>
          <h2>Browse Categories</h2>
          <p>
            Find the right learning path for your interests.
          </p>
        </div>

        <div className="categories">
          {[
            ['💻', 'Web Development', 'Build modern websites'],
            ['📊', 'Data Science', 'Learn data and analytics'],
            ['🤖', 'AI & Machine Learning', 'Explore intelligent technology'],
            ['🎨', 'Design', 'Create beautiful experiences'],
          ].map(([icon, title, description]) => (
            <div className="category-card" key={title}>
              <div className="category-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR COURSES SECTION */}
      <section className="section courses-section">
        <div className="section-heading">
          <span>POPULAR COURSES</span>
          <h2>Start Your Learning Journey</h2>
          <p>
            Explore courses designed to help you build practical skills.
          </p>
        </div>

        <div className="featured-courses">
          {[
            ['💻', 'web-image', 'Development', 'Full Stack Web Development'],
            ['📊', 'data-image', 'Data Science', 'Python for Data Analysis'],
            ['🤖', 'ai-image', 'Artificial Intelligence', 'Introduction to Machine Learning'],
          ].map(([icon, imageClass, category, title], index) => (
            <div className="course-card" key={title}>
              <div className={`course-image ${imageClass}`}>
                {icon}
              </div>

              <div className="course-card-content">
                <span className="course-category">{category}</span>
                <h3>{title}</h3>

                <p>
                  Learn essential skills with our structured learning resources.
                </p>

                <Link
                  to={`/courses/${index + 1}`}
                  className="course-btn"
                >
                  View Course →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all">
          <Link to="/courses">
            View All Courses →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
