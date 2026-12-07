# SkillConnect – Course Enrollment Platform

## Academic Project Report

**Submitted for:** [Insert Course / Degree Name, e.g., B.Tech in Computer Science]  
**Project Title:** SkillConnect – Course and Enrollment Management Platform  
**Backend:** Java 25, Spring Boot 4.2.0, Spring Data JPA  
**Database:** MySQL 8.0  
**Frontend:** React 19, Vite 8  
**Tools:** Maven, Spring Cloud OpenFeign, Lombok, Git, Postman, Swagger/OpenAPI (planned)  
**Academic Session:** [Insert Academic Session]  
**Student Name:** [Insert Student Name]  
**Roll Number:** [Insert Roll Number]  
**Institution:** [Insert Institution Name]

---

# Front Matter

## Abstract

SkillConnect is a full-stack course discovery and enrollment management platform developed to simplify the process of publishing educational courses and registering students. Conventional course administration may depend on manual records, spreadsheets, or loosely integrated applications, resulting in duplicate entries, inconsistent records, limited search capability, and delayed status updates. The proposed system separates its backend into independently deployable Spring Boot services for authentication, course management, and enrollment management, while a React-based interface provides the end-user portal. The course service exposes RESTful APIs for creating, updating, deleting, searching, and retrieving course records. The enrollment service maintains student-course registrations, prevents duplicate enrollment, validates enrollment status, and communicates with the course service using Spring Cloud OpenFeign. Both services use Spring Data JPA for relational persistence and MySQL 8.0 for storing shared domain data. The system provides role-oriented users: students and administrators. Student-facing pages support course discovery and enrollment workflows, while administrative operations are represented through course and enrollment APIs. Jakarta validation is applied to API request data, and exceptions are translated into meaningful HTTP responses. The React frontend uses a component-based design and React Router for navigation. The project demonstrates service-oriented architecture, layered application design, REST API development, relational database modeling, inter-service communication, and basic validation and error handling. It provides a practical foundation for role-based security, JWT authentication, API documentation, Docker deployment, and cloud scalability in future iterations.

## List of Abbreviations

| Abbreviation | Expansion |
|---|---|
| API | Application Programming Interface |
| CRUD | Create, Read, Update and Delete |
| CORS | Cross-Origin Resource Sharing |
| DTO | Data Transfer Object |
| DFD | Data Flow Diagram |
| ER | Entity-Relationship |
| Feign | Declarative HTTP client provided by Spring Cloud OpenFeign |
| HTTP | Hypertext Transfer Protocol |
| JPA | Java Persistence API |
| JSON | JavaScript Object Notation |
| JWT | JSON Web Token |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| SPA | Single-Page Application |
| SQL | Structured Query Language |
| UI | User Interface |
| URI | Uniform Resource Identifier |

---

# Chapter 1: Introduction

## 1.1 Project Overview

SkillConnect is a course catalog and enrollment platform intended for online learning and skill-development organizations. The application consists of a React frontend and three Spring Boot backend services:

1. **Authentication Service** — project entry point for future signup, login, and token-based identity management.
2. **Course Service** — manages course records and exposes course CRUD and search operations.
3. **Enrollment Service** — manages student-course enrollment records and retrieves course information from the course service.

The frontend provides public pages for home, courses, course details, about, contact, login, and signup. Authenticated-style student areas include dashboard, enrollment, profile, and category navigation. The backend services communicate with a MySQL database named `skill_connect_db` and run on ports 8081, 8082, and 8083 respectively.

## 1.2 Problem Statement

Traditional course administration frequently involves manual registers, spreadsheets, telephone inquiries, or disconnected systems. Such processes present the following limitations:

- Course information may be inconsistent across departments or applications.
- Duplicate enrollment records can cause incorrect counts and inaccurate reporting.
- Manual searches are inefficient for title- and category-based filtering.
- There is no reliable centralized record of course and enrollment status.
- Disconnected systems require repeated data entry and can create synchronization failures.
- Operational reports and administrative actions require manual extraction and verification.
- Existing software may not provide responsive web access or structured API integration.

SkillConnect addresses these issues by maintaining standardized relational records and exposing validated REST APIs. It applies an independent course service and enrollment service to separate domain responsibilities.

