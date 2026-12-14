const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function submitAuth(endpoint, payload) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/auth/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error("Could not reach the backend. Make sure the backend server is running.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Something went wrong. Please try again.");

  localStorage.setItem("prepaiToken", result.token);
  localStorage.setItem("prepaiUser", JSON.stringify(result.user));
  return result;
}
