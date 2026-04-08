const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const { method = "GET", body, token } = options;

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error(
      `Cannot reach backend API at ${API_BASE_URL}. Start backend service and try again.`
    );
  }

  const raw = await response.text();
  let data = null;
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = { message: raw };
    }
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }

  return data;
}

export const api = {
  health: () => request("/health"),
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  logout: (token) => request("/auth/logout", { method: "POST", token }),
  getOverview: (token) => request("/analytics/overview", { token }),
  getGrowth: (token, range) => request(`/analytics/growth?range=${range}`, { token }),
  getPosts: (token, limit = 5) => request(`/analytics/posts?limit=${limit}`, { token }),
  getProfile: (token) => request("/user/profile", { token }),
  updateProfile: (token, payload) =>
    request("/user/update", { method: "PUT", token, body: payload }),
  getNotifications: (token) => request("/notifications", { token }),
};
