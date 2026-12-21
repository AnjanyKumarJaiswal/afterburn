# Afterburn

Afterburn connects AI usage to verified work so people can decide whether another
request is worth their tokens.

This repository is a scaffold. The web page, extension and CLI are placeholders.
Both HTTP services expose a liveness check. Nothing collects activity, calls a
provider, dispatches jobs or persists task data yet.

## Repository layout

- `apps/web` — Next.js project dashboard.
- `apps/extension` — WXT and React Chrome side panel, with no page access.
- `apps/cli` — Go command-line client for Windows and macOS.
- `apps/api` — TypeScript HTTP API. Owns access checks, task history and durable writes.
- `services/main.py` — entry point for the private FastAPI service.
- `services/evals` — evaluation routes, worker, scoring and planning modules.
- `packages/database` — PostgreSQL schema and Prisma configuration. No models or migrations yet.
- `packages/contracts` — versioned JSON Schemas, examples and tests. The first job format carries only a run ID.
- `research` — offline evaluation materials, including the [simulated T42 benchmark](research/benchmarks/t42.json).
- `infra` — local PostgreSQL and Redis configuration.

## JavaScript and TypeScript

Use Node.js 24.11+ and pnpm 12.6.0. Run these commands at the repository root:

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm dev
```

`pnpm dev` starts the [dashboard](http://localhost:3000) and the
[API](http://127.0.0.1:3001/health). To work on the extension separately, run
`pnpm --filter @afterburn/extension dev`. The Chrome build goes to
`apps/extension/.output/chrome-mv3`.

## Native tools

Go and Python run independently of Turborepo. From `apps/cli`, use Go 1.23+
to run `go test ./...` or `go run ./cmd/afterburn -h`.

From `services/`, use Python 3.12+ to start the private evaluator:

```powershell
python -m venv evals/.venv
.\evals\.venv\Scripts\python.exe -m pip install -e ./evals
.\evals\.venv\Scripts\python.exe main.py
```

For automatic reloads, replace `main.py` with `-m uvicorn main:app --reload`.
On macOS or Linux, use `evals/.venv/bin/python` in place of `.\evals\.venv\Scripts\python.exe`.
The evaluator's health endpoint is `http://127.0.0.1:8000/health`.

## Optional local infrastructure

The starter apps don't require a database or queue. From the repository root,
run `docker compose -f infra/compose.yaml up -d --wait` to start both on loopback.
Copy `packages/database/.env.example` to `packages/database/.env` for local
Prisma commands. Keep this configuration server-side and use it only for development.
Stop the services with `docker compose -f infra/compose.yaml down`.
