import { type GameState, type Capybara, type Quest, type CustomizationItem, type InsertGameState, type InsertCapybara, type InsertQuest, type InsertCustomizationItem, gameStates, capybaras, quests, customizationItems } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Game state
  getGameState(id: number): Promise<GameState | undefined>;
  createGameState(state: InsertGameState): Promise<GameState>;
  updateGameState(id: number, state: Partial<GameState>): Promise<GameState>;

  // Capybaras
  getCapybara(id: number): Promise<Capybara | undefined>;
  listCapybaras(): Promise<Capybara[]>;
  createCapybara(capybara: InsertCapybara): Promise<Capybara>;
  updateCapybara(id: number, data: Partial<Capybara>): Promise<Capybara>;

  // Customization Items
  listCustomizationItems(): Promise<CustomizationItem[]>;
  createCustomizationItem(item: InsertCustomizationItem): Promise<CustomizationItem>;

  // Quests
  getQuest(id: number): Promise<Quest | undefined>;
  listQuests(): Promise<Quest[]>;
  createQuest(quest: InsertQuest): Promise<Quest>;
  completeQuest(id: number): Promise<Quest>;
}

export class DatabaseStorage implements IStorage {
  async getGameState(id: number): Promise<GameState | undefined> {
    const [state] = await db.select().from(gameStates).where(eq(gameStates.id, id));
    return state;
  }

  async createGameState(state: InsertGameState): Promise<GameState> {
    const [created] = await db.insert(gameStates).values(state).returning();
    return created;
  }

  async updateGameState(id: number, state: Partial<GameState>): Promise<GameState> {
    const [updated] = await db
      .update(gameStates)
      .set(state)
      .where(eq(gameStates.id, id))
      .returning();
    if (!updated) throw new Error("Game state not found");
    return updated;
  }

  async getCapybara(id: number): Promise<Capybara | undefined> {
    const [capybara] = await db.select().from(capybaras).where(eq(capybaras.id, id));
    return capybara;
  }

  async listCapybaras(): Promise<Capybara[]> {
    return await db.select().from(capybaras);
  }

  async createCapybara(capybara: InsertCapybara): Promise<Capybara> {
    const [created] = await db.insert(capybaras).values(capybara).returning();
    return created;
  }

  async updateCapybara(id: number, data: Partial<Capybara>): Promise<Capybara> {
    const [updated] = await db
      .update(capybaras)
      .set(data)
      .where(eq(capybaras.id, id))
      .returning();
    if (!updated) throw new Error("Capybara not found");
    return updated;
  }

  async listCustomizationItems(): Promise<CustomizationItem[]> {
    return await db.select().from(customizationItems);
  }

  async createCustomizationItem(item: InsertCustomizationItem): Promise<CustomizationItem> {
    const [created] = await db.insert(customizationItems).values(item).returning();
    return created;
  }

  async getQuest(id: number): Promise<Quest | undefined> {
    const [quest] = await db.select().from(quests).where(eq(quests.id, id));
    return quest;
  }

  async listQuests(): Promise<Quest[]> {
    return await db.select().from(quests);
  }

  async createQuest(quest: InsertQuest): Promise<Quest> {
    const [created] = await db.insert(quests).values(quest).returning();
    return created;
  }

  async completeQuest(id: number): Promise<Quest> {
    const [updated] = await db
      .update(quests)
      .set({ completed: true })
      .where(eq(quests.id, id))
      .returning();
    if (!updated) throw new Error("Quest not found");
    return updated;
  }
}

export const storage = new DatabaseStorage();