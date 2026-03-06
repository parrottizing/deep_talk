import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateQuestion } from "./groq";
import { insertFavoriteSchema, insertQuestionSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { z } from "zod";
import { verifyTelegramInitData } from "./telegramAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create API routes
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
  
  // Get a new question (either from Groq or fallback)
  api.get("/question", async (req, res) => {
    try {
      // Get language code from query parameter, default to English
      const languageCode = (req.query.lang as string) || 'en';
      let questionText;
      
      try {
        // Try to get a question from Groq with the specified language
        questionText = await generateQuestion(languageCode);
        
        // Save the question to storage
        await storage.saveQuestion({
          text: questionText,
          isFromGroq: true,
          languageCode
        });
      } catch (error) {
        console.error("Failed to generate question from Groq, using fallback:", error);
        
        // Get a random fallback question from storage
        const fallbackQuestion = await storage.getRandomQuestion(languageCode);
        
        if (!fallbackQuestion) {
          return res.status(500).json({ message: "Failed to generate a question and no fallbacks available" });
        }
        
        questionText = fallbackQuestion.text;
      }
      
      res.json({ question: questionText, languageCode });
    } catch (error) {
      console.error("Error in /api/question:", error);
      res.status(500).json({ message: "Failed to generate question" });
    }
  });
  
  // Get fallback question
  api.get("/fallback-question", async (req, res) => {
    try {
      // Get language code from query parameter, default to English
      const languageCode = (req.query.lang as string) || 'en';
      
      const question = await storage.getRandomQuestion(languageCode);
      
      if (!question) {
        return res.status(404).json({ message: "No fallback questions available" });
      }
      
      res.json({ question: question.text, languageCode: question.languageCode });
    } catch (error) {
      console.error("Error in /api/fallback-question:", error);
      res.status(500).json({ message: "Failed to get fallback question" });
    }
  });
  
  // Get favorites for a user
  api.get("/favorites/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }
      
      const favorites = await storage.getFavoritesByUserId(userId);
      res.json({ favorites: favorites.map(f => ({ id: f.id, text: f.questionText })) });
    } catch (error) {
      console.error("Error in /api/favorites/:userId:", error);
      res.status(500).json({ message: "Failed to get favorites" });
    }
  });
  
  // Add a favorite
  api.post("/favorites", async (req, res) => {
    try {
      console.log("POST /api/favorites body:", req.body);
      
      // Manual extraction of parameters since schema validation might be an issue
      const { userId, questionText } = req.body;
      
      if (!userId || !questionText) {
        return res.status(400).json({ message: "User ID and question text are required" });
      }
      
      // Check if this question is already a favorite for this user
      const existingFavorites = await storage.getFavoritesByUserId(userId);
      console.log(`Found ${existingFavorites.length} favorites for user ${userId}`);
      
      const alreadyExists = existingFavorites.some(f => f.questionText === questionText);
      
      if (alreadyExists) {
        console.log("Question already exists as favorite, will remove instead");
        // If it exists, remove it (toggle behavior)
        await storage.removeFavoriteByUserIdAndText(userId, questionText);
        return res.status(200).json({ success: true, removed: true });
      }
      
      // Add new favorite
      const favorite = await storage.addFavorite({ userId, questionText });
      console.log("Added new favorite:", favorite);
      res.status(201).json({ id: favorite.id, text: favorite.questionText });
    } catch (error) {
      console.error("Error in POST /api/favorites:", error);
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });
  
  // Remove a favorite
  api.delete("/favorites", async (req, res) => {
    try {
      const { userId, questionText } = req.body;
      
      if (!userId || !questionText) {
        return res.status(400).json({ message: "User ID and question text are required" });
      }
      
      const success = await storage.removeFavoriteByUserIdAndText(userId, questionText);
      
      if (!success) {
        return res.status(404).json({ message: "Favorite not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error in DELETE /api/favorites:", error);
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  // Mount the API router
  app.use("/api", api);

  const httpServer = createServer(app);
  return httpServer;
}
