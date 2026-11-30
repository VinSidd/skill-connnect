
import { useParams, Link } from 'react-router-dom'

const courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    category: 'Web Development',
    icon: '💻',
    description:
      'Learn to build modern web applications using HTML, CSS, JavaScript, React, Node.js and MongoDB.',
    level: 'Beginner',
    duration: '12 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 40,
  },
  {
    id: 2,
    title: 'Python for Data Analysis',
    category: 'Data Science',
    icon: '🐍',
    description:
      'Learn Python programming and analyze data using essential libraries and practical examples.',
    level: 'Beginner',
    duration: '8 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 32,
  },
  {
    id: 3,
    title: 'Introduction to Machine Learning',
    category: 'AI & ML',
    icon: '🤖',
    description:
      'Understand machine learning fundamentals, algorithms, model training and real-world applications.',
    level: 'Intermediate',
    duration: '10 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 35,
  },
  {
    id: 4,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    icon: '🎨',
    description:
      'Learn user interface design, wireframing, prototyping and user experience principles.',
    level: 'Beginner',
    duration: '6 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 24,
  },
  {
    id: 5,
    title: 'Java Programming',
    category: 'Programming',
    icon: '☕',
    description:
      'Learn Java programming, object-oriented concepts, problem solving and core Java fundamentals.',
    level: 'Beginner',
    duration: '8 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 30,
  },
  {
    id: 6,
    title: 'Cloud Computing Essentials',
    category: 'Cloud Computing',
    icon: '☁️',
    description:
      'Explore cloud computing concepts, cloud services, deployment and cloud infrastructure.',
    level: 'Beginner',
    duration: '6 Weeks',
    instructor: 'SkillConnect Team',
    lessons: 20,
  },
]

function CourseDetails() {
  const { id } = useParams()

  const course = courses.find(
    (item) => item.id === Number(id)
  )

  if (!course) {
    return (
      <div className="course-details">
        <h2>Course not found</h2>
        <Link to="/courses">Back to Courses</Link>
      </div>
    )
  }

  return (
    <div className="course-details">

      <nav className="navbar">
        <Link to="/" className="logo">
          SkillConnect
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="course-detail-container">

        <div className="course-detail-left">

          <span className="course-category">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p className="course-detail-description">
            {course.description}
          </p>

          <div className="course-detail-info">
            <p>📚 Level: {course.level}</p>
            <p>⏱ Duration: {course.duration}</p>
            <p>📖 Lessons: {course.lessons}</p>
            <p>👨‍🏫 Instructor: {course.instructor}</p>
          </div>

          <h2>What you will learn</h2>

          <ul className="learning-list">
            <li>Understand the fundamental concepts</li>
            <li>Develop practical skills through examples</li>
            <li>Work on real-world projects</li>
            <li>Improve your technical knowledge</li>
          </ul>

          <Link to="/login" className="enroll-button">
            Enroll Now
          </Link>

          <br />

          <Link to="/courses" className="back-link">
            ← Back to Courses
          </Link>

        </div>

        <div className="course-detail-card">

          <div className="course-detail-icon">
            {course.icon}
          </div>

          <h2>{course.title}</h2>

          <p>{course.level} Level</p>

          <hr />

          <p>📅 {course.duration}</p>
          <p>📚 {course.lessons} Lessons</p>
          <p>🎓 Certificate of Completion</p>

          <Link to="/login" className="enroll-button">
            Enroll in Course
          </Link>

        </div>

      </section>

    </div>
  )
}

export default CourseDetails
