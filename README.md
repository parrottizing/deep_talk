# DeepTalkDeck

DeepTalkDeck is a Telegram Mini App conversation deck built with Vite + React and served by an Express backend.

## Current Product Scope

- Two active deck experiences: `Design4` and `Design5`.
- 50 curated deep-talk prompts.
- 15 supported languages: `en`, `ru`, `zh`, `yue`, `ja`, `es`, `hi`, `ar`, `it`, `ko`, `fr`, `de`, `vi`, `tl`, `th`.
- Randomized question order per session.
- Telegram WebApp init data verification endpoint at `POST /api/telegram/verify`.
- Optional product analytics via PostHog.

## Repository Layout

- `client/`: Vite + React app UI.
- `server/`: Express app, API route mounting, local production serving logic.
- `api/telegram/verify.ts`: Vercel serverless version of Telegram init-data verification.
- `output/playwright/`: Screenshot artifacts used for design checks.
- Root tooling: `vite.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `vercel.json`.

## API

### `POST /api/telegram/verify`

Verifies Telegram WebApp `initData`.

Request body:

```json
{
  "initData": "<telegram_init_data_string>"
}
```

Success (`200`):

```json
{
  "valid": true,
  "authDate": "2026-03-06T10:00:00.000Z",
  "queryId": "AAHdF6IQAAAAAN0XohDhrOrc",
  "startParam": "campaign_abc",
  "user": {
    "id": 123456789,
    "first_name": "Jane",
    "last_name": "Doe",
    "username": "janedoe",
    "language_code": "en"
  }
}
```

Error responses:

- `400`: Invalid request body.
- `401`: Invalid or expired init data.
- `503`: `TELEGRAM_BOT_TOKEN` is not configured.

## Environment Variables

Server:

- `TELEGRAM_BOT_TOKEN` (required for `/api/telegram/verify`).
- `TELEGRAM_INIT_DATA_EXPIRES_IN` (optional, seconds, default `3600`; set to `0` to skip expiration checks).
- `PORT` (optional; local server defaults to `5000` and auto-increments if occupied).

Client:

- `VITE_POSTHOG_KEY` (optional; if omitted, analytics is disabled).
- `VITE_POSTHOG_HOST` (optional; defaults to `https://us.i.posthog.com`).

## Development

Install dependencies:

```bash
npm install
```

Run local development server:

```bash
npm run dev
```

Type-check:

```bash
npm run check
```

Build and run production bundle:

```bash
npm run build
npm run start
```

## Deployment Notes

- `npm run build` outputs the frontend to `dist/public` and bundles Express server entry to `dist/index.js`.
- `vercel.json` is configured for Vite output (`dist/public`).
- On Vercel, Telegram verification logic also exists as `api/telegram/verify.ts` for serverless API routing.
- Telegram Mini App production domain is `https://deeptalkdeck.vercel.app/`.
- Use `bash scripts/deploy.sh` for production releases so deployments always re-alias to the mini app domain.

## Changes Since `dba81f36edb5461b53ea459fdd813c02c2f72174`

- Replaced the old dynamic question/favorites flow with a static, multilingual question-bank architecture.
- Added dedicated language files for all supported locales and localized UI helper text.
- Introduced `Design4` and `Design5` deck UIs and removed the old design/component stack.
- Added randomized prompt order and design-switch controls in the main screen.
- Added PostHog analytics instrumentation for open/auth/navigation/language/design events.
- Added Telegram init-data verification flow in Express (`server/telegramAuth.ts`, `server/routes.ts`) and Vercel serverless (`api/telegram/verify.ts`).
- Removed Drizzle/shared schema/storage/Groq dependencies and related commands.
