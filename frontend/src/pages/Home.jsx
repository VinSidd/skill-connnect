
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          SkillConnect
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>    
        </div>

        <div className="nav-actions">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">LEARN • GROW • SUCCEED</span>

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
            <Link to="/courses">
              <button className="primary-btn">Explore Courses →</button>
            </Link>
            <Link to="/signup">
              <button className="secondary-btn">Join Us</button>
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>50+</h3>
              <p>Courses</p>
            </div>
            <div>
              <h3>10+</h3>
              <p>Categories</p>
            </div>
            <div>
              <h3>Learn</h3>
              <p>At Your Pace</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="learning-icon">🎓</div>
            <h3>Start Learning Today</h3>
            <p>Your next skill is just one course away.</p>

            <div className="progress-item">
              <span>Web Development</span>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            <div className="progress-item">
              <span>Programming</span>
              <div className="progress-bar">
                <div className="progress-fill second"></div>
              </div>
            </div>

            <div className="learning-bottom">
              <span>📚</span>
              <div>
                <strong>Keep growing</strong>
                <p>One step at a time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="section-heading">
          <span>EXPLORE</span>
          <h2>Browse Categories</h2>
          <p>Find the right learning path for your interests.</p>
        </div>

        <div className="category-grid">
          {[
            ['💻', 'Web Development', 'Build modern websites'],
            ['📊', 'Data Science', 'Learn data and analytics'],
            ['🤖', 'AI & Machine Learning', 'Explore intelligent technology'],
            ['🎨', 'Design', 'Create beautiful experiences'],
          ].map(([icon, title, description]) => (
            <div className="category-card" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="courses">
        <div className="section-heading">
          <span>POPULAR COURSES</span>
          <h2>Start Your Learning Journey</h2>
          <p>Explore courses designed to help you build practical skills.</p>
        </div>

        <div className="course-grid">
          {[
            ['💻', 'web-image', 'Development', 'Full Stack Web Development'],
            ['📊', 'data-image', 'Data Science', 'Python for Data Analysis'],
            ['🤖', 'ai-image', 'Artificial Intelligence', 'Introduction to Machine Learning'],
          ].map(([icon, imageClass, category, title], index) => (
            <div className="course-card" key={title}>
              <div className={`course-image ${imageClass}`}>{icon}</div>
              <div className="course-info">
                <span className="course-category">{category}</span>
                <h3>{title}</h3>
                <p>Learn essential skills with our structured learning resources.</p>
                <Link to={`/courses/${index + 1}`}>
                  <button className="course-btn">View Course →</button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '35px' }}>
          <Link to="/courses">
            <button className="primary-btn">View All Courses →</button>
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="logo">
          <span className="logo-icon">S</span>
          SkillConnect
        </div>
        <p>Connecting learners with opportunities to grow.</p>
        <p>© 2026 SkillConnect</p>
      </footer>
    </>
  )
}

export default Home
