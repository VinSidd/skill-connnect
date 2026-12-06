import { useState } from 'react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    category: 'Development',
    description: 'Learn HTML, CSS, JavaScript, React and backend development.',
    duration: '12 Weeks',
    trainer: 'Rahul Sharma',
    fee: 4999,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Python for Data Analysis',
    category: 'Data Science',
    description: 'Learn Python, data manipulation, analysis and visualization.',
    duration: '8 Weeks',
    trainer: 'Priya Verma',
    fee: 3499,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Introduction to Machine Learning',
    category: 'Artificial Intelligence',
    description: 'Understand machine learning algorithms and their applications.',
    duration: '10 Weeks',
    trainer: 'Amit Kumar',
    fee: 4499,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    description: 'Learn user interface design and user experience principles.',
    duration: '6 Weeks',
    trainer: 'Neha Singh',
    fee: 2999,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    title: 'Java Programming',
    category: 'Programming',
    description: 'Build a strong foundation in Java programming and OOP.',
    duration: '8 Weeks',
    trainer: 'Vikram Patel',
    fee: 3499,
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 6,
    title: 'Cloud Computing Essentials',
    category: 'Cloud Computing',
    description: 'Explore cloud concepts, services and deployment basics.',
    duration: '5 Weeks',
    trainer: 'Anjali Mehta',
    fee: 2499,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
  },
];

function Courses() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = [
    'All Categories',
    'Development',
    'Data Science',
    'Artificial Intelligence',
    'Design',
    'Programming',
    'Cloud Computing',
  ];

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(searchText) ||
      course.category.toLowerCase().includes(searchText) ||
      course.trainer.toLowerCase().includes(searchText);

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
            {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} found
          </span>
        </div>

        {filteredCourses.length > 0 ? (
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
                    src={course.thumbnail}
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
                        ₹{course.fee.toLocaleString('en-IN')}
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