## 1.3 Objectives of the Project

The principal objectives are:

- To provide centralized course creation and management.
- To support course search by title and category.
- To allow a student to enroll in an existing course only once.
- To store enrollment status and enrollment date.
- To retrieve enrollment records by student or course.
- To support status updates and cancellation or removal of enrollments.
- To implement inter-service communication using OpenFeign.
- To provide clear HTTP status codes and exception responses.
- To demonstrate layered Spring Boot architecture and JPA-based persistence.
- To provide a responsive React interface with reusable components and route navigation.
- To establish a maintainable foundation for future JWT authentication and authorization.

## 1.4 Scope of the System

### 1.4.1 In-Scope Features

- Course CRUD operations.
- Case-insensitive course title and category search.
- Enrollment creation and duplicate prevention.
- Enrollment retrieval, status update, and deletion.
- Student-based and course-based enrollment queries.
- Cross-service course validation.
- React public and student portal navigation.
- MySQL schema and sample course data.
- Bean validation and centralized exception handling.

### 1.4.2 User Roles

| Role | Intended Capabilities |
|---|---|
| Student | Browse courses, view details, enroll, view enrollments and profile |
| Administrator | Create, update, search, and remove courses; monitor and update enrollment records |

> **Implementation note:** The database schema and Spring Security dependency define the intended security model. Complete JWT issuance, credential verification, protected route enforcement, and role-specific API authorization should be considered the next implementation stage; they are not fully implemented in the current source snapshot.

### 1.4.3 System Boundary

The system does not currently include payment processing, certificate generation, live classes, automated email notifications, instructor assignments, or a production API gateway. These functions are identified as future enhancements.

---

# Chapter 2: Literature Survey & Feasibility Study

## 2.1 Study of Existing Systems and Drawbacks

### 2.1.1 Manual Administration

Manual systems rely on forms, registers, and human verification. They are inexpensive at small scale but permit typographical errors, data duplication, difficult retrieval, and weak auditability.

### 2.1.2 Spreadsheet-Based Systems

Spreadsheet systems support faster sorting and filtering but do not enforce strong data relationships or transactional behavior. Concurrent changes may create conflicting versions, and formulas or macros can become difficult to maintain.

### 2.1.3 Monolithic Course Portals

Monolithic web applications improve availability and centralize operations but may increase coupling. A single large deployment may require all modules to be updated together, and scaling one function requires scaling the entire application.

### 2.1.4 Proposed SkillConnect Approach

SkillConnect uses REST-based Spring Boot services and separates course administration from enrollment processing. Course details are retrieved through OpenFeign instead of being duplicated in the enrollment service. Spring Data JPA provides a consistent ORM abstraction for relational persistence.

## 2.2 Advantages of the Proposed Spring Boot System

- **Layered architecture:** controllers handle HTTP, services implement business rules, repositories perform persistence, and entities represent domain data.
- **Dependency injection:** Spring manages service and repository dependencies through constructor injection.
- **Embedded server:** Spring Boot applications can run directly using Maven or the executable JAR.
- **Convention over configuration:** starter dependencies and sensible defaults reduce infrastructure setup.
- **REST support:** annotations simplify endpoint declaration and JSON serialization.
- **Validation:** Jakarta Validation prevents invalid data from reaching service operations.
- **Relational integration:** Spring Data JPA maps entities to MySQL tables.
- **Inter-service communication:** OpenFeign defines the course client in a declarative interface.
- **Error handling:** exception handlers can return consistent HTTP responses.
- **Frontend integration:** CORS configuration permits browser access from the Vite development origin.

## 2.3 Feasibility Study

### 2.3.1 Technical Feasibility

The required technologies are mature and available for the Java ecosystem. Java 25, Spring Boot 4.2.0, Spring Cloud OpenFeign, React, Vite, Maven, and MySQL satisfy the implementation requirements. The system requires a MySQL server, Java runtime, Node.js, and a compatible browser. The source uses standard Maven wrappers and can be extended with Docker later.

### 2.3.2 Operational Feasibility

The application follows familiar web workflows. An administrator can maintain courses, and a student can browse and register for courses. REST endpoints make the platform accessible to Postman, Swagger-capable clients, mobile applications, or future portals. The frontend routes are organized around public and student-oriented areas.

