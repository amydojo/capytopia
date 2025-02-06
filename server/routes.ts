import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCapybaraSchema, insertQuestSchema, insertCustomizationItemSchema } from "@shared/schema";

async function initializeGameState() {
  try {
    const state = await storage.getGameState(1);
    if (!state) {
      await storage.createGameState({
        coins: 100,
        level: 1,
        cafeLayout: {},
        lastBreakReminder: new Date()
      });
    }
  } catch (error) {
    console.error("Failed to initialize game state:", error);
  }
}

export function registerRoutes(app: Express): Server {
  // Initialize game state when server starts
  initializeGameState();

  // Game state endpoints
  app.get("/api/game-state/:id", async (req, res) => {
    const state = await storage.getGameState(parseInt(req.params.id));
    if (!state) return res.status(404).json({ message: "Game state not found" });
    res.json(state);
  });

  app.patch("/api/game-state/:id", async (req, res) => {
    const updated = await storage.updateGameState(parseInt(req.params.id), req.body);
    res.json(updated);
  });

  // Capybara endpoints
  app.get("/api/capybaras", async (_req, res) => {
    const capybaras = await storage.listCapybaras();
    res.json(capybaras);
  });

  app.post("/api/capybaras", async (req, res) => {
    const parsed = insertCapybaraSchema.parse(req.body);
    const capybara = await storage.createCapybara(parsed);
    res.status(201).json(capybara);
  });

  app.patch("/api/capybaras/:id", async (req, res) => {
    const updated = await storage.updateCapybara(parseInt(req.params.id), req.body);
    res.json(updated);
  });

  // Customization items endpoints
  app.get("/api/customization-items", async (_req, res) => {
    const items = await storage.listCustomizationItems();
    res.json(items);
  });

  app.post("/api/customization-items", async (req, res) => {
    const parsed = insertCustomizationItemSchema.parse(req.body);
    const item = await storage.createCustomizationItem(parsed);
    res.status(201).json(item);
  });

  // Quest endpoints
  app.get("/api/quests", async (_req, res) => {
    const quests = await storage.listQuests();
    res.json(quests);
  });

  app.post("/api/quests", async (req, res) => {
    const parsed = insertQuestSchema.parse(req.body);
    const quest = await storage.createQuest(parsed);
    res.status(201).json(quest);
  });

  app.post("/api/quests/:id/complete", async (req, res) => {
    const completed = await storage.completeQuest(parseInt(req.params.id));
    res.json(completed);
  });

  const httpServer = createServer(app);
  return httpServer;
}