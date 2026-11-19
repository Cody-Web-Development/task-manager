import { useEffect, useState } from "react";
import * as api from "./api.js";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // TODO (Step 4): handleAdd + <TaskForm onAdd={handleAdd} />
  // TODO (Step 5): handleToggle, handleDelete, passed down through TaskList
  // TODO (Step 6): filter state + <FilterBar />, and the remaining count

  return (
    <main>
      <h1>Task Manager</h1>
      {error && <p className="error">{error}</p>}
      {loading ? <p>Loading…</p> : <TaskList tasks={tasks} />}
    </main>
  );
}
