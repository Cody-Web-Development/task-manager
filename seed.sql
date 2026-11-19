-- Sample tasks. Run after schema.sql:
--   psql -U postgres -d task_manager -f seed.sql

INSERT INTO tasks (title, completed) VALUES
  ('Buy milk', true),
  ('Study SQL', false),
  ('Call mom', false),
  ('Prepare the Day 2 demo', false);
