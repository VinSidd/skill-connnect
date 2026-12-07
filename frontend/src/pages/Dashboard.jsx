import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStoredUser } from "../services/authService";
import {
  getEnrollmentsByStudent,
  updateEnrollmentStatus,
} from "../services/enrollmentService";

const CATEGORY_ICONS = {
  Development: "💻",
  "Web Development": "💻",
  "Data Science": "🐍",
  "Artificial Intelligence": "🤖",
  Design: "🎨",
  Programming: "☕",
  "Cloud Computing": "☁️",
};

function getCategoryIcon(category) {
  return CATEGORY_ICONS[category] || "📘";
}

function mapEnrollmentToCard(item) {
  const course = item.course || {};
  const isCompleted = item.status === "COMPLETED";

  return {
    enrollmentId: item.id,
    courseId: course.id ?? item.courseId,
    title: course.title || `Course #${item.courseId}`,
    category: course.category || "General",
    duration: course.duration || "Self-paced",
    status: item.status || "ENROLLED",
    progress: isCompleted ? 100 : 25,
    icon: getCategoryIcon(course.category),
  };
}

function Dashboard() {
  const user = getStoredUser();

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const loadEnrollments = async () => {
    if (!user?.id) {
      setEnrolledCourses([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await getEnrollmentsByStudent(user.id);
      const mapped = Array.isArray(data) ? data.map(mapEnrollmentToCard) : [];
      setEnrolledCourses(mapped);
    } catch (err) {
      setError(
        err.message ||
          "Failed to load your enrollments. Make sure enrollment-service is running on port 8082."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnrollments();
  }, [user?.id]);

  const handleMarkCompleted = async (enrollmentId) => {
    setUpdatingId(enrollmentId);
    try {
      await updateEnrollmentStatus(enrollmentId, "COMPLETED");
      setEnrolledCourses((prev) =>
        prev.map((item) =>
          item.enrollmentId === enrollmentId
            ? { ...item, status: "COMPLETED", progress: 100 }
            : item
        )
      );
    } catch (err) {
      alert(err.message || "Could not update enrollment status.");
    } finally {
      setUpdatingId(null);
    }
  };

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

  const displayName = user?.fullName || user?.name;

  return (
    <div className="dashboard-container">

      {/* Dashboard Heading */}
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">MY LEARNING</span>
          <h1>My Learning Dashboard</h1>
          <p>
            {displayName
              ? `Welcome back, ${displayName}! Keep learning and make progress towards your goals.`
              : "Welcome back! Keep learning and make progress towards your goals."}
          </p>
        </div>

        <Link
          to="/courses"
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

          <Link to="/courses">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="no-courses">
            <h3>Loading your courses...</h3>
            <p>Fetching your enrollments from SkillConnect.</p>
          </div>
        ) : error ? (
          <div className="no-courses">
            <h3>Unable to load enrollments</h3>
            <p>{error}</p>
            <button
              type="button"
              className="dashboard-browse-btn"
              onClick={loadEnrollments}
            >
              Try Again
            </button>
          </div>
        ) : enrolledCourses.length === 0 ? (
          <div className="no-courses">
            <h3>No enrolled courses yet</h3>
            <p>Browse the course catalog and enroll in your first course.</p>
            <Link to="/courses" className="dashboard-browse-btn">
              Explore Courses →
            </Link>
          </div>
        ) : (
          /* Course Cards */
          <div className="enrolled-course-grid">

            {enrolledCourses.map((course) => (
              <div className="enrolled-course-card" key={course.enrollmentId}>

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
                    to={`/courses/${course.courseId}`}
                    className="continue-learning-btn"
                  >
                    {course.progress === 100
                      ? "Review Course"
                      : "Continue Learning"}
                    <span>→</span>
                  </Link>

                  {course.progress !== 100 && (
                    <button
                      type="button"
                      className="continue-learning-btn"
                      style={{ marginTop: "0.5rem", width: "100%", cursor: "pointer" }}
                      disabled={updatingId === course.enrollmentId}
                      onClick={() => handleMarkCompleted(course.enrollmentId)}
                    >
                      {updatingId === course.enrollmentId
                        ? "Updating..."
                        : "Mark as Completed ✓"}
                    </button>
                  )}

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Explore More Courses */}
        <div className="dashboard-explore">
          <div>
            <h3>Ready to learn something new?</h3>
            <p>Explore more courses and build your skills.</p>
          </div>

          <Link to="/courses">
            Explore Courses →
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;