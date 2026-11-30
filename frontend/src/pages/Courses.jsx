
import { useState } from 'react'
import { Link } from 'react-router-dom'

const courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    category: 'Development',
    icon: '💻',
    description: 'Learn HTML, CSS, JavaScript, React and backend development.',
    level: 'Beginner',
    duration: '12 Weeks',
    color: 'web-image',
  },
  {
    id: 2,
    title: 'Python for Data Analysis',
    category: 'Data Science',
    icon: '📊',
    description: 'Learn Python, data manipulation, analysis and visualization.',
    level: 'Beginner',
    duration: '8 Weeks',
    color: 'data-image',
  },
  {
    id: 3,
    title: 'Introduction to Machine Learning',
    category: 'Artificial Intelligence',
    icon: '🤖',
    description: 'Understand machine learning algorithms and their applications.',
    level: 'Intermediate',
    duration: '10 Weeks',
    color: 'ai-image',
  },
  {
    id: 4,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    icon: '🎨',
    description: 'Learn user interface design and user experience principles.',
    level: 'Beginner',
    duration: '6 Weeks',
    color: 'design-image',
  },
  {
    id: 5,
    title: 'Java Programming',
    category: 'Programming',
    icon: '☕',
    description: 'Build a strong foundation in Java programming and OOP.',
    level: 'Beginner',
    duration: '8 Weeks',
    color: 'java-image',
  },
  {
    id: 6,
    title: 'Cloud Computing Essentials',
    category: 'Cloud Computing',
    icon: '☁️',
    description: 'Explore cloud concepts, services and deployment basics.',
    level: 'Beginner',
    duration: '5 Weeks',
    color: 'cloud-image',
  },
]

function Courses() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')

  const categories = [
    'All Categories',
    'Development',
    'Data Science',
    'Artificial Intelligence',
    'Design',
    'Programming',
    'Cloud Computing',
  ]

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All Categories' ||
      course.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="courses-page">
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          SkillConnect
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses" className="active-link">Courses</Link>
          <Link to="/login">Login</Link>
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

      <section className="courses-header">
        <span className="hero-tag">EXPLORE & LEARN</span>
        <h1>Discover Your Next <span>Skill</span></h1>
        <p>
          Explore our courses, learn new skills and take the next step
          in your learning journey.
        </p>
      </section>

      <section className="course-explorer">
        <div className="course-filters">
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="course-results">
          <h2>Available Courses</h2>
          <p>{filteredCourses.length} courses found</p>
        </div>

        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className={`course-image ${course.color}`}>
                {course.icon}
              </div>

              <div className="course-info">
                <span className="course-category">{course.category}</span>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div className="course-meta">
                  <span>📈 {course.level}</span>
                  <span>⏱️ {course.duration}</span>
                </div>

                <Link to={`/courses/${course.id}`}>
                  <button className="course-btn">
                    View Details →
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="no-courses">
            <span>🔍</span>
            <h3>No courses found</h3>
            <p>Try another search or category.</p>
            <button
              className="secondary-btn"
              onClick={() => {
                setSearch('')
                setSelectedCategory('All Categories')
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="logo">
          <span className="logo-icon">S</span>
          SkillConnect
        </div>
        <p>Connecting learners with opportunities to grow.</p>
        <p>© 2026 SkillConnect</p>
      </footer>
    </div>
  )
}

export default Courses
