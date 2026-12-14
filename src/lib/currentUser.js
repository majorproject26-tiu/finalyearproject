export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("prepaiUser") || "null");
  } catch {
    return null;
  }
}
