
import { Link } from 'react-router-dom'

function Dashboard() {
  const enrolledCourses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      category: 'Web Development',
      icon: '💻',
      progress: 35,
      duration: '12 Weeks',
    },
    {
      id: 2,
      title: 'Python for Data Analysis',
      category: 'Data Science',
      icon: '🐍',
      progress: 60,
      duration: '8 Weeks',
    },
  ]

  return (
    <div className="dashboard-page">

      <nav className="navbar">
        <Link to="/" className="logo">
          SkillConnect
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Logout</Link>
        </div>
      </nav>

      <div className="dashboard-container">

        <div className="dashboard-header">
          <h1>My Learning Dashboard</h1>
          <p>Track your learning journey and continue your courses.</p>
        </div>

        <div className="dashboard-stats">

          <div className="stat-card">
            <h2>{enrolledCourses.length}</h2>
            <p>Enrolled Courses</p>
          </div>

          <div className="stat-card">
            <h2>1</h2>
            <p>Completed Courses</p>
          </div>

          <div className="stat-card">
            <h2>75%</h2>
            <p>Learning Activity</p>
          </div>

        </div>

        <h2 className="dashboard-section-title">
          My Enrolled Courses
        </h2>

        <div className="dashboard-courses">

          {enrolledCourses.map((course) => (
            <div className="dashboard-course-card" key={course.id}>

              <div className="dashboard-course-icon">
                {course.icon}
              </div>

              <div className="dashboard-course-info">

                <h3>{course.title}</h3>

                <p>{course.category}</p>

                <p>Duration: {course.duration}</p>

                <div className="progress-container">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>

                  <span>{course.progress}% Completed</span>
                </div>

                <Link
                  to={`/courses/${course.id}`}
                  className="continue-button"
                >
                  Continue Learning
                </Link>

              </div>

            </div>
          ))}

        </div>

        <Link to="/courses" className="browse-courses-button">
          + Browse More Courses
        </Link>

      </div>

    </div>
  )
}

export default Dashboard
