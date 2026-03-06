import { parse, validate } from "@tma.js/init-data-node";

const DEFAULT_EXPIRES_IN_SECONDS = 3600;

export interface VerifiedTelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface VerifiedTelegramInitData {
  authDate: string;
  queryId?: string;
  startParam?: string;
  user?: VerifiedTelegramUser;
}

function resolveExpiresInSeconds(): number {
  const parsedValue = Number(process.env.TELEGRAM_INIT_DATA_EXPIRES_IN);
  if (!Number.isFinite(parsedValue) || parsedValue < 0) {
    return DEFAULT_EXPIRES_IN_SECONDS;
  }

  return parsedValue;
}

export function verifyTelegramInitData(initData: string, botToken: string): VerifiedTelegramInitData {
  validate(initData, botToken, {
    expiresIn: resolveExpiresInSeconds(),
  });

  const parsed = parse(initData);

  return {
    authDate: parsed.auth_date.toISOString(),
    queryId: parsed.query_id,
    startParam: parsed.start_param,
    user: parsed.user
      ? {
          id: parsed.user.id,
          first_name: parsed.user.first_name,
          last_name: parsed.user.last_name,
          username: parsed.user.username,
          language_code: parsed.user.language_code,
        }
      : undefined,
  };
}