### 2.3.3 Economic Feasibility

Spring Boot, React, Maven, MySQL Community Edition, Vite, Git, Postman, and JUnit are open-source or commonly available tools. The project therefore avoids proprietary runtime licensing for a college or prototype deployment. The principal costs are development time, hosting, database administration, backups, and security certification.

### 2.3.4 Schedule and Resource Feasibility

The project is divided into database design, backend implementation, frontend development, integration, testing, and documentation. Existing development machines are sufficient for local execution. Scaling or production deployment would require additional infrastructure.

---

# Chapter 3: System Analysis & Design

## 3.1 Software Requirements Specification

### 3.1.1 Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The system shall list all available courses. |
| FR-02 | The system shall retrieve a course by its unique identifier. |
| FR-03 | The administrator shall create a valid course record. |
| FR-04 | The administrator shall update an existing course. |
| FR-05 | The administrator shall delete a course record. |
| FR-06 | The system shall search courses by title and/or category. |
| FR-07 | The student shall submit a student identifier and course identifier to enroll. |
| FR-08 | The system shall reject duplicate student-course enrollment. |
| FR-09 | The system shall validate that the requested course exists. |
| FR-10 | The system shall list enrollments for a student. |
| FR-11 | The system shall list enrollments for a course. |
| FR-12 | The system shall update enrollment status. |
| FR-13 | The system shall remove an enrollment. |
| FR-14 | The frontend shall provide public course and information routes. |
| FR-15 | The frontend shall provide student portal navigation. |

### 3.1.2 Non-Functional Requirements

| Category | Requirement |
|---|---|
| Availability | Each service should start independently and report errors when its dependent service is unavailable. |
| Reliability | Database constraints shall prevent invalid roles, negative fees, and duplicate enrollment pairs. |
| Performance | Single-record and indexed queries should execute efficiently for moderate datasets. |
| Usability | REST responses and frontend pages shall use clear labels and errors. |
| Security | Future implementation shall secure credentials, APIs, and role-based actions using JWT or session authentication. |
| Maintainability | Code shall remain organized into controller, service, repository, entity, DTO, client, and exception packages. |
| Portability | Configuration shall allow environment-specific database credentials and service URLs. |
| Interoperability | Services shall exchange JSON over HTTP. |
| Scalability | Stateless services can be replicated after a central authentication strategy is introduced. |

## 3.2 Hardware and Software Requirements

### 3.2.1 Development Requirements

| Component | Minimum/Recommended Requirement |
|---|---|
| Processor | Dual-core 64-bit processor or newer |
| Memory | 8 GB RAM recommended |
| Storage | 5 GB free space recommended |
| Operating System | Windows, Linux, or macOS |
| Java | JDK 25 |
| Build tool | Maven, including Maven Wrapper |
| Database | MySQL 8.0 or compatible |
| Frontend runtime | Node.js and npm/yarn/pnpm compatible with Vite 8 |
| Browser | Modern Chrome, Edge, Firefox, or Safari |
| Tools | VS Code/IntelliJ IDEA, Git, Postman |

### 3.2.2 Deployment Requirements

- Java runtime compatible with Java 25.
- MySQL instance accessible to all three services.
- Environment variable `DB_PASSWORD` for database credentials.
- Network access to port 8081 for the enrollment-to-course Feign call.
- Network access to port 5173 for the Vite development frontend.
- HTTPS reverse proxy for production deployment.

## 3.3 System Architecture

```mermaid
flowchart LR
    Browser[React / Browser] --> Controller

    subgraph CourseService[Course Service :8081]
        Controller[CourseController] --> Service[CourseService]
        Service --> Repository[CourseRepository]
    end

    subgraph EnrollmentService[Enrollment Service :8082]
        EC[EnrollmentController] --> ES[EnrollmentService]
        ES --> ER[EnrollmentRepository]
        ES --> FC[CourseClient / OpenFeign]
    end

    subgraph AuthService[Auth Service :8083]
        Auth[Authentication Entry Point]
    end

    Repository --> DB[(MySQL skill_connect_db)]
    ER --> DB
    FC --> Controller
```

