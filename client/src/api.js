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

// TODO: PUT /api/tasks/:id with a JSON body of changes, e.g. { completed: true }
export const updateTask = (id, changes) => {
  throw new Error("updateTask is not implemented yet");
};

// TODO: DELETE /api/tasks/:id (returns null)
export const deleteTask = (id) => {
  throw new Error("deleteTask is not implemented yet");
};
