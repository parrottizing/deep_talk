#!/usr/bin/env bash

set -euo pipefail

PROJECT_PATH="${1:-.}"
PROJECT_NAME="${VERCEL_PROJECT_NAME:-deeptalkdeck}"
TARGET_DOMAIN_RAW="${VERCEL_MINIAPP_DOMAIN:-deeptalkdeck.vercel.app}"
TARGET_DOMAIN="${TARGET_DOMAIN_RAW#https://}"
TARGET_DOMAIN="${TARGET_DOMAIN#http://}"
TARGET_DOMAIN="${TARGET_DOMAIN%/}"

if ! command -v npx >/dev/null 2>&1; then
  echo "Error: npx is required but was not found." >&2
  exit 1
fi

if ! npx vercel whoami >/dev/null 2>&1; then
  echo "Error: No Vercel credentials found. Run 'npx vercel login' first." >&2
  exit 1
fi

if [ ! -d "$PROJECT_PATH" ]; then
  echo "Error: project path must be a directory: $PROJECT_PATH" >&2
  exit 1
fi

PROJECT_PATH_ABS=$(cd "$PROJECT_PATH" && pwd)

if [ ! -f "$PROJECT_PATH_ABS/.vercel/project.json" ]; then
  echo "Linking local repo to Vercel project '$PROJECT_NAME'..." >&2
  npx vercel link --yes --project "$PROJECT_NAME" --cwd "$PROJECT_PATH_ABS" >/dev/null
fi

echo "Deploying production build..." >&2
DEPLOY_RAW_OUTPUT=$(npx vercel deploy "$PROJECT_PATH_ABS" --prod --yes --no-color)
DEPLOYMENT_URL=$(printf '%s\n' "$DEPLOY_RAW_OUTPUT" | grep -Eo 'https://[A-Za-z0-9.-]+\.vercel\.app' | tail -n 1 || true)

if [ -z "$DEPLOYMENT_URL" ]; then
  echo "Error: failed to extract deployment URL from Vercel output." >&2
  printf '%s\n' "$DEPLOY_RAW_OUTPUT" >&2
  exit 1
fi

echo "Updating alias $TARGET_DOMAIN -> $DEPLOYMENT_URL ..." >&2
npx vercel alias set "$DEPLOYMENT_URL" "$TARGET_DOMAIN" >/dev/null

echo "" >&2
echo "Deployment successful!" >&2
echo "Production URL: $DEPLOYMENT_URL" >&2
echo "Mini App URL:   https://$TARGET_DOMAIN" >&2

echo "{\"productionUrl\":\"$DEPLOYMENT_URL\",\"miniAppUrl\":\"https://$TARGET_DOMAIN\",\"domain\":\"$TARGET_DOMAIN\"}"
