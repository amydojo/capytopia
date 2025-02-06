import { type GameState, type Capybara, type Quest, type InsertGameState, type InsertCapybara, type InsertQuest } from "@shared/schema";

export interface IStorage {
  // Game state
  getGameState(id: number): Promise<GameState | undefined>;
  updateGameState(id: number, state: Partial<GameState>): Promise<GameState>;
  
  // Capybaras
  getCapybara(id: number): Promise<Capybara | undefined>;
  listCapybaras(): Promise<Capybara[]>;
  createCapybara(capybara: InsertCapybara): Promise<Capybara>;
  updateCapybara(id: number, data: Partial<Capybara>): Promise<Capybara>;
  
  // Quests
  getQuest(id: number): Promise<Quest | undefined>;
  listQuests(): Promise<Quest[]>;
  createQuest(quest: InsertQuest): Promise<Quest>;
  completeQuest(id: number): Promise<Quest>;
}

export class MemStorage implements IStorage {
  private gameStates: Map<number, GameState>;
  private capybaras: Map<number, Capybara>;
  private quests: Map<number, Quest>;
  private currentId: number;

  constructor() {
    this.gameStates = new Map();
    this.capybaras = new Map();
    this.quests = new Map();
    this.currentId = 1;
    
    // Initialize with default game state
    this.gameStates.set(1, {
      id: 1,
      coins: 100,
      level: 1,
      lastBreakReminder: new Date(),
      cafeLayout: {}
    });
  }

  async getGameState(id: number): Promise<GameState | undefined> {
    return this.gameStates.get(id);
  }

  async updateGameState(id: number, state: Partial<GameState>): Promise<GameState> {
    const current = this.gameStates.get(id);
    if (!current) throw new Error("Game state not found");
    
    const updated = { ...current, ...state };
    this.gameStates.set(id, updated);
    return updated;
  }

  async getCapybara(id: number): Promise<Capybara | undefined> {
    return this.capybaras.get(id);
  }

  async listCapybaras(): Promise<Capybara[]> {
    return Array.from(this.capybaras.values());
  }

  async createCapybara(capybara: InsertCapybara): Promise<Capybara> {
    const id = this.currentId++;
    const newCapybara = { ...capybara, id } as Capybara;
    this.capybaras.set(id, newCapybara);
    return newCapybara;
  }

  async updateCapybara(id: number, data: Partial<Capybara>): Promise<Capybara> {
    const current = this.capybaras.get(id);
    if (!current) throw new Error("Capybara not found");
    
    const updated = { ...current, ...data };
    this.capybaras.set(id, updated);
    return updated;
  }

  async getQuest(id: number): Promise<Quest | undefined> {
    return this.quests.get(id);
  }

  async listQuests(): Promise<Quest[]> {
    return Array.from(this.quests.values());
  }

  async createQuest(quest: InsertQuest): Promise<Quest> {
    const id = this.currentId++;
    const newQuest = { ...quest, id } as Quest;
    this.quests.set(id, newQuest);
    return newQuest;
  }

  async completeQuest(id: number): Promise<Quest> {
    const quest = this.quests.get(id);
    if (!quest) throw new Error("Quest not found");
    
    const completed = { ...quest, completed: true };
    this.quests.set(id, completed);
    return completed;
  }
}

export const storage = new MemStorage();
