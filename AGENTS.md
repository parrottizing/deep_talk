# Contributor Guide

## Project Structure
- `client/`: Vite + React frontend (entry: `client/src/main.tsx`, pages in `client/src/pages`, reusable UI in `client/src/components`).
- `server/`: Express API and runtime wiring (`server/index.ts`, route registration in `server/routes.ts`, LLM integration in `server/groq.ts`).
- `shared/`: Shared TypeScript/Drizzle schema and types used by both client and server (`shared/schema.ts`).
- Root config: build/tooling files (`vite.config.ts`, `tailwind.config.ts`, `drizzle.config.ts`, `tsconfig.json`).

## Build, Run, and Type Check
- Install deps: `npm install`
- Dev server: `npm run dev` (runs `server/index.ts`; serves API + frontend on port `5000`)
- Production build: `npm run build` (builds frontend and bundles server to `dist/`)
- Start production build: `npm run start`
- Type check: `npm run check`
- Database schema push (requires `DATABASE_URL`): `npm run db:push`

## Style and Conventions
- Language: TypeScript (strict mode enabled). Keep new code fully typed; avoid `any` unless unavoidable.
- Modules: ESM imports/exports with path aliases `@/*` and `@shared/*`.
- Follow existing file style: double quotes, semicolons, concise functions, and clear variable names.
- Keep API handlers small and defensive: validate inputs, return explicit status codes, and log actionable errors.
- Reuse existing UI and utility layers before adding new patterns.

## Testing Expectations
- No dedicated unit test runner is configured yet. At minimum, contributors should:
- Run `npm run check` before opening a PR.
- Run `npm run dev` and manually verify affected UI flows and API endpoints.
- For DB-affecting changes, verify `npm run db:push` succeeds against a valid `DATABASE_URL`.
- If you introduce test infrastructure, keep it lightweight and colocate tests near changed code.

## Commit and PR Guidelines
- Use focused commits with imperative messages (example: `Add language fallback for question API`).
- Keep PR scope small; avoid bundling refactors with feature work.
- PRs should include:
- What changed and why.
- How to verify (commands + manual checks).
- Any config/env updates (for example `GROQ_API_KEY`, `DATABASE_URL`).
- Link related issues/tasks when applicable.
