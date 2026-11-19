import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page reload
    const value = title.trim();
    if (!value) return;
    await onAdd(value);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
        maxLength={200}
      />
      <button disabled={!title.trim()}>Add</button>
    </form>
  );
}
