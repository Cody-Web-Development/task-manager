# Day 3 — Activity 3: Task Manager frontend

Build a React UI for your API: list, add, complete, delete and filter tasks.
The React app lives in `client/`; the API stays in the project root.

```bash
# Terminal 1 — the API (project root)
npm install
npm run dev              # http://localhost:3000

# Terminal 2 — the React app
cd client
cp .env.example .env
npm install
npm run dev              # http://localhost:5173
```

## Steps

1. **Setup:** run both servers as above.
2. **API helper:** in `client/src/api.js`, `getTasks` and `createTask` are done.
   Write `updateTask(id, changes)` and `deleteTask(id)`.
3. **Load tasks:** `App.jsx` already loads tasks. Write `TaskList` (render a `TaskItem` per task,
   and "No tasks yet." for an empty list).
4. **Add tasks:** write `TaskForm` (controlled input) and `handleAdd` in `App`.
5. **Toggle and delete:** `TaskItem` is done. Write `handleToggle` and `handleDelete` in `App`
   and pass them down through `TaskList`.
6. **Filter and count:** `FilterBar` is done. Add a `filter` state in `App`, load with
   `api.getTasks(FILTERS[filter])`, add `filter` to the effect's dependency array,
   and show how many tasks in the list are not completed.
7. **Polish and demo:** loading, empty and error states; no console warnings.

## Done when

- [ ] At least 4 components that pass data with props
- [ ] All CRUD actions work end to end and persist in PostgreSQL after a refresh
- [ ] Loading, empty and error states are handled
- [ ] Lists use the database `id` as `key`; no console errors

## Stretch goals

- Edit a task's title inline
- Move the API calls into a `useTasks` custom hook
- Style it with Tailwind CSS
