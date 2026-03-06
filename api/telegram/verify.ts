import crypto from "node:crypto";

interface VerifyBody {
  initData?: unknown;
}

interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

const DEFAULT_EXPIRES_IN_SECONDS = 3600;

function parseBody(rawBody: unknown): VerifyBody {
  if (typeof rawBody === "string") {
    try {
      return JSON.parse(rawBody) as VerifyBody;
    } catch {
      return {};
    }
  }

  if (rawBody && typeof rawBody === "object") {
    return rawBody as VerifyBody;
  }

  return {};
}

function resolveExpiresInSeconds(): number {
  const parsed = Number(process.env.TELEGRAM_INIT_DATA_EXPIRES_IN);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return DEFAULT_EXPIRES_IN_SECONDS;
  }
  return parsed;
}

function timingSafeHexEqual(left: string, right: string): boolean {
  try {
    const leftBuffer = Buffer.from(left, "hex");
    const rightBuffer = Buffer.from(right, "hex");
    if (leftBuffer.length !== rightBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(leftBuffer, rightBuffer);
  } catch {
    return false;
  }
}

function verifyInitData(initData: string, botToken: string): {
  authDate: string;
  queryId?: string;
  startParam?: string;
  user?: TelegramUser;
} {
  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash") || "";
  if (!receivedHash) {
    throw new Error("Missing hash");
  }

  const entries: Array<[string, string]> = [];
  for (const [key, value] of params.entries()) {
    if (key !== "hash") {
      entries.push([key, value]);
    }
  }
  entries.sort((a, b) => a[0].localeCompare(b[0]));

  const dataCheckString = entries.map(([key, value]) => `${key}=${value}`).join("\n");
  const secretKey = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
  const computedHash = crypto.createHmac("sha256", secretKey).update(dataCheckString).digest("hex");

  if (!timingSafeHexEqual(receivedHash, computedHash)) {
    throw new Error("Invalid hash");
  }

  const authDateRaw = params.get("auth_date");
  const authDateUnix = Number(authDateRaw);
  if (!Number.isFinite(authDateUnix) || authDateUnix <= 0) {
    throw new Error("Invalid auth_date");
  }

  const expiresIn = resolveExpiresInSeconds();
  if (expiresIn > 0) {
    const nowUnix = Math.floor(Date.now() / 1000);
    if (authDateUnix + expiresIn < nowUnix) {
      throw new Error("initData expired");
    }
  }

  let parsedUser: TelegramUser | undefined;
  const rawUser = params.get("user");
  if (rawUser) {
    try {
      parsedUser = JSON.parse(rawUser) as TelegramUser;
    } catch {
      parsedUser = undefined;
    }
  }

  return {
    authDate: new Date(authDateUnix * 1000).toISOString(),
    queryId: params.get("query_id") || undefined,
    startParam: params.get("start_param") || undefined,
    user: parsedUser,
  };
}

export default function handler(req: any, res: any): void {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({
      valid: false,
      message: "Method not allowed",
    });
    return;
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  if (!botToken) {
    res.status(503).json({
      valid: false,
      message: "TELEGRAM_BOT_TOKEN is not configured",
    });
    return;
  }

  const body = parseBody(req.body);
  const initData = typeof body.initData === "string" ? body.initData : "";
  if (!initData) {
    res.status(400).json({
      valid: false,
      message: "Invalid request body",
    });
    return;
  }

  try {
    const verified = verifyInitData(initData, botToken);
    res.status(200).json({
      valid: true,
      ...verified,
    });
  } catch (error) {
    console.error("Telegram init data verification failed:", error);
    res.status(401).json({
      valid: false,
      message: "Telegram init data is invalid or expired",
    });
  }
}
