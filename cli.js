import { pool } from "./db.js";
import { getTasks, addTask, completeTask, deleteTask } from "./services/taskService.js";

// Usage:
//   node cli.js add Buy milk
//   node cli.js list
//   node cli.js done 1
//   node cli.js delete 1

const [command, ...args] = process.argv.slice(2);

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new Error(`"${value ?? ""}" is not a valid task id`);
  }
  return id;
}

try {
  if (command === "add") {
    const title = args.join(" ").trim();
    if (!title) throw new Error("Usage: node cli.js add <title>");
    console.log("Added:", await addTask(title));
  } else if (command === "list") {
    console.table(await getTasks());
  } else if (command === "done") {
    const task = await completeTask(parseId(args[0]));
    console.log(task ? `Completed: ${task.title}` : "Task not found");
  } else if (command === "delete") {
    const deleted = await deleteTask(parseId(args[0]));
    console.log(deleted ? "Deleted" : "Task not found");
  } else {
    console.log("Commands: add <title>, list, done <id>, delete <id>");
  }
} catch (err) {
  console.error("Error:", err.message);
  process.exitCode = 1;
} finally {
  await pool.end(); // close connections so the script exits
}
