import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

// One shared pool for the whole app. Never create a pool per query.
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Without this, a dropped database connection (for example, PostgreSQL
// restarting) crashes the whole Node.js process.
pool.on("error", (err) => {
  console.error("Database connection error:", err.message);
});
