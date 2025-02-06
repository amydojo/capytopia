import { type GameState, type Capybara, type Quest } from "@shared/schema";

export interface Position {
  x: number;
  y: number;
}

export interface GameEngine {
  update(delta: number): void;
  addCapybara(capybara: Capybara, position: Position): void;
  removeCapybara(id: number): void;
  assignQuest(capybaraId: number, quest: Quest): void;
}

class GameEngineImpl implements GameEngine {
  private gameState: GameState;
  private capybaras: Map<number, { capybara: Capybara; position: Position }>;
  
  constructor(initialState: GameState) {
    this.gameState = initialState;
    this.capybaras = new Map();
  }

  update(delta: number) {
    // Update capybara positions and states
    for (const [_, data] of this.capybaras) {
      if (data.capybara.currentTask) {
        // Update task progress
      }
    }

    // Check for completed quests
    // Update game state
  }

  addCapybara(capybara: Capybara, position: Position) {
    this.capybaras.set(capybara.id, { capybara, position });
  }

  removeCapybara(id: number) {
    this.capybaras.delete(id);
  }

  assignQuest(capybaraId: number, quest: Quest) {
    const data = this.capybaras.get(capybaraId);
    if (data) {
      data.capybara.currentTask = quest.title;
    }
  }
}

export function createGameEngine(initialState: GameState): GameEngine {
  return new GameEngineImpl(initialState);
}
