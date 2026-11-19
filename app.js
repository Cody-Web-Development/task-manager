import express from "express";
import cors from "cors";
import taskRoutes from "./routes/tasks.js";

const app = express();

app.use(cors()); // let the React app (another origin) call this API
app.use(express.json()); // parse JSON bodies into req.body

// Log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/tasks", taskRoutes);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler (4 arguments). Express 5 sends errors from async handlers here.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err); // full details for the developer only
  if (err.code === "23505") {
    return res.status(409).json({ error: "Already exists" });
  }
  if (err.code === "23514" || err.code === "22P02") {
    return res.status(400).json({ error: "Invalid data" });
  }
  res.status(500).json({ error: "Something went wrong" });
});

export default app;