A browser or API client sends an HTTP request to a REST controller. The controller performs request binding and validation before invoking a service. The service implements business rules and invokes a JPA repository. The repository translates repository operations into SQL through Hibernate. Enrollment operations additionally use an OpenFeign client to verify course existence and retrieve course details.

## 3.4 Database Design

### 3.4.1 `users`

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| full_name | VARCHAR(100) | NOT NULL | User's full name |
| email | VARCHAR(150) | NOT NULL, UNIQUE | Login email |
| password | VARCHAR(255) | NOT NULL | Encoded password |
| role | VARCHAR(20) | NOT NULL, CHECK IN ('STUDENT','ADMIN') | User role |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

### 3.4.2 `courses`

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique course identifier |
| title | VARCHAR(150) | NOT NULL | Course title |
| category | VARCHAR(100) | NOT NULL | Course category |
| description | TEXT | NULL | Course description |
| duration | VARCHAR(50) | NOT NULL | Course duration |
| trainer | VARCHAR(100) | NOT NULL | Instructor/trainer name |
| fee | DECIMAL(10,2) | NOT NULL, >= 0 | Course fee |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | NOT NULL, AUTO UPDATE | Modification timestamp |

Indexes: `idx_courses_title`, `idx_course_category`. A fee check constraint prevents negative values.

### 3.4.3 `enrollments`

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique enrollment identifier |
| student_id | BIGINT | NOT NULL | Identifier of the student |
| course_id | BIGINT | NOT NULL | Identifier of the course |
| enrollment_date | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Enrollment timestamp |
| status | VARCHAR(20) | NOT NULL, CHECK IN ('ENROLLED','COMPLETED','CANCELLED') | Enrollment status |

Unique constraint: (`student_id`, `course_id`) prevents duplicate enrollment pairs. The Java entity stores `studentId` and `courseId` directly rather than defining JPA relationships.

## 3.5 Use Case Diagram

```mermaid
flowchart LR
    Student((Student)) --> Browse[Browse Courses]
    Student --> Search[Search Courses]
    Student --> Details[View Course Details]
    Student --> Enroll[Enroll in Course]
    Student --> ViewEnrollments[View My Enrollments]

    Admin((Administrator)) --> CreateCourse[Create Course]
    Admin --> UpdateCourse[Update Course]
    Admin --> DeleteCourse[Delete Course]
    Admin --> ManageEnrollment[View/Update Enrollment]

    System((Spring Boot System)) --> Validate[Validate Request]
    System --> Persist[(Persist in MySQL)]
    System --> Feign[Verify Course with OpenFeign]
```

