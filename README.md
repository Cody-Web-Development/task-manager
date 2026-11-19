# Task Manager — Node.js, React.js & PostgreSQL Training

The code for the 3-day training. Students build one app over three days:

| Day | Layer | What gets built |
| --- | --- | --- |
| 1 | Database + data layer | PostgreSQL `tasks` table, `db.js`, `taskService.js`, a CLI |
| 2 | REST API | Express API on `/api/tasks` (routes → controllers → services → db) |
| 3 | Frontend | React app in `client/` that calls the API |

## Branches

Each day has a **start** branch (where students begin) and a **solution** branch (the finished code).
Each start branch is built on the previous day's solution, so anyone who falls behind can catch up.

| Branch | Contents |
| --- | --- |
| `main` | This README, `docker-compose.yml`, `schema.sql`, `seed.sql` |
| `day1-start` | Project setup, `db.js`, and `taskService.js` / `cli.js` with TODOs |
| `day1-solution` | Finished Day 1: all data functions and CLI commands |
| `day2-start` | Day 1 solution + Day 2 instructions |
| `day2-solution` | Finished Express API + an API test collection in `api/` |
| `day3-start` | Day 2 solution + a React app in `client/` with TODOs |
| `day3-solution` | Finished full-stack app |

```bash
git checkout day1-start      # start Day 1
git checkout day1-solution   # see the answer
```

Each branch has an `ACTIVITY.md` with that day's instructions.

## Requirements

- Node.js LTS (20.19 or newer; Day 3 uses Vite, which needs it)
- PostgreSQL 16 or newer, **or** Docker Desktop
- Git, VS Code, and Postman / Insomnia / Thunder Client

## Database setup

**Option A — Docker (simplest):**

```bash
docker compose up -d
```

This starts PostgreSQL on port 5432 (user `postgres`, password `postgres`), creates the
`task_manager` database and runs `schema.sql` and `seed.sql` the first time.

**Option B — local PostgreSQL:**

```bash
createdb -U postgres task_manager
psql -U postgres -d task_manager -f schema.sql
psql -U postgres -d task_manager -f seed.sql
```

## Project setup

```bash
cp .env.example .env     # then set DB_PASSWORD to your postgres password
npm install
```

Never commit `.env`: it is listed in `.gitignore`.
