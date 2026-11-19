const API = import.meta.env.VITE_API_URL;

// Sends a request to the API and returns the JSON body.
// Throws an Error with the API's error message when the request fails.
async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

export const getTasks = (query = "") => request(`/api/tasks${query}`);

export const createTask = (title) =>
  request("/api/tasks", {
    method: "POST",
    body: JSON.stringify({ title }),
  });

export const updateTask = (id, changes) =>
  request(`/api/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(changes),
  });

export const deleteTask = (id) =>
  request(`/api/tasks/${id}`, { method: "DELETE" });
