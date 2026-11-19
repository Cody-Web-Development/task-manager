import { pool } from "./db.js";

// Every query uses $1-style parameters. Never build SQL with strings.

export async function getTasks() {
  const { rows } = await pool.query(
    "SELECT * FROM tasks ORDER BY created_at DESC"
  );
  return rows;
}

export async function getTaskById(id) {
  const { rows } = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);
  return rows[0] ?? null;
}

export async function addTask(title) {
  const { rows } = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
    [title]
  );
  return rows[0];
}

export async function completeTask(id) {
  const { rows } = await pool.query(
    "UPDATE tasks SET completed = true WHERE id = $1 RETURNING *",
    [id]
  );
  return rows[0] ?? null;
}

export async function deleteTask(id) {
  const { rowCount } = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
  return rowCount > 0;
}
