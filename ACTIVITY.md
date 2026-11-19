# Day 1 — Activity 1: Task database + Node.js data layer

Build the database and the functions that read and write tasks. You will reuse them on Day 2.

## Steps

1. **Database:** create the `task_manager` database and run `schema.sql`
   (or use `docker compose up -d`, which does it for you). Insert one task by hand and `SELECT` it.
2. **Project:** `cp .env.example .env`, set your password, then `npm install`.
3. **Connection pool:** `db.js` is done for you — read it.
4. **Data functions:** in `taskService.js`, `getTasks` and `addTask` are done.
   Write `getTaskById`, `completeTask` and `deleteTask`.
5. **CLI:** in `cli.js`, `add` and `list` work. Add the `done <id>` and `delete <id>` commands.

```bash
node cli.js add Buy milk
node cli.js list
node cli.js done 1
node cli.js delete 1
```

## Done when

- [ ] Tasks persist in PostgreSQL and show up in your database GUI
- [ ] Every query uses `$1`-style parameters, with no string building
- [ ] Credentials come from `.env`, and `.env` is not committed
- [ ] Missing IDs or database errors show a helpful message, not a crash

## Stretch goals

- A `--filter=done` option for `list` using `WHERE completed = true`
- An `undo <id>` command that sets `completed` back to `false`
