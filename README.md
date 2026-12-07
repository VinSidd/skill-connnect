# SkillConnect – Course Enrollment Platform

## Academic Project Report

**Project Title:** SkillConnect – Course and Enrollment Management Platform

**Backend:** Java 25, Spring Boot 4.2.0, Spring Data JPA, Spring Validation

**Database:** MySQL 8.0

**Frontend:** React 19.3.1, React Router DOM 7.18.7, Vite 8.4.0

**Tools:** Maven, Spring Cloud OpenFeign 2026.0.0, Lombok

---

# Front Matter

## Abstract

SkillConnect is a full-stack course catalog and enrollment prototype developed using React and Spring Boot. The backend contains three independently executable Maven applications: a course service, an enrollment service, and an authentication service entry point. The course service provides REST APIs for course CRUD and title/category search. The enrollment service provides enrollment creation, retrieval, status update, duplicate prevention, and deletion. It uses Spring Cloud OpenFeign to retrieve course information from the course service. Both operational services use Spring Data JPA and a shared MySQL database named `skill_connect_db`. Jakarta Bean Validation validates API requests, and service-specific global exception handlers translate application errors into HTTP responses. The React frontend provides public route components and a temporary student-area layout.

## List of Abbreviations

| Abbreviation | Expansion |
|---|---|
| API | Application Programming Interface |
| CRUD | Create, Read, Update and Delete |
| CORS | Cross-Origin Resource Sharing |
| DTO | Data Transfer Object |
| ER | Entity-Relationship |
| HTTP | Hypertext Transfer Protocol |
| JPA | Java Persistence API |
| JSON | JavaScript Object Notation |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| SPA | Single-Page Application |
| SQL | Structured Query Language |
| UI | User Interface |

---

# Chapter 1: Introduction

## 1.1 Project Overview

SkillConnect is a course catalog and enrollment prototype organized as a React frontend and three Spring Boot backend services:

1. **Course Service — port 8081:** exposes course CRUD and search APIs.
2. **Enrollment Service — port 8082:** manages enrollment records and validates courses through OpenFeign.
3. **Authentication Service — port 8083:** is currently a Spring Boot application entry point with no authentication endpoints implemented.

The React application contains routes for home, courses, course details, about, contact, login, signup, dashboard, enrollments, profile, and categories. The frontend course listing and course detail pages currently use local hardcoded arrays rather than API calls.

## 1.2 Problem Statement

Course and enrollment information can be difficult to manage without centralized structured records. Manual and disconnected methods may permit duplicate records, inconsistent course information, and inefficient retrieval. SkillConnect addresses this problem by separating course and enrollment operations into REST-based Spring Boot services that use MySQL and JPA.

## 1.3 Objectives of the Project

- Provide course creation, retrieval, update, deletion, and search operations.
- Support course title and category filtering.
- Prevent duplicate student-course enrollments.
- Store enrollment date and status.
- Retrieve enrollments by identifier, student, or course.
- Update enrollment status and delete enrollments.
- Communicate from the enrollment service to the course service using OpenFeign.
- Apply Jakarta validation and centralized exception handling.
- Demonstrate layered Spring Boot and React application structure.

## 1.4 Scope of the System

### 1.4.1 Implemented Features

- Course CRUD operations.
- Case-insensitive title and category search through derived JPA queries.
- Enrollment creation, retrieval, status update, duplicate prevention, and deletion.
- Student and course enrollment queries.
- Course existence validation by the enrollment service.
- MySQL schema and sample course data.
- Jakarta validation and centralized exception handlers.
- React route-based public and student-area pages.

### 1.4.2 Current Implementation Status

The login and signup pages are frontend demonstrations. Login stores temporary values in `localStorage`; signup does not submit to the backend. The enrollment and profile dashboard pages are placeholder components. The frontend does not call the course or enrollment service APIs.

The authentication service contains Spring Security and shared database configuration dependencies, but it has no user entity, repository, login/signup controller, security configuration, or JWT implementation.

### 1.4.3 System Boundary

The current project does not implement payments, certificates, live classes, email notifications, instructor management, API gateway functionality, service discovery, Swagger/OpenAPI, or role-based authorization.

---

# Chapter 2: Literature Survey & Feasibility Study

## 2.1 Proposed System Approach

SkillConnect separates course administration from enrollment processing. The course service owns course records. The enrollment service stores enrollment pairs and requests course details from the course service through OpenFeign instead of duplicating course records in its service.

## 2.2 Advantages of the Implemented Spring Boot Architecture

- Controllers expose REST endpoints and bind HTTP requests.
- Services implement course and enrollment operations.
- Repositories provide JPA persistence.
- Entities map application objects to MySQL tables.
- Constructor injection supplies repository and client dependencies.
- Jakarta validation rejects invalid course and enrollment request values.
- Global exception handlers return structured HTTP error responses.
- OpenFeign provides declarative HTTP communication to the course service.
- The course service configures CORS for the Vite development origin.

