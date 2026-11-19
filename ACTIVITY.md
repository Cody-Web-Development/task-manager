# Day 2 — Activity 2: Task Manager REST API on PostgreSQL

Turn your Day 1 data layer into a full CRUD API. Tomorrow's React app will call it.

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | `/api/tasks` | List tasks; supports `?completed=true/false` | 200 |
| GET | `/api/tasks/:id` | Get one task | 200 |
| POST | `/api/tasks` | Create a task (`title` required) | 201 |
| PUT | `/api/tasks/:id` | Update `title` and/or `completed` | 200 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 |

Every endpoint returns `400` for invalid input and `404` when the task doesn't exist (except the list).

## Steps

1. **Set up Express:** `npm install express cors` and `npm install -D nodemon`.
   Move `taskService.js` into `services/` and fix its import (`../db.js`) and the one in `cli.js`.
   Add scripts: `"dev": "nodemon server.js"`, `"start": "node server.js"`.
2. **Extend taskService:** add an optional `completed` filter to `getTasks`, and a new
   `updateTask(id, { title, completed })` using `COALESCE`.
3. **Router and app.js:** create `routes/tasks.js`, `app.js` and `server.js`.
4. **Controllers:** write `getAll`, `getOne`, `create`, `update` and `remove` in
   `controllers/taskController.js`.
5. **Validation and errors:** reject invalid ids with 400; add a 404 handler and an error handler in `app.js`.
6. **Test:** save one request per case in Postman or Thunder Client and export the collection.

## Done when

- [ ] All 5 endpoints work, return the right status codes, and change data in PostgreSQL
- [ ] Every query is parameterized
- [ ] Errors return JSON, such as `{ "error": "Task not found" }`
- [ ] Code is split into routes, controllers, services and `db.js`
- [ ] CORS is enabled for tomorrow's React app

## Stretch goals

- Pagination with `?page=1&limit=10` using `LIMIT` / `OFFSET`
- A `priority` column with a `CHECK` constraint
- A `categories` table with a foreign key, returned with a `JOIN`
- One test with `supertest` that imports `app.js`