## 3.6 Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ ENROLLMENTS : creates
    COURSES ||--o{ ENROLLMENTS : receives

    USERS {
        bigint id PK
        varchar full_name
        varchar email UK
        varchar password
        varchar role
        timestamp created_at
    }

    COURSES {
        bigint id PK
        varchar title
        varchar category
        text description
        varchar duration
        varchar trainer
        decimal fee
        timestamp created_at
        timestamp updated_at
    }

    ENROLLMENTS {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        datetime enrollment_date
        varchar status
    }
```

## 3.7 Data Flow Diagrams

### 3.7.1 DFD Level 0

```mermaid
flowchart LR
    Student[Student] -->|Course search/enrollment request| System[SkillConnect Platform]
    Admin[Administrator] -->|Course/enrollment operations| System
    System -->|Course and enrollment responses| Student
    System -->|Management responses/reports| Admin
    System -->|SQL operations| Database[(MySQL Database)]
```

### 3.7.2 DFD Level 1

```mermaid
flowchart LR
    Student[Student] -->|Search/browse request| C1[Course Process]
    Student -->|Enrollment request| E1[Enrollment Process]
    Admin[Administrator] -->|Create/update/delete| C1
    Admin -->|Status update/remove| E1

    C1 -->|Course records| CR[(Course Table)]
    C1 -->|Course response| Student

    E1 -->|Student/course identifiers| OC[OpenFeign Course Check]
    OC -->|Course response| E1
    E1 -->|Enrollment records| ER[(Enrollment Table)]
    E1 -->|Enrollment response| Student
```

---

# Chapter 4: Implementation

## 4.1 Project Directory Structure

```text
skill-connnect-main/
├── backend/
│   ├── auth-service/
│   │   ├── pom.xml
│   │   └── src/main/java/com/skillconnect/auth/
│   ├── course-service/
│   │   ├── pom.xml
│   │   └── src/main/java/com/skillconnect/course/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── entity/
│   │       ├── config/
│   │       └── exception/
│   └── enrollment-service/
│       ├── pom.xml
│       └── src/main/java/com/skillconnect/enrollment/
│           ├── controller/
│           ├── service/
│           ├── repository/
│           ├── entity/
│           ├── dto/
│           ├── client/
│           └── exception/
├── database/
│   ├── schema.sql
│   └── sample-data.sql
├── frontend/
│   ├── package.json
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
└── docs/
```

## 4.2 Module-wise Implementation Details

### 4.2.1 Authentication Module

The auth-service is a Spring Boot application running on port 8083. It contains the Spring Security dependency and shared database configuration. It should be extended with user entities or a user repository, password hashing, signup/login endpoints, JWT generation and validation, a JWT authentication filter, and role-based authorization rules.

### 4.2.2 Course Module

The course service runs on port 8081. `CourseController` implements CRUD and search endpoints. `CourseService` contains business operations and delegates persistence to `CourseRepository`. `CourseRepository` extends `JpaRepository<Course, Long>` and derives query methods for title and category search. `CourseConfig` defines CORS settings for the frontend origin.

### 4.2.3 Enrollment Module

The enrollment service runs on port 8082. It maintains enrollment status and prevents duplicate student-course pairs using both database constraints and service/repository checks. `CourseClient` communicates with the course service through OpenFeign. When a course cannot be found or is unavailable, the service translates the result into an application-specific exception.

### 4.2.4 Frontend Module

The React frontend uses React Router for route management and reusable components for navigation and layout. Pages cover home, course listing, course details, authentication screens, information pages, dashboard, enrollments, profile, and categories.

## 4.3 REST API Endpoint Summary

### 4.3.1 Course Service — Port 8081

| Method | Endpoint | Description | Request | Response | Auth |
|---|---|---|---|---|---|
| GET | `/api/courses` | List all courses | None | `List<Course>` | Not implemented |
| GET | `/api/courses/{id}` | Get one course | Path: `id` | `Course` | Not implemented |
| GET | `/api/courses/search?name=&category=` | Search courses | Query parameters | `List<Course>` | Not implemented |
| POST | `/api/courses` | Create course | Course JSON | Created `Course`, 201 | Not implemented |
| PUT | `/api/courses/{id}` | Update course | Path: `id`, Course JSON | Updated `Course` | Not implemented |
| DELETE | `/api/courses/{id}` | Delete course | Path: `id` | Success message | Not implemented |

### 4.3.2 Enrollment Service — Port 8082

| Method | Endpoint | Description | Request | Response | Auth |
|---|---|---|---|---|---|
| POST | `/api/enrollments` | Create enrollment | `{studentId, courseId}` | `EnrollmentResponse`, 201 | Not implemented |
| GET | `/api/enrollments` | List all enrollments | None | `List<EnrollmentResponse>` | Not implemented |
| GET | `/api/enrollments/{id}` | Get enrollment | Path: `id` | `EnrollmentResponse` | Not implemented |
| GET | `/api/enrollments/student/{studentId}` | List student enrollments | Path: `studentId` | `List<EnrollmentResponse>` | Not implemented |
| GET | `/api/enrollments/course/{courseId}` | List course enrollments | Path: `courseId` | `List<EnrollmentResponse>` | Not implemented |
| GET | `/api/enrollments/check?studentId=&courseId=` | Check duplicate enrollment | Query parameters | `{ "enrolled": true/false }` | Not implemented |
| PATCH | `/api/enrollments/{id}/status?status=` | Update status | Path and status query | `EnrollmentResponse` | Not implemented |
| DELETE | `/api/enrollments/{id}` | Remove enrollment | Path: `id` | Success message | Not implemented |

## 4.4 Security Implementation

The auth-service includes `spring-boot-starter-security`; however, the source snapshot does not yet contain a complete security configuration, JWT library, authentication controller, credentials repository, or authentication filter. The intended implementation should follow this sequence:

1. A registration request creates a user with BCrypt-encoded password.
2. A login request validates credentials using Spring AuthenticationManager.
3. On success, the server creates a signed JWT containing subject and role claims.
4. A JWT filter reads the `Authorization: Bearer <token>` header for each request.
5. The filter validates the token signature and expiry and stores authentication in the SecurityContext.
6. Route rules permit public login/signup and course browsing, while write operations require `ADMIN` or suitable enrollment authority.
7. An invalid or missing token produces HTTP 401; an authenticated request lacking permission produces HTTP 403.

CSRF should remain disabled for a stateless REST API only if the design truly uses bearer tokens and does not rely on cookie authentication. CORS should list trusted frontend origins rather than wildcard origins in production.

## 4.5 Key Code Snippets

### 4.5.1 Entity

```java
@Entity
@Table(name = "courses")
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotNull
    @DecimalMin(value = "0.0", inclusive = true)
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal fee;

    // Remaining fields and lifecycle callbacks are defined in the source project.
}
```

### 4.5.2 Repository

```java
@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByTitleContainingIgnoreCase(String title);

    List<Course> findByCategoryIgnoreCase(String category);

    List<Course> findByTitleContainingIgnoreCaseAndCategoryIgnoreCase(
            String title, String category);
}
```

### 4.5.3 Service Method

```java
@Service
public class CourseService {
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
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

