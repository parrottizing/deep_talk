# Contributor Guide

## Project Structure
- `client/`: Vite + React frontend (entry: `client/src/main.tsx`, route page in `client/src/pages/Main.tsx`, active designs in `client/src/components/designs`).
- `server/`: Express runtime and API mounting (`server/index.ts`, `server/routes.ts`, Telegram init-data verification in `server/telegramAuth.ts`).
- `api/telegram/verify.ts`: Vercel serverless Telegram init-data verification endpoint.
- `output/playwright/`: Visual screenshot artifacts for design checks.
- Root config: `vite.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `vercel.json`.

## Build, Run, and Type Check
- Install deps: `npm install`
- Dev server: `npm run dev` (runs `server/index.ts`; serves API + frontend on port `5000`)
- Production build: `npm run build` (builds frontend and bundles server to `dist/`)
- Start production build: `npm run start`
- Type check: `npm run check`

## Mini App Deployment Target
- Telegram Mini App production URL: `https://deeptalkdeck.vercel.app/`.
- For production updates, deploy to the linked Vercel project (not claimable preview deploys).
- Preferred deploy flow:
  - `bash scripts/deploy.sh` (handles project link + production deploy + alias to mini-app domain)
  - If the machine is not authenticated yet, run `npx vercel login` once first.
- After deploy, verify the live URL shows the change before handing off.

## Style and Conventions
- Language: TypeScript (strict mode enabled). Keep new code fully typed; avoid `any` unless unavoidable.
- Modules: ESM imports/exports with path alias `@/*`.
- Follow existing file style: double quotes, semicolons, concise functions, and clear variable names.
- Keep API handlers small and defensive: validate inputs, return explicit status codes, and log actionable errors.
- Keep Telegram verification behavior aligned across both implementations:
  - `server/telegramAuth.ts` + `server/routes.ts` (Express runtime)
  - `api/telegram/verify.ts` (Vercel serverless runtime)
- Keep multilingual question banks index-aligned with English (`client/src/lib/questions/*.ts`) so each question ID maps across all locales.

## Testing Expectations
- No dedicated unit test runner is configured yet. At minimum, contributors should:
  - Run `npm run check` before opening a PR.
  - Run `npm run dev` and manually verify affected UI flows and API endpoints.
  - For UI changes, verify both `Design4` and `Design5`, language switching, and question navigation (buttons + swipe).
  - For Telegram auth changes, verify `/api/telegram/verify` returns expected `200/400/401/503` responses.
  - If you introduce test infrastructure, keep it lightweight and colocate tests near changed code.

## Commit and PR Guidelines
- Use focused commits with imperative messages (example: `Add language fallback for question API`).
- Keep PR scope small; avoid bundling refactors with feature work.
- PRs should include:
  - What changed and why.
  - How to verify (commands + manual checks).
  - Any config/env updates (for example `TELEGRAM_BOT_TOKEN`, `TELEGRAM_INIT_DATA_EXPIRES_IN`, `VITE_POSTHOG_KEY`).
  - Link related issues/tasks when applicable.
