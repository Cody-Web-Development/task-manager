-- Task Manager database schema (Day 1, Activity 1, Step 1)
-- Run in the task_manager database:
--   psql -U postgres -d task_manager -f schema.sql

CREATE TABLE IF NOT EXISTS tasks (
  id         SERIAL PRIMARY KEY,
  title      VARCHAR(200) NOT NULL CHECK (title <> ''),
  completed  BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
