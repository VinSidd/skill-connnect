package com.skillconnect.course.service;

import com.skillconnect.course.entity.Course;
import com.skillconnect.course.exception.ResourceNotFoundException;
import com.skillconnect.course.repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class CourseService {
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(long id) {
        return courseRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public Course createCourse(Course course){
        course.setId(null);
        return courseRepository.save(course);
    }

    public Course updateCourse(Long id, Course updatedCourse) {
        Course existing = getCourseById(id);
        existing.setTitle(updatedCourse.getTitle());
        existing.setCategory(updatedCourse.getCategory());
        existing.setDescription(updatedCourse.getDescription());
        existing.setDuration(updatedCourse.getDuration());
        existing.setTrainer(updatedCourse.getTrainer());
        existing.setFee(updatedCourse.getFee());
        return courseRepository.save(existing);
    }

    public void deleteCourse(Long id) {
        Course existing = getCourseById(id);
        courseRepository.delete(existing);
    }

    public List<Course> searchCourses(String name, String category) {
        boolean hasName = name != null && !name.trim().isEmpty();
        boolean hasCategory = category != null && !category.trim().isEmpty();
        if(hasName && hasCategory) {
            return courseRepository.findByTitleContainingIgnoreCaseAndCategoryIgnoreCase(name.trim(), category.trim());
        } else if (hasName) {
            return courseRepository.findByTitleContainingIgnoreCase(name.trim());
        } else if (hasCategory) {
            return courseRepository.findByCategoryIgnoreCase(category.trim());
        }
        return courseRepository.findAll();
    }
}
