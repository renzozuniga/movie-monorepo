# Movie Monorepo — Quick Setup & Next Steps

This README contains **minimal setup instructions** to get the monorepo running locally and a short, prioritized list of next steps (CI, testing beyond unit, containerization, lint/format/hooks, CD, contract/types, error taxonomy, monitoring).

--- 

## Prerequisites
- Node 18+ installed (use nvm if needed)
- pnpm (preferred) or npm/yarn
  ```bash
  # install pnpm (if not installed)
  npm install -g pnpm
  ```
- Git and a GitHub account (SSH or PAT configured)
- Docker (optional, required for some integration/e2e workflows)

---

## Quick local setup (copy/paste)

1. **Clone the monorepo**
```bash
# using SSH
git clone git@github.com:renzozuniga/movie-monorepo.git
cd movie-monorepo

# or using HTTPS
# git clone https://github.com/renzozuniga/movie-monorepo.git
```

2. **Install dependencies (from repo root)**
```bash
pnpm install
```

3. **Environment variables**
- Create `.env` files in each app as needed:
  - `apps/backend/.env` — OMDb API key and any backend envs:
    ```
    OMDB_API_KEY=your_key_here
    PORT=3000
    ```
  - `apps/frontend/.env` — frontend envs:
    ```
    NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
    ```
- **Do not commit `.env` files**. Add secrets to GitHub Actions / secret manager for CI/CD.

4. **Run development servers**
```bash
# From repo root (recommended, runs both if scripts present)
pnpm dev

# Or run individually:
pnpm --filter frontend dev
pnpm --filter backend start:dev
```

5. **Build**
```bash
pnpm -r build
```

6. **Tests**
```bash
# run unit tests across workspaces
pnpm -r test
```

---

## Useful developer commands
```bash
# run frontend only
pnpm --filter frontend dev

# run backend only
pnpm --filter backend start:dev

# run lint across workspaces
pnpm -r lint

# run e2e (example placeholder)
pnpm --filter e2e test
```

---

## Minimal repository layout
```
movie-monorepo/
├─ apps/
│  ├─ frontend/
│  └─ backend/
├─ packages/           # optional (shared types, ui)
├─ pnpm-workspace.yaml
├─ package.json        # root scripts
└─ README.md
```

---

## Next steps (high-priority checklist)

### 1) Continuous Integration (CI)
- Create GitHub Actions workflows:
  - `ci.yml` on pull_request: install, lint, unit tests, build
  - `integration.yml`: run integration tests using Testcontainers or docker-compose
  - `e2e.yml`: run Playwright/Cypress against deployed preview or a test environment
- Cache pnpm store and node modules to speed runs.

### 2) Testing beyond unit tests
- **Integration tests**: use supertest or Testcontainers to run DB-backed tests.
- **E2E tests**: Playwright (recommended) for cross-browser flows (search, favorites).
- **Regression / API contract tests**: Pact or OpenAPI-driven checks; nightly runs.

### 3) Containerization & local integration
- Add `Dockerfile` for each app and `docker-compose.yml` for local integration/E2E.
- Use multi-stage builds for frontend to keep images small.

### 4) Lint / Format / Commit hooks
- Root-level ESLint + Prettier configuration for TS/React/Nest.
- Use Husky + lint-staged:
  - Pre-commit: run `eslint --fix` and `prettier --write` on staged files.
  - Pre-push: run tests or a quick smoke test.

### 5) Continuous Deployment (CD)
- Frontend: Vercel (Next.js) or container + CDN. Configure preview deployments per PR.
- Backend: Build Docker image, push to registry (GHCR/ECR), deploy to Cloud Run / ECS / Kubernetes.
- Add smoke tests after deploy; consider blue/green or canary releases.

### 6) Contracts & Types (single source of truth)
- Introduce a `packages/shared-types` workspace with Zod schemas and TS types:
  - Use Zod for runtime validation and type inference.
  - Backend validates inputs with Zod; frontend imports types for safety.
- Optionally expose OpenAPI/Swagger from the backend and generate clients for the frontend.

### 7) Error taxonomy & standardized API responses
- Define a canonical API error format:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [{ "path": "query", "message": "must not be empty" }],
    "traceId": "..."
  }
}
```
- Standard error codes: `VALIDATION_ERROR`, `AUTH_ERROR`, `NOT_FOUND`, `RATE_LIMIT`, `UPSTREAM_ERROR`, `INTERNAL_ERROR`.
- Include `traceId` for observability.

### 8) Monitoring & Observability
- Structured JSON logs (Pino/Winston) with `traceId`.
- Error reporting: Sentry for exceptions and performance traces.
- Metrics: Prometheus + Grafana for request rate, latency, error rates.
- Tracing: OpenTelemetry to correlate frontend→backend→3rd-party calls.
- Alerts: configure SLO-based alerts (PagerDuty/Slack).

---

## Security & secrets
- Do not commit `.env`. Use GitHub Secrets for CI and a secrets manager in production.
- Run dependency scanning (Dependabot/Snyk).
- Rotate API keys when necessary.

---

## Notes & decisions
- **pnpm workspaces**: fast installs and deterministic installs across workspaces.
- **Zod**: keeps runtime validation close to TypeScript types (single source of truth).
- **Playwright**: modern, reliable E2E that supports cross-browser testing.
- **Docker + docker-compose**: reproduceable local/integration environments and CI consistency.
- **Husky + lint-staged**: keep code style consistent and reduce CI churn.

---

## Where to put things in this repo
- `apps/frontend` — Next.js app (App Router). CSR by default (or use SSR per page).
- `apps/backend` — NestJS REST API.
- `packages/shared-types` — shared Zod schemas and TS types.
- `.github/workflows` — CI/CD workflows.
- `docker/` or root `docker-compose.yml` — local integration for E2E.