## 2.3 Feasibility Study

### 2.3.1 Technical Feasibility

The project uses Java 25, Spring Boot 4.2.0, Spring Data JPA, Spring Validation, Spring Cloud OpenFeign, MySQL 8.0, React 19.3.1, React Router DOM 7.18.7, Vite 8.4.0, Maven, and Lombok. Maven Wrappers are included for the three backend applications.

### 2.3.2 Operational Feasibility

The course and enrollment services run on ports 8081 and 8082. The course service can be queried directly through REST endpoints. The enrollment service requires the course service URL configured in `application.properties` for enrollment validation.

### 2.3.3 Economic Feasibility

The implemented frameworks and database tools can be used with open-source or community editions for local development. No proprietary runtime is required for the local prototype.

---

# Chapter 3: System Analysis & Design

## 3.1 Functional and Non-Functional Requirements

### 3.1.1 Implemented Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | List all courses. |
| FR-02 | Retrieve a course by identifier. |
| FR-03 | Create a valid course record. |
| FR-04 | Update an existing course. |
| FR-05 | Delete a course record. |
| FR-06 | Search courses by name and/or category. |
| FR-07 | Create an enrollment using student and course identifiers. |
| FR-08 | Reject duplicate student-course enrollments. |
| FR-09 | Validate that the requested course exists. |
| FR-10 | List enrollments for a student. |
| FR-11 | List enrollments for a course. |
| FR-12 | Update enrollment status. |
| FR-13 | Remove an enrollment. |
| FR-14 | Provide public React routes. |

### 3.1.2 Verified Non-Functional Characteristics

| Category | Implementation |
|---|---|
| Validation | Jakarta Bean Validation is used for course and enrollment requests. |
| Reliability | Database constraints and service checks prevent duplicate and invalid course fee/status values. |
| Persistence | Spring Data JPA and MySQL store course and enrollment records. |
| Maintainability | Code is organized into controllers, services, repositories, entities, DTOs, clients, and exceptions. |
| Interoperability | Services exchange JSON over HTTP. |
| Error handling | Global exception handlers provide structured HTTP error responses. |
| Portability | Database credentials and the course service URL are configured in properties. |

## 3.2 Development Environment

| Component | Verified Technology |
|---|---|
| Java | JDK 25 |
| Backend framework | Spring Boot 4.2.0 |
| Database | MySQL 8.0 |
| Build tool | Maven and Maven Wrapper |
| Frontend runtime | Node.js with npm and Vite 8.4.0 |
| Frontend framework | React 19.3.1 |
| Routing | React Router DOM 7.18.7 |

## 3.3 System Architecture

```mermaid
flowchart LR
    Client[Browser or API Client] --> CourseController
    Client --> EnrollmentController

    subgraph CourseService[Course Service :8081]
        CourseController --> CourseServiceLayer[CourseService]
        CourseServiceLayer --> CourseRepository
    end

    subgraph EnrollmentService[Enrollment Service :8082]
        EnrollmentController --> EnrollmentServiceLayer[EnrollmentService]
        EnrollmentServiceLayer --> EnrollmentRepository
        EnrollmentServiceLayer --> CourseClient[CourseClient / OpenFeign]
    end

    CourseRepository --> Database[(MySQL skill_connect_db)]
    EnrollmentRepository --> Database
    CourseClient --> CourseController
```

The browser or API client sends requests to REST controllers. Controllers invoke services, and services use JPA repositories for persistence. The enrollment service invokes a Feign course client for course retrieval and validation.

## 3.4 Database Design

### 3.4.1 `users`

| Column | SQL Constraint |
|---|---|
| id | BIGINT, PRIMARY KEY, AUTO_INCREMENT |
| full_name | VARCHAR(100), NOT NULL |
| email | VARCHAR(150), NOT NULL, UNIQUE |
| password | VARCHAR(255), NOT NULL |
| role | VARCHAR(20), NOT NULL, CHECK for `STUDENT` or `ADMIN` |
| created_at | TIMESTAMP, NOT NULL, DEFAULT CURRENT_TIMESTAMP |

No JPA user entity or authentication repository is implemented for this table.

### 3.4.2 `courses`

| Column | SQL Constraint |
|---|---|
| id | BIGINT, PRIMARY KEY, AUTO_INCREMENT |
| title | VARCHAR(150), NOT NULL |
| category | VARCHAR(100), NOT NULL |
| description | TEXT |
| duration | VARCHAR(50), NOT NULL |
| trainer | VARCHAR(100), NOT NULL |
| fee | DECIMAL(10,2), NOT NULL, CHECK `fee >= 0` |
| created_at | TIMESTAMP, NOT NULL |
| updated_at | TIMESTAMP, NOT NULL |

