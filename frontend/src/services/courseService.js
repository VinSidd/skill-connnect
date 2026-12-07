const COURSE_BASE_URL =
  import.meta.env.VITE_COURSE_API_URL || "http://localhost:8081";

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

export async function getAllCourses() {
  const response = await fetch(`${COURSE_BASE_URL}/api/courses`);
  return parseResponse(response);
}

export async function getCourseById(id) {
  const response = await fetch(`${COURSE_BASE_URL}/api/courses/${id}`);
  return parseResponse(response);
}

export async function searchCourses({ name = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (name.trim()) params.append("name", name.trim());
  if (category.trim()) params.append("category", category.trim());

  const query = params.toString();
  const url = query
    ? `${COURSE_BASE_URL}/api/courses/search?${query}`
    : `${COURSE_BASE_URL}/api/courses`;

  const response = await fetch(url);
  return parseResponse(response);
}

export async function createCourse(course) {
  const response = await fetch(`${COURSE_BASE_URL}/api/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(course),
  });
  return parseResponse(response);
}

export async function updateCourse(id, course) {
  const response = await fetch(`${COURSE_BASE_URL}/api/courses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(course),
  });
  return parseResponse(response);
}

export async function deleteCourse(id) {
  const response = await fetch(`${COURSE_BASE_URL}/api/courses/${id}`, {
    method: "DELETE",
  });
  return parseResponse(response);
}