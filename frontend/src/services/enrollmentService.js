const ENROLLMENT_BASE_URL =
  import.meta.env.VITE_ENROLLMENT_API_URL || "http://localhost:8082";

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const firstFieldError = data.errors
      ? Object.values(data.errors)[0]
      : null;
    throw new Error(
      data.message || firstFieldError || `Request failed (${response.status})`
    );
  }
  return data;
}

export async function enrollInCourse(studentId, courseId) {
  const response = await fetch(`${ENROLLMENT_BASE_URL}/api/enrollments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, courseId }),
  });
  return parseResponse(response);
}

export async function getEnrollmentsByStudent(studentId) {
  const response = await fetch(
    `${ENROLLMENT_BASE_URL}/api/enrollments/student/${studentId}`
  );
  return parseResponse(response);
}

export async function checkEnrollment(studentId, courseId) {
  const params = new URLSearchParams({
    studentId: String(studentId),
    courseId: String(courseId),
  });
  const response = await fetch(
    `${ENROLLMENT_BASE_URL}/api/enrollments/check?${params.toString()}`
  );
  return parseResponse(response);
}

export async function updateEnrollmentStatus(id, status) {
  const params = new URLSearchParams({ status });
  const response = await fetch(
    `${ENROLLMENT_BASE_URL}/api/enrollments/${id}/status?${params.toString()}`,
    { method: "PATCH" }
  );
  return parseResponse(response);
}

export async function deleteEnrollment(id) {
  const response = await fetch(
    `${ENROLLMENT_BASE_URL}/api/enrollments/${id}`,
    { method: "DELETE" }
  );
  return parseResponse(response);
}