The schema defines `idx_courses_title` and `idx_course_category` indexes.

### 3.4.3 `enrollments`

| Column | SQL Constraint |
|---|---|
| id | BIGINT, PRIMARY KEY, AUTO_INCREMENT |
| student_id | BIGINT, NOT NULL |
| course_id | BIGINT, NOT NULL |
| enrollment_date | DATETIME, NOT NULL |
| status | VARCHAR(20), NOT NULL, CHECK for `ENROLLED`, `COMPLETED`, or `CANCELLED` |

The unique constraint (`student_id`, `course_id`) prevents duplicate pairs. The enrollment Java entity stores scalar identifiers and does not define JPA relationships. The SQL schema does not declare foreign-key constraints for these identifiers.

## 3.5 Entity Relationship Model

```mermaid
erDiagram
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
        bigint student_id
        bigint course_id
        datetime enrollment_date
        varchar status
    }
```

## 3.6 Data Flow

```mermaid
flowchart LR
    Student[Student or API Client] -->|Course request| CourseProcess[Course REST Process]
    CourseProcess -->|Course records| Database[(MySQL)]

    Student -->|Student and course IDs| EnrollmentProcess[Enrollment REST Process]
    EnrollmentProcess -->|Course validation| CourseProcess
    EnrollmentProcess -->|Enrollment record| Database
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

The authentication service is a Spring Boot application running on port 8083. It currently contains a basic application entry point and includes Spring Security and database dependencies. It does not implement authentication endpoints, users, password handling, JWT, or role authorization.

### 4.2.2 Course Module

The course service runs on port 8081. `CourseController` exposes CRUD and search endpoints. `CourseService` implements course operations, `CourseRepository` provides JPA persistence, and `CourseConfig` defines CORS access for `http://localHost:5173`.

### 4.2.3 Enrollment Module

The enrollment service runs on port 8082. `EnrollmentController` exposes enrollment endpoints. `EnrollmentService` implements duplicate checks and enrollment operations. `EnrollmentRepository` provides JPA persistence. `CourseClient` uses OpenFeign to call the course service configured at `http://localhost:8081`.

### 4.2.4 Frontend Module

The frontend uses React, React Router DOM, and Vite. It contains public routes and temporary student-area routes. The course listing and details pages use hardcoded course arrays. The three frontend service files are empty, and the login/signup/enrollment/profile workflows are not connected to backend APIs.

## 4.3 REST API Endpoint Summary

### 4.3.1 Course Service — Port 8081

| Method | Endpoint | Description | Response |
|---|---|---|---|
| GET | `/api/courses` | List courses | `200`, `List<Course>` |
| GET | `/api/courses/{id}` | Retrieve a course | `200` or `404` |
| GET | `/api/courses/search?name=&category=` | Search by title and category | `200`, `List<Course>` |
| POST | `/api/courses` | Create a course | `201`, `Course` |
| PUT | `/api/courses/{id}` | Update a course | `200` or `404` |
| DELETE | `/api/courses/{id}` | Delete a course | `200` or `404` |

All course endpoints currently have no implemented authorization.

### 4.3.2 Enrollment Service — Port 8082

| Method | Endpoint | Description | Response |
|---|---|---|---|
| POST | `/api/enrollments` | Create an enrollment | `201` or an error response |
| GET | `/api/enrollments` | List enrollments | `200`, `List<EnrollmentResponse>` |
| GET | `/api/enrollments/{id}` | Retrieve an enrollment | `200` or `404` |
| GET | `/api/enrollments/student/{studentId}` | List student enrollments | `200`, `List<EnrollmentResponse>` |
| GET | `/api/enrollments/course/{courseId}` | List course enrollments | `200`, `List<EnrollmentResponse>` |
| GET | `/api/enrollments/check?studentId=&courseId=` | Check duplicate enrollment | `200`, `{ "enrolled": true/false }` |
| PATCH | `/api/enrollments/{id}/status?status=` | Update status | `200` or `404` |
| DELETE | `/api/enrollments/{id}` | Remove an enrollment | `200` or `404` |

Enrollment creation returns `409` for duplicate enrollment, `404` for a missing course, and `503` when the course service cannot be reached.

## 4.4 Key Implementation Details

The `Course` entity applies `@NotBlank`, `@Size`, `@NotNull`, `@DecimalMin`, and JPA column constraints. Its lifecycle callbacks set `createdAt` and `updatedAt` values.

The course repository defines `findByTitleContainingIgnoreCase`, `findByCategoryIgnoreCase`, and combined title/category search methods.

The `Enrollment` entity stores `studentId`, `courseId`, `enrollmentDate`, and an `EnrollmentStatus` enum. It also defines a unique database constraint for student-course pairs.

Course and enrollment global exception handlers provide `400`, `404`, `409`, and `503` responses where applicable.

---

# Chapter 5: Testing & Results

## 5.1 Implemented Test Coverage

Each backend service contains a generated `@SpringBootTest` context test that loads the application context. There are no Mockito service tests, API integration tests, database Testcontainers tests, or React component tests in the project snapshot.

The test structure is limited to:

- Authentication service: `AuthServiceApplicationTests`
- Course service: `CourseServiceApplicationTests`
- Enrollment service: `EnrollmentServiceApplicationTests`

Each test contains a basic `contextLoads()` method.

## 5.2 API Test Scenarios for Execution

The following scenarios can be used for manual verification after starting MySQL and the backend services:

| TC ID | Module | Input | Expected Result |
|---|---|---|---|
| TC-01 | Course | `GET /api/courses` | HTTP 200 and course list |
| TC-02 | Course | `GET /api/courses/{valid-id}` | HTTP 200 and course details |
| TC-03 | Course | `GET /api/courses/99999` | HTTP 404 |
| TC-04 | Course | Create with blank title | HTTP 400 |
| TC-05 | Course | Create with negative fee | HTTP 400 |
| TC-06 | Course | Search name or category | Matching courses |
| TC-07 | Enrollment | Create valid enrollment | HTTP 201 |
| TC-08 | Enrollment | Repeat same student-course pair | HTTP 409 |
| TC-09 | Enrollment | Use nonexistent course ID | HTTP 404 |
| TC-10 | Enrollment | Stop course service before enrollment | HTTP 503 |
| TC-11 | Enrollment | Update status to `COMPLETED` | HTTP 200 |
| TC-12 | Enrollment | Delete valid enrollment | HTTP 200 |
| TC-13 | Frontend | Open `/courses` | Static course catalog renders |
| TC-14 | Frontend | Open `/dashboard` | Dashboard layout renders |

Observed execution results should be recorded only after running each scenario.

## 5.3 Database Verification

The database scripts create `skill_connect_db` and define `users`, `courses`, and `enrollments` tables. The sample-data script inserts five course records and no enrollment or user records.

---

# Chapter 6: Conclusion & Limitations

## 6.1 Conclusion

The SkillConnect prototype demonstrates Spring Boot course and enrollment REST services, MySQL persistence, JPA repositories, Jakarta validation, centralized exception handling, and OpenFeign inter-service communication. The React frontend demonstrates routing and reusable page/layout components. It provides a verified foundation for a course management and enrollment prototype.

## 6.2 Current Limitations

- Authentication endpoints and JWT authorization are not implemented.
- Course and enrollment APIs are not protected by role checks.
- Login and signup pages are not connected to the authentication service.
- Enrollment and profile dashboard pages are placeholders.
- Frontend course pages use hardcoded arrays instead of API responses.
- Frontend API service modules are empty.
- The SQL users table has no corresponding JPA authentication implementation.
- Enrollment student and course identifiers do not have SQL foreign-key constraints.
- Course and enrollment services share the same database.
- Swagger/OpenAPI is not included.
- Automated service, API, and frontend tests are not implemented.
- No deployment, gateway, service-discovery, caching, or container configuration is present.

## 6.3 Verified Future Work Areas

Possible improvements include implementing JWT authentication, role authorization, frontend API integration, user and enrollment foreign keys, Swagger/OpenAPI documentation, JUnit and Mockito tests, React tests, API gateway support, service discovery, Docker deployment, caching, and production configuration hardening.

---

# References

1. Spring Boot Reference Documentation: https://docs.spring.io/spring-boot/reference/
2. Spring Data JPA Reference: https://docs.spring.io/spring-data/jpa/reference/
3. Spring Security Reference: https://docs.spring.io/spring-security/reference/
4. Spring Cloud OpenFeign Reference: https://docs.spring.io/spring-cloud-openfeign/reference/
5. Java 25 Documentation: https://docs.oracle.com/en/java/javase/25/
6. Jakarta Persistence Specification: https://jakarta.ee/specifications/persistence/
7. MySQL 8.0 Reference Manual: https://dev.mysql.com/doc/refman/8.0/en/
8. React Documentation: https://react.dev/
9. React Router Documentation: https://reactrouter.com/
10. Vite Documentation: https://vite.dev/guide/
11. Maven Documentation: https://maven.apache.org/guides/

---

# Appendix A: Running the Project

```bash

# Database
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample-data.sql

# Course service
cd backend/course-service
./mvnw spring-boot:run

# Enrollment service
cd backend/enrollment-service
./mvnw spring-boot:run

# Authentication service
cd backend/auth-service
./mvnw spring-boot:run

# Frontend
cd frontend
npm install
npm run dev
```

The backend database configuration and enrollment course-service URL are read from `application.properties`. The frontend development server uses Vite on port 5173 by default.
