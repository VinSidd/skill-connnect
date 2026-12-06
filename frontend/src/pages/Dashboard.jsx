
import { Link } from "react-router-dom";

const enrolledCourses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Web Development",
    duration: "12 Weeks",
    progress: 35,
    icon: "💻",
  },
  {
    id: 2,
    title: "Python for Data Analysis",
    category: "Data Science",
    duration: "8 Weeks",
    progress: 100,
    icon: "🐍",
  },
];

function Dashboard() {
  const totalCourses = enrolledCourses.length;

  const completedCourses = enrolledCourses.filter(
    (course) => course.progress === 100
  ).length;

  const averageProgress = totalCourses
    ? Math.round(
        enrolledCourses.reduce(
          (total, course) => total + course.progress,
          0
        ) / totalCourses
      )
    : 0;

  return (
    <div className="dashboard-container">

      {/* Dashboard Heading */}
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">MY LEARNING</span>
          <h1>My Learning Dashboard</h1>
          <p>
            Welcome back! Keep learning and make progress towards your goals.
          </p>
        </div>

        <Link
          to="/student/categories"
          className="dashboard-browse-btn"
        >
          + Browse Courses
        </Link>
      </div>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="stat-icon blue-icon">📚</div>
          <div>
            <h2>{totalCourses}</h2>
            <p>Enrolled Courses</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon green-icon">✓</div>
          <div>
            <h2>{completedCourses}</h2>
            <p>Completed Courses</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon purple-icon">📈</div>
          <div>
            <h2>{averageProgress}%</h2>
            <p>Average Progress</p>
          </div>
        </div>

      </div>

      {/* Enrolled Courses */}
      <section className="enrolled-section">

        <div className="enrolled-heading">
          <div>
            <h2>My Enrolled Courses</h2>
            <p>Continue learning from where you left off.</p>
          </div>

          <Link to="/enrollments">
            View All →
          </Link>
        </div>

        {/* Course Cards */}
        <div className="enrolled-course-grid">

          {enrolledCourses.map((course) => (
            <div className="enrolled-course-card" key={course.id}>

              <div className="enrolled-course-banner">
                <span>{course.icon}</span>

                <span className="enrolled-badge">
                  {course.progress === 100 ? "Completed" : "Enrolled"}
                </span>
              </div>

              <div className="enrolled-course-content">

                <span className="enrolled-category">
                  {course.category}
                </span>

                <h3>{course.title}</h3>

                <p className="enrolled-duration">
                  Duration: {course.duration}
                </p>

                <div className="progress-heading">
                  <span>Course Progress</span>
                  <strong>{course.progress}%</strong>
                </div>

                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={course.progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-label={`${course.title} progress`}
                >
                  <div
                    className="progress-value"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <Link
                  to={`/courses/${course.id}`}
                  className="continue-learning-btn"
                >
                  {course.progress === 100
                    ? "Review Course"
                    : "Continue Learning"}
                  <span>→</span>
                </Link>

              </div>
            </div>
          ))}

        </div>

        {/* Explore More Courses */}
        <div className="dashboard-explore">
          <div>
            <h3>Ready to learn something new?</h3>
            <p>Explore more courses and build your skills.</p>
          </div>

          <Link to="/student/categories">
            Explore Courses →
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;
