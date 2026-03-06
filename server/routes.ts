import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { verifyTelegramInitData } from "./telegramAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  const api = express.Router();

  const verifyTelegramBodySchema = z.object({
    initData: z.string().min(1, "initData is required"),
  });

  api.post("/telegram/verify", (req, res) => {
    const parseResult = verifyTelegramBodySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        valid: false,
        message: "Invalid request body",
      });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return res.status(503).json({
        valid: false,
        message: "TELEGRAM_BOT_TOKEN is not configured",
      });
    }

    try {
      const verified = verifyTelegramInitData(parseResult.data.initData, botToken);
      return res.json({
        valid: true,
        ...verified,
      });
    } catch (error) {
      console.error("Telegram init data verification failed:", error);
      return res.status(401).json({
        valid: false,
        message: "Telegram init data is invalid or expired",
      });
    }
  });

  app.use("/api", api);

  const httpServer = createServer(app);
  return httpServer;
}
