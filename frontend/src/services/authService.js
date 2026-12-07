const AUTH_BASE_URL =
  import.meta.env.VITE_AUTH_API_URL || "http://localhost:8083";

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

function saveSession(authData) {
  const normalizedUser = {
    ...authData.user,
    name: authData.user.fullName,
  };
  localStorage.setItem("token", authData.token);
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("user", JSON.stringify(normalizedUser));
}

export async function register({ fullName, email, password, role }) {
  const payload = role
    ? { fullName, email, password, role }
    : { fullName, email, password };

  const response = await fetch(`${AUTH_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await parseResponse(response);
  saveSession(data);
  return data;
}

export async function login({ email, password }) {
  const response = await fetch(`${AUTH_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await parseResponse(response);
  saveSession(data);
  return data;
}

export async function getCurrentUser() {
  const token = getToken();
  if (!token) {
    throw new Error("No auth token found");
  }

  const response = await fetch(`${AUTH_BASE_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const user = await parseResponse(response);
  localStorage.setItem("user", JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return localStorage.getItem("isLoggedIn") === "true" && Boolean(getToken());
}