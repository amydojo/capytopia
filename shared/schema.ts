import { pgTable, text, serial, integer, jsonb, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Game state and progress
export const gameStates = pgTable("game_states", {
  id: serial("id").primaryKey(),
  coins: integer("coins").notNull().default(100),
  level: integer("level").notNull().default(1),
  lastBreakReminder: timestamp("last_break_reminder"),
  cafeLayout: jsonb("cafe_layout").notNull().default({})
});

// Capybara entities with enhanced outfit customization
export const capybaras = pgTable("capybaras", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  happiness: integer("happiness").notNull().default(100),
  outfit: jsonb("outfit").notNull().default({
    color: "#e6c0a0",
    hat: null,
    shirt: null,
    glasses: null,
    expression: "happy",
    blush: false,
    heldItem: null,
    accessories: []
  }),
  currentTask: text("current_task"),
  lastFed: timestamp("last_fed")
});

// Available customization items
export const customizationItems = pgTable("customization_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // hat, shirt, glasses, accessory, food
  price: integer("price").notNull(),
  description: text("description").notNull(),
  preview: text("preview").notNull() // SVG or image URL
});

// Quests/Tasks
export const quests = pgTable("quests", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  reward: integer("reward").notNull(),
  completed: boolean("completed").notNull().default(false),
  type: text("type").notNull() // "latte_art", "lost_item", "plant_care"
});

// Insert schemas
export const insertGameStateSchema = createInsertSchema(gameStates);
export const insertCapybaraSchema = createInsertSchema(capybaras);
export const insertQuestSchema = createInsertSchema(quests);
export const insertCustomizationItemSchema = createInsertSchema(customizationItems);

// Types
export type GameState = typeof gameStates.$inferSelect;
export type Capybara = typeof capybaras.$inferSelect;
export type Quest = typeof quests.$inferSelect;
export type CustomizationItem = typeof customizationItems.$inferSelect;
export type InsertGameState = z.infer<typeof insertGameStateSchema>;
export type InsertCapybara = z.infer<typeof insertCapybaraSchema>;
export type InsertQuest = z.infer<typeof insertQuestSchema>;
export type InsertCustomizationItem = z.infer<typeof insertCustomizationItemSchema>;

// Custom types for outfit
export type OutfitConfig = {
  color: string;
  hat: string | null;
  shirt: string | null;
  glasses: string | null;
  expression: "happy" | "neutral" | "excited" | "sleepy";
  blush: boolean;
  heldItem: string | null; // Food or other items the capybara can hold
  accessories: string[];
};

// Expressions configuration type
export type ExpressionConfig = {
  expression: "happy" | "neutral" | "excited" | "sleepy";
  blush: boolean;
};