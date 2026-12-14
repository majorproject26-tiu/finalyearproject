const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const token = localStorage.getItem("prepaiToken");
  if (!token) throw new Error("Please sign in again to use AI features.");
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/ai/${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error("Could not reach the backend. Make sure it is running.");
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "AI request failed. Please try again.");
  return result;
}

export function callAI(path, payload) {
  return request(path, { method: "POST", body: JSON.stringify(payload) });
}

export function getAI(path) {
  return request(path);
}
