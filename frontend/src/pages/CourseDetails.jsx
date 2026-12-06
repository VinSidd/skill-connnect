
import { useParams, Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    category: 'Development',
    description:
      'Learn HTML, CSS, JavaScript, React and backend development. Build modern, responsive web applications and understand how frontend and backend technologies work together.',
    duration: '12 Weeks',
    trainer: 'Rahul Sharma',
    fee: 4999,
    thumbnail:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=80',
    level: 'Beginner',
  },
  {
    id: 2,
    title: 'Python for Data Analysis',
    category: 'Data Science',
    description:
      'Learn Python, data manipulation, analysis and visualization. Explore how to work with datasets and understand useful data analysis techniques.',
    duration: '8 Weeks',
    trainer: 'Priya Verma',
    fee: 3499,
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80',
    level: 'Beginner',
  },
  {
    id: 3,
    title: 'Introduction to Machine Learning',
    category: 'Artificial Intelligence',
    description:
      'Understand machine learning algorithms and their applications. Explore fundamental concepts and how machine learning models are used to solve problems.',
    duration: '10 Weeks',
    trainer: 'Amit Kumar',
    fee: 4499,
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&auto=format&fit=crop&q=80',
    level: 'Intermediate',
  },
  {
    id: 4,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    description:
      'Learn user interface design and user experience principles. Understand how to create user-friendly digital experiences through design fundamentals.',
    duration: '6 Weeks',
    trainer: 'Neha Singh',
    fee: 2999,
    thumbnail:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&auto=format&fit=crop&q=80',
    level: 'Beginner',
  },
  {
    id: 5,
    title: 'Java Programming',
    category: 'Programming',
    description:
      'Build a strong foundation in Java programming and OOP. Learn programming fundamentals and object-oriented programming concepts.',
    duration: '8 Weeks',
    trainer: 'Vikram Patel',
    fee: 3499,
    thumbnail:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1000&auto=format&fit=crop&q=80',
    level: 'Beginner',
  },
  {
    id: 6,
    title: 'Cloud Computing Essentials',
    category: 'Cloud Computing',
    description:
      'Explore cloud concepts, services and deployment basics. Understand cloud infrastructure and the fundamentals of cloud computing.',
    duration: '5 Weeks',
    trainer: 'Anjali Mehta',
    fee: 2499,
    thumbnail:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=80',
    level: 'Beginner',
  },
];

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course not found</h2>
        <p>The course you are looking for is unavailable.</p>
        <Link to="/courses" className="back-link">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="course-details-page">

      {/* COURSE HERO */}
      <section className="detail-hero">
        <div className="detail-hero-content">
          <Link to="/courses" className="detail-back-link">
            ← Back to Courses
          </Link>

          <span className="detail-category">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <div className="detail-quick-info">
            <span>◷ {course.duration}</span>
            <span>♙ {course.trainer}</span>
            <span>● {course.level}</span>
          </div>
        </div>
      </section>

      {/* COURSE INFORMATION */}
      <section className="detail-main">

        <div className="detail-left">

          <div className="detail-image-wrapper">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="detail-course-image"
            />
          </div>

          <div className="detail-section">
            <h2>About This Course</h2>
            <p>{course.description}</p>
          </div>

          <div className="detail-section">
            <h2>What You Will Learn</h2>

            <div className="learning-points">
              <div className="learning-point">
                <span>✓</span>
                Understand the fundamental concepts
              </div>

              <div className="learning-point">
                <span>✓</span>
                Develop practical technical skills
              </div>

              <div className="learning-point">
                <span>✓</span>
                Apply your knowledge through examples
              </div>

              <div className="learning-point">
                <span>✓</span>
                Build a strong foundation in the subject
              </div>
            </div>
          </div>

          <div className="detail-section instructor-section">
            <h2>Your Trainer</h2>

            <div className="trainer-card">
              <div className="trainer-avatar">
                {course.trainer.charAt(0)}
              </div>

              <div>
                <h3>{course.trainer}</h3>
                <p>Course Trainer</p>
              </div>
            </div>
          </div>

        </div>

        {/* ENROLLMENT CARD */}
        <aside className="enrollment-card">

          <img
            src={course.thumbnail}
            alt=""
            className="enrollment-thumbnail"
          />

          <div className="enrollment-card-content">

            <span className="enrollment-label">
              COURSE FEE
            </span>

            <h2 className="detail-price">
              ₹{course.fee.toLocaleString('en-IN')}
            </h2>

            <p className="enrollment-subtitle">
              One-time course fee
            </p>

            <div className="enrollment-divider"></div>

            <h3>Course Information</h3>

            <div className="enrollment-info-row">
              <span>Category</span>
              <strong>{course.category}</strong>
            </div>

            <div className="enrollment-info-row">
              <span>Duration</span>
              <strong>{course.duration}</strong>
            </div>

            <div className="enrollment-info-row">
              <span>Level</span>
              <strong>{course.level}</strong>
            </div>

            <div className="enrollment-info-row">
              <span>Trainer</span>
              <strong>{course.trainer}</strong>
            </div>

            <Link to="/login" className="detail-enroll-button">
              Enroll Now →
            </Link>

            <p className="enrollment-note">
              Log in to continue with your enrollment.
            </p>

          </div>
        </aside>

      </section>
    </div>
  );
}

export default CourseDetails;
