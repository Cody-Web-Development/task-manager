import { pool } from "./db.js";

// Every query uses $1-style parameters. Never build SQL with strings.

export async function getTasks() {
  const { rows } = await pool.query(
    "SELECT * FROM tasks ORDER BY created_at DESC"
  );
  return rows;
}

export async function addTask(title) {
  const { rows } = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
    [title]
  );
  return rows[0];
}

// TODO: return the task with this id, or null if there is none.
export async function getTaskById(id) {
  throw new Error("getTaskById is not implemented yet");
}

// TODO: set completed = true and return the updated task, or null.
// Hint: UPDATE ... RETURNING *
export async function completeTask(id) {
  throw new Error("completeTask is not implemented yet");
}

// TODO: delete the task and return true if a row was deleted.
// Hint: rowCount
export async function deleteTask(id) {
  throw new Error("deleteTask is not implemented yet");
}
