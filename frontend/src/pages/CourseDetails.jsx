import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { getStoredUser, isAuthenticated } from '../services/authService';
import { getCourseById } from '../services/courseService';
import { checkEnrollment, enrollInCourse } from '../services/enrollmentService';

const CATEGORY_THUMBNAILS = {
  Development:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=80',
  'Web Development':
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=80',
  'Data Science':
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80',
  'Artificial Intelligence':
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&auto=format&fit=crop&q=80',
  Design:
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&auto=format&fit=crop&q=80',
  Programming:
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1000&auto=format&fit=crop&q=80',
  'Cloud Computing':
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=80',
};

const FALLBACK_THUMBNAIL =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80';

function getCourseThumbnail(course) {
  return (
    course.thumbnail ||
    CATEGORY_THUMBNAILS[course.category] ||
    FALLBACK_THUMBNAIL
  );
}

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const loggedIn = isAuthenticated();
  const user = getStoredUser();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollMessage, setEnrollMessage] = useState('');
  const [enrollError, setEnrollError] = useState('');

  useEffect(() => {
    let active = true;

    const loadCourseAndStatus = async () => {
      setLoading(true);
      setError('');
      setEnrollMessage('');
      setEnrollError('');

      try {
        const courseData = await getCourseById(id);
        if (!active) return;
        setCourse(courseData);

        if (loggedIn && user?.id) {
          try {
            const status = await checkEnrollment(user.id, Number(id));
            if (active) {
              setIsEnrolled(Boolean(status?.enrolled ?? status));
            }
          } catch {
            // Keep page usable even if enrollment-service is temporarily down
          }
        }
      } catch (err) {
        if (active) {
          setCourse(null);
          setError(err.message || 'The course you are looking for is unavailable.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadCourseAndStatus();

    return () => {
      active = false;
    };
  }, [id, loggedIn, user?.id]);

  const handleEnroll = async () => {
    if (!loggedIn || !user?.id) {
      navigate('/login', { state: { from: location } });
      return;
    }

    setEnrolling(true);
    setEnrollError('');
    setEnrollMessage('');

    try {
      await enrollInCourse(user.id, Number(id));
      setIsEnrolled(true);
      setEnrollMessage('Successfully enrolled! View this course in your dashboard.');
    } catch (err) {
      const msg = err.message || 'Could not complete enrollment.';
      if (msg.toLowerCase().includes('already enrolled')) {
        setIsEnrolled(true);
      }
      setEnrollError(msg);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="course-not-found">
        <h2>Loading course...</h2>
        <p>Fetching course details from SkillConnect.</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course not found</h2>
        <p>{error || 'The course you are looking for is unavailable.'}</p>
        <Link to="/courses" className="back-link">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  const thumbnail = getCourseThumbnail(course);
  const level = course.level || 'All Levels';
  const trainerName = course.trainer || 'SkillConnect Trainer';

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
            <span>♙ {trainerName}</span>
            <span>● {level}</span>
          </div>
        </div>
      </section>

      {/* COURSE INFORMATION */}
      <section className="detail-main">

        <div className="detail-left">

          <div className="detail-image-wrapper">
            <img
              src={thumbnail}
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
                {trainerName.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{trainerName}</h3>
                <p>Course Trainer</p>
              </div>
            </div>
          </div>

        </div>

        {/* ENROLLMENT CARD */}
        <aside className="enrollment-card">

          <img
            src={thumbnail}
            alt=""
            className="enrollment-thumbnail"
          />

          <div className="enrollment-card-content">

            <span className="enrollment-label">
              COURSE FEE
            </span>

            <h2 className="detail-price">
              ₹{Number(course.fee || 0).toLocaleString('en-IN')}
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
              <strong>{level}</strong>
            </div>

            <div className="enrollment-info-row">
              <span>Trainer</span>
              <strong>{trainerName}</strong>
            </div>

            {!loggedIn ? (
              <>
                <Link
                  to="/login"
                  state={{ from: location }}
                  className="detail-enroll-button"
                >
                  Login to Enroll →
                </Link>
                <p className="enrollment-note">
                  Log in to continue with your enrollment.
                </p>
              </>
            ) : isEnrolled ? (
              <>
                <Link to="/dashboard" className="detail-enroll-button">
                  Go to Dashboard →
                </Link>
                <p className="enrollment-note">
                  {enrollMessage || 'You are already enrolled in this course.'}
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="detail-enroll-button"
                >
                  {enrolling ? 'Enrolling...' : 'Enroll Now →'}
                </button>
                <p className="enrollment-note">
                  Instant access will appear in your student dashboard.
                </p>
              </>
            )}

            {enrollError && (
              <p className="login-error" style={{ marginTop: '0.75rem' }}>
                {enrollError}
              </p>
            )}

          </div>
        </aside>

      </section>
    </div>
  );
}

export default CourseDetails;