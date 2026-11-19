import * as service from "../services/taskService.js";

// Returns a valid id, or sends 400 and returns null.
function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: "Invalid id" });
    return null;
  }
  return id;
}

// GET /api/tasks?completed=true|false
export async function getAll(req, res) {
  const { completed } = req.query;
  if (completed !== undefined && completed !== "true" && completed !== "false") {
    return res.status(400).json({ error: "completed must be true or false" });
  }
  const filter = completed === undefined ? undefined : completed === "true";
  res.json(await service.getTasks(filter));
}

// GET /api/tasks/:id
export async function getOne(req, res) {
  const id = parseId(req, res);
  if (id === null) return;
  const task = await service.getTaskById(id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
}

// POST /api/tasks  { "title": "Buy milk" }
export async function create(req, res) {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  if (title.trim().length > 200) {
    return res.status(400).json({ error: "title must be 200 characters or fewer" });
  }
  const task = await service.addTask(title.trim());
  res.status(201).json(task);
}

// PUT /api/tasks/:id  { "title"?: string, "completed"?: boolean }
export async function update(req, res) {
  const id = parseId(req, res);
  if (id === null) return;

  const { title, completed } = req.body ?? {};
  if (title === undefined && completed === undefined) {
    return res.status(400).json({ error: "Send title and/or completed" });
  }
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }
  if (title !== undefined && title.trim().length > 200) {
    return res.status(400).json({ error: "title must be 200 characters or fewer" });
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be true or false" });
  }

  const task = await service.updateTask(id, { title: title?.trim(), completed });
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
}

// DELETE /api/tasks/:id
export async function remove(req, res) {
  const id = parseId(req, res);
  if (id === null) return;
  const deleted = await service.deleteTask(id);
  if (!deleted) return res.status(404).json({ error: "Task not found" });
  res.sendStatus(204);
}
