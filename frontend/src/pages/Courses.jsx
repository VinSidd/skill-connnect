import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllCourses } from '../services/courseService';

const CATEGORY_THUMBNAILS = {
  Development:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
  'Web Development':
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
  'Data Science':
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
  'Artificial Intelligence':
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
  Design:
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80',
  Programming:
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=80',
  'Cloud Computing':
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
};

const FALLBACK_THUMBNAIL =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80';

function getCourseThumbnail(course) {
  return (
    course.thumbnail ||
    CATEGORY_THUMBNAILS[course.category] ||
    FALLBACK_THUMBNAIL
  );
}

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const fetchCourses = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllCourses();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.message ||
          'Failed to load courses. Make sure course-service is running on port 8081.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const categories = [
    'All Categories',
    ...new Set(courses.map((course) => course.category).filter(Boolean)),
  ];

  const filteredCourses = courses.filter((course) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      !searchText ||
      (course.title || '').toLowerCase().includes(searchText) ||
      (course.category || '').toLowerCase().includes(searchText) ||
      (course.trainer || '').toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === 'All Categories' ||
      course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All Categories');
  };

  return (
    <div className="courses-page">
      <section className="courses-header">
        <span className="courses-tag">EXPLORE • LEARN • GROW</span>
        <h1>
          Discover Your Next <span>Skill</span>
        </h1>
        <p>
          Explore expert-led courses, build practical skills and take
          the next step towards your career goals.
        </p>
      </section>

      <section className="course-explorer">
        <div className="course-toolbar">
          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search by course, category or trainer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search courses"
            />
            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <select
            className="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="course-results">
          <div>
            <span className="results-eyebrow">LEARN SOMETHING NEW</span>
            <h2>Explore Our Courses</h2>
            <p>Find the right course to match your goals.</p>
          </div>
          <span className="course-count">
            {loading
              ? 'Loading courses...'
              : `${filteredCourses.length} ${
                  filteredCourses.length === 1 ? 'course' : 'courses'
                } found`}
          </span>
        </div>

        {loading ? (
          <div className="no-courses">
            <h3>Loading courses...</h3>
            <p>Fetching the latest catalog from SkillConnect.</p>
          </div>
        ) : error ? (
          <div className="no-courses">
            <h3>Unable to load courses</h3>
            <p>{error}</p>
            <button
              type="button"
              className="clear-filter-btn"
              onClick={fetchCourses}
            >
              Try Again
            </button>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="course-grid">
            {filteredCourses.map((course) => (
              <article className="catalog-course-card" key={course.id}>
                <Link
                  to={`/courses/${course.id}`}
                  className="catalog-course-image-link"
                  aria-label={`View ${course.title}`}
                >
                  <img
                    className="catalog-course-image"
                    src={getCourseThumbnail(course)}
                    alt={`${course.title} course`}
                    loading="lazy"
                  />
                  <span className="catalog-course-category">
                    {course.category}
                  </span>
                </Link>

                <div className="catalog-course-content">
                  <h3>{course.title}</h3>
                  <p className="catalog-course-description">
                    {course.description}
                  </p>

                  <div className="catalog-course-meta">
                    <span><span aria-hidden="true">◷</span> {course.duration}</span>
                    <span><span aria-hidden="true">♙</span> {course.trainer}</span>
                  </div>

                  <div className="catalog-course-bottom">
                    <div>
                      <span className="catalog-fee-label">Course fee</span>
                      <strong className="catalog-course-price">
                        ₹{Number(course.fee || 0).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <Link
                      to={`/courses/${course.id}`}
                      className="catalog-course-button"
                    >
                      View Details <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-courses">
            <span className="no-courses-icon">⌕</span>
            <h3>No courses found</h3>
            <p>Try a different keyword or choose another category.</p>
            <button
              type="button"
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Courses;