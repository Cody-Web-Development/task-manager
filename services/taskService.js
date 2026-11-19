import { pool } from "../db.js";

// Every query uses $1-style parameters. Never build SQL with strings.

// completed: undefined = all tasks, true / false = filter
export async function getTasks(completed) {
  if (completed === undefined) {
    const { rows } = await pool.query(
      "SELECT * FROM tasks ORDER BY created_at DESC"
    );
    return rows;
  }
  const { rows } = await pool.query(
    "SELECT * FROM tasks WHERE completed = $1 ORDER BY created_at DESC",
    [completed]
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

// Updates only the fields that are passed; COALESCE keeps the old value for null.
export async function updateTask(id, { title, completed }) {
  const { rows } = await pool.query(
    `UPDATE tasks
     SET title = COALESCE($1, title),
         completed = COALESCE($2, completed)
     WHERE id = $3
     RETURNING *`,
    [title ?? null, completed ?? null, id]
  );
  return rows[0] ?? null;
}

export async function completeTask(id) {
  return updateTask(id, { completed: true });
}

export async function deleteTask(id) {
  const { rowCount } = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
  return rowCount > 0;
}
