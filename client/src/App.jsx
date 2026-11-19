import { useEffect, useState } from "react";
import * as api from "./api.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar, { FILTERS } from "./components/FilterBar.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Reload whenever the filter changes. The database does the filtering.
  useEffect(() => {
    let ignore = false; // skip results from an outdated request
    setLoading(true);
    api
      .getTasks(FILTERS[filter])
      .then((data) => {
        if (!ignore) {
          setTasks(data);
          setError("");
        }
      })
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [filter]);

  async function handleAdd(title) {
    try {
      const created = await api.createTask(title);
      setTasks((prev) => [created, ...prev]);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    try {
      const updated = await api.updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <main>
      <h1>Task Manager</h1>
      <TaskForm onAdd={handleAdd} />
      <FilterBar value={filter} onChange={setFilter} />
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : (
        <>
          <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
          <p>{remaining} not completed</p>
        </>
      )}
    </main>
  );
}
