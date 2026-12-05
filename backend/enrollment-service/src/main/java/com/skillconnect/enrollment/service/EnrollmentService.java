package com.skillconnect.enrollment.service;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.dto.CourseDto;
import com.skillconnect.enrollment.dto.EnrollmentRequest;
import com.skillconnect.enrollment.dto.EnrollmentResponse;
import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.entity.EnrollmentStatus;
import com.skillconnect.enrollment.exception.DuplicateEnrollmentException;
import com.skillconnect.enrollment.exception.ResourceNotFoundException;
import com.skillconnect.enrollment.exception.ServiceUnavailableException;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import feign.FeignException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service 
public class EnrollmentService {
    private final EnrollmentRepository enrollmentRepository;
    private final CourseClient courseClient;

    public EnrollmentService(EnrollmentRepository enrollmentRepository, CourseClient courseClient) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseClient = courseClient;
    }

    public EnrollmentResponse enrollStudent(EnrollmentRequest request) {
        Long studentId = request.getStudentId();
        Long courseId = request.getCourseId();

        if(enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new DuplicateEnrollmentException("Student " + studentId + " is aldready enrolled in course " + courseId );
        }

        CourseDto course = fetchRequiredCourse(courseId);

        Enrollment enrollment = new Enrollment(studentId, courseId);
        Enrollment saved = enrollmentRepository.save(enrollment);

        return EnrollmentResponse.from(saved, course);
    }

    public List<EnrollmentResponse> getAllEnrollments() {
        return enrollmentRepository.findAll()
            .stream()
            .map(enrollment -> EnrollmentResponse.from(enrollment, fetchCourseOrNull(enrollment.getCourseId())))
            .toList();
    }

    public EnrollmentResponse getEnrollmentById(Long id) {
        Enrollment enrollment = findOrThrow(id);
        return EnrollmentResponse.from(enrollment, fetchCourseOrNull(enrollment.getCourseId()));
    }

    public List<EnrollmentResponse> getEnrollmentsByStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId)
            .stream().map(enrollment -> EnrollmentResponse.from(enrollment, fetchCourseOrNull(enrollment.getCourseId())))
            .toList();
    }

    public List<EnrollmentResponse> getEnrollmentsByCourse(Long courseId) {
        CourseDto course = fetchCourseOrNull(courseId);
        return enrollmentRepository.findByCourseId(courseId)
        .stream()
        .map(enrollment -> EnrollmentResponse.from(enrollment, course))
        .toList();
    }

    public boolean isStudentEnrolled(Long studentId, Long courseId) {
        return enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId);
    }

    public EnrollmentResponse updateEnrollmentStatus(Long id, EnrollmentStatus status) {
        Enrollment enrollment = findOrThrow(id);
        enrollment.setStatus(status);
        Enrollment updated = enrollmentRepository.save(enrollment);
        return EnrollmentResponse.from(updated, fetchCourseOrNull(updated.getCourseId()));

    }

    public void deleteEnrollment(Long id) {
        Enrollment enrollment = findOrThrow(id);
        enrollmentRepository.delete(enrollment);
    }

    private Enrollment findOrThrow(Long id) {
        return enrollmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found with id: " + id));   
    }

    private CourseDto fetchRequiredCourse(Long courseId) {
        try {
            return courseClient.getCourseById(courseId);
        } catch(FeignException.NotFound ex) {
            throw new ResourceNotFoundException("Cannot enroll: Coruse not found with id: " + courseId);
        } catch(FeignException ex) {
            throw new ServiceUnavailableException("Course service is currently unavailable. Please try again.");
        }
    }

    private CourseDto fetchCourseOrNull(Long courseId) {
        try {
            return courseClient.getCourseById(courseId);
        } catch(FeignException ex) {
            return null;
        }
    }

}