    public Course getCourseById(long id) {
        return courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Course not found with id: " + id));
    }
}
```

### 4.5.4 RestController

```java
@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @PostMapping
    public ResponseEntity<Course> createCourse(
            @Valid @RequestBody Course course) {
        Course created = courseService.createCourse(course);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
```

---

# Chapter 5: Testing & Results

## 5.1 Testing Strategy

### 5.1.1 Unit Testing

JUnit 5 may be used to test service logic, validation behavior, and exception mapping. Mockito may isolate repositories and Feign clients by supplying mock implementations. A service test should verify that duplicate enrollment is rejected, course existence is checked, and the repository receives an enrollment entity.

### 5.1.2 Context and Integration Testing

Spring Boot test annotations may verify application context initialization and test database connectivity. A future `@SpringBootTest` integration test may start one service with a test database or Testcontainers MySQL instance.

### 5.1.3 API Testing

Postman collections should cover successful and failure responses for course CRUD, course search, enrollment creation, duplicate prevention, status updates, and service unavailability. Swagger/OpenAPI dependencies should be added to generate interactive API documentation.

### 5.1.4 Frontend Testing

React components may be tested with Vitest and React Testing Library. Browser testing should verify navigation, course listing, responsive layout, form submission, and API failure display.

## 5.2 Test Case Table

| TC ID | Module | Input | Expected Output | Actual Output | Status |
|---|---|---|---|---|---|
| TC-01 | Course Service | Start service with valid MySQL configuration | Service starts on port 8081 | [Insert observed result] | [Pass/Fail] |
| TC-02 | Course Service | `GET /api/courses` | HTTP 200 with course list | [Insert observed result] | [Pass/Fail] |
| TC-03 | Course Service | `GET /api/courses/1` | HTTP 200 with course 1 | [Insert observed result] | [Pass/Fail] |
| TC-04 | Course Service | `GET /api/courses/99999` | HTTP 404 and not-found message | [Insert observed result] | [Pass/Fail] |
| TC-05 | Course Service | Create course with blank title | HTTP 400 validation error | [Insert observed result] | [Pass/Fail] |
| TC-06 | Course Service | Create course with negative fee | HTTP 400 validation error | [Insert observed result] | [Pass/Fail] |
| TC-07 | Course Service | Search title `Java` | Matching courses returned | [Insert observed result] | [Pass/Fail] |
| TC-08 | Course Service | Search category `Database` | Matching course returned | [Insert observed result] | [Pass/Fail] |
| TC-09 | Enrollment Service | Student 1, course 1, course exists | HTTP 201 with enrollment | [Insert observed result] | [Pass/Fail] |
| TC-10 | Enrollment Service | Duplicate student/course pair | Duplicate exception; HTTP conflict/error | [Insert observed result] | [Pass/Fail] |
| TC-11 | Enrollment Service | Student/course with nonexistent course | HTTP 404 not-found response | [Insert observed result] | [Pass/Fail] |
| TC-12 | Enrollment Service | Course service stopped | HTTP 503 service-unavailable response | [Insert observed result] | [Pass/Fail] |
| TC-13 | Enrollment Service | `PATCH /api/enrollments/{id}/status?status=COMPLETED` | Status changed to COMPLETED | [Insert observed result] | [Pass/Fail] |
| TC-14 | Enrollment Service | Delete valid enrollment | HTTP 200 and success message | [Insert observed result] | [Pass/Fail] |
| TC-15 | Frontend | Open `/courses` | Course catalog is displayed | [Insert observed result] | [Pass/Fail] |
| TC-16 | Frontend | Open `/dashboard` | Dashboard layout and sidebar are displayed | [Insert observed result] | [Pass/Fail] |

## 5.3 Application Screenshots

### Figure 5.1: Home Page

[Insert Screenshot of React Home Page Here]

### Figure 5.2: Course Catalog

[Insert Screenshot of Course Listing Page Here]

### Figure 5.3: Course Details

[Insert Screenshot of Course Details Page Here]

### Figure 5.4: Student Dashboard

[Insert Screenshot of Dashboard/Enrollment Interface Here]

### Figure 5.5: Swagger UI

[Insert Screenshot of Swagger/OpenAPI UI Here]

### Figure 5.6: Postman Course API Request

[Insert Screenshot of Successful Postman Course API Request Here]

### Figure 5.7: Postman Enrollment API Request

[Insert Screenshot of Successful Postman Enrollment API Request Here]

### Figure 5.8: Database Records

[Insert Screenshot of MySQL Courses/Enrollments Tables Here]

---

# Chapter 6: Conclusion & Future Scope

## 6.1 Conclusion

The SkillConnect project demonstrates the design and implementation of a full-stack course and enrollment platform using Spring Boot and React. It separates responsibilities across course, enrollment, and authentication services and uses MySQL as a relational data source. The course service implements validated CRUD operations and title/category search. The enrollment service prevents duplicate registration, maintains enrollment status, and uses OpenFeign to communicate with the course service. The React frontend provides public and student portal routes in a component-oriented structure.

The project applies important software engineering concepts such as layered architecture, REST APIs, ORM mapping, dependency injection, DTO and entity separation, exception handling, CORS configuration, relational constraints, and service-to-service communication. Although authentication and authorization are not fully implemented in the current snapshot, the project provides a suitable foundation for introducing JWT and role-based access control.

## 6.2 Limitations of the Current System

- Authentication and JWT authorization are incomplete.
- Course and enrollment APIs are not currently protected by role checks.
- The frontend authentication service files are placeholders and login state is not fully connected.
- The `users` table exists in SQL, but application-level user authentication classes are not complete.
- Enrollment IDs reference students and courses as numeric values, but database foreign-key relationships are not fully declared in the provided SQL for the enrollment table.
- Course and enrollment services share the same database, which can reduce service independence.
- There is no API gateway or centralized service discovery configuration.
- Swagger/OpenAPI dependencies are not enabled in the current POM files.
- Redis caching and distributed locking are absent.
- No payment, notification, certificate, or instructor schedule module exists.
- Automated test coverage is limited because only context tests are present.
- CORS configuration contains `localHost`, whose case-insensitivity in hostnames is acceptable but should be represented consistently as `localhost`.
- Database credentials and environment configuration require additional production hardening.

## 6.3 Future Enhancements

1. **Complete JWT Security:** Add BCrypt password encoding, JWT issuance, refresh tokens, logout/revocation strategy, JWT filter, and role-based authorization.
2. **API Gateway:** Introduce Spring Cloud Gateway for routing, request throttling, and centralized security.
3. **Service Discovery:** Add Eureka or Consul to replace direct service URLs.
4. **Dockerization:** Create Dockerfiles and Docker Compose for MySQL and all services.
5. **Cloud Deployment:** Deploy frontend and backend to a cloud platform with managed database and HTTPS domains.
6. **Caching:** Use Redis for frequently requested course catalogs and search results.
7. **Message Queue:** Add RabbitMQ or Apache Kafka for asynchronous enrollment notifications.
8. **Notifications:** Send email or SMS confirmation for successful enrollment and status updates.
9. **Payment Processing:** Integrate a secure payment provider and payment/refund records.
10. **Certificates:** Generate downloadable completion certificates.
11. **Instructor Module:** Add instructor profiles, batches, schedules, and attendance.
12. **Administrative Dashboard:** Provide charts for registrations, courses, fees, completion, and cancellation.
13. **Observability:** Add centralized logs, metrics, traces, and health dashboards.
14. **Testing:** Add JUnit, Mockito, Spring Boot integration, React, and end-to-end browser tests.
15. **Documentation:** Enable Swagger/OpenAPI and publish versioned API documentation.
16. **Database Evolution:** Use Flyway or Liquibase instead of Hibernate schema update for controlled migrations.
17. **Data Protection:** Use secure secret management, encrypted credentials, TLS, audit logs, and backup policies.

---

# References

1. P. C. J. Cris, *Spring Boot in Action*. Shelter Island, NY, USA: Manning Publications, 2023.

2. P. Webb, “Spring Boot Reference Documentation,” VMware, Broadcom Inc. [Online]. Available: https://docs.spring.io/spring-boot/reference/. [Accessed: [Insert Access Date]].

3. Spring, “Spring Data JPA – Reference Documentation,” VMware, Broadcom Inc. [Online]. Available: https://docs.spring.io/spring-data/jpa/reference/. [Accessed: [Insert Access Date]].

4. Spring, “Spring Security Reference,” VMware, Broadcom Inc. [Online]. Available: https://docs.spring.io/spring-security/reference/. [Accessed: [Insert Access Date]].

5. Spring Cloud, “OpenFeign Reference Documentation,” VMware, Broadcom Inc. [Online]. Available: https://docs.spring.io/spring-cloud-openfeign/reference/. [Accessed: [Insert Access Date]].

6. Oracle Corporation, “Java SE 25 Documentation,” Oracle. [Online]. Available: https://docs.oracle.com/en/java/javase/25/. [Accessed: [Insert Access Date]].

7. Oracle Corporation, “Java Persistence API Specification,” Jakarta EE. [Online]. Available: https://jakarta.ee/specifications/persistence/. [Accessed: [Insert Access Date]].

8. Oracle Corporation, “MySQL 8.0 Reference Manual,” Oracle. [Online]. Available: https://dev.mysql.com/doc/refman/8.0/en/. [Accessed: [Insert Access Date]].

9. Meta Platforms, “React Documentation,” [Online]. Available: https://react.dev/. [Accessed: [Insert Access Date]].

10. Vite, “Vite Documentation,” [Online]. Available: https://vite.dev/guide/. [Accessed: [Insert Access Date]].

11. Apache Maven Project, “Maven Documentation,” [Online]. Available: https://maven.apache.org/guides/. [Accessed: [Insert Access Date]].

12. JUnit Team, “JUnit 5 User Guide,” [Online]. Available: https://docs.junit.org/current/user-guide/. [Accessed: [Insert Access Date]].

13. PostgreSQL? [Reference intentionally to be replaced if another database is used.]  

> **Reference Correction:** The project uses MySQL, so no PostgreSQL reference is required. Remove placeholder item 13 before submission.

---

# Appendix A: Running the Project

```bash
# Database
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample-data.sql

# Backend course service
cd backend/course-service
./mvnw spring-boot:run

# Backend enrollment service
cd backend/enrollment-service
./mvnw spring-boot:run

# Backend authentication service
cd backend/auth-service
./mvnw spring-boot:run

# Frontend
cd frontend
npm install
npm run dev
```

Set `DB_PASSWORD` to the configured MySQL root password in the environment before starting the backend services.

# Appendix B: Observation and Submission Checklist

- [ ] Replace all bracketed student and institution details.
- [ ] Add signed faculty approval and certificate pages if required.
- [ ] Add table of contents and page numbering.
- [ ] Add a system sequence or deployment diagram.
- [ ] Insert Postman, Swagger, frontend, and database screenshots.
- [ ] Record actual test status and test execution date.
- [ ] Verify endpoint authorization after JWT implementation.
- [ ] Export the report in DOCX or PDF as required by the institution.
