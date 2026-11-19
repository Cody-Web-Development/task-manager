import { pool } from "./db.js";
import { getTasks, addTask } from "./taskService.js";

// Usage:
//   node cli.js add Buy milk
//   node cli.js list
//   node cli.js done 1      (TODO)
//   node cli.js delete 1    (TODO)

const [command, ...args] = process.argv.slice(2);

try {
  if (command === "add") {
    const task = await addTask(args.join(" "));
    console.log("Added:", task);
  } else if (command === "list") {
    console.table(await getTasks());
  } else {
    // TODO: add the "done" and "delete" commands.
    // Print "Task not found" when the id doesn't exist.
    console.log("Commands: add, list, done, delete");
  }
} catch (err) {
  console.error("Error:", err.message);
} finally {
  await pool.end(); // close connections so the script exits
}
