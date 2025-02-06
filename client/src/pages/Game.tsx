import { useQuery, useMutation } from "@tanstack/react-query";
import { GameBoard } from "@/components/game/GameBoard";
import { Controls } from "@/components/game/Controls";
import { queryClient } from "@/lib/queryClient";
import { useCallback, useState } from "react";
import { initAudio } from "@/lib/audio";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type GameState, type Capybara, type Quest } from "@shared/schema";

export default function Game() {
  const [isStarting, setIsStarting] = useState(false);

  const { data: gameState, isLoading: loadingState } = useQuery<GameState>({
    queryKey: ["/api/game-state/1"],
  });

  const { data: capybaras, isLoading: loadingCapybaras } = useQuery<Capybara[]>({
    queryKey: ["/api/capybaras"],
  });

  const { data: quests, isLoading: loadingQuests } = useQuery<Quest[]>({
    queryKey: ["/api/quests"],
  });

  const updateGameState = useMutation({
    mutationFn: async (state: Partial<GameState>) => {
      const res = await fetch("/api/game-state/1", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error("Failed to update game state");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/game-state/1"] });
    },
  });

  const handleStart = useCallback(async () => {
    try {
      setIsStarting(true);
      await initAudio();
      // Refresh queries after starting
      await queryClient.invalidateQueries();
    } catch (error) {
      console.error("Failed to start game:", error);
    } finally {
      setIsStarting(false);
    }
  }, []);

  if (loadingState || loadingCapybaras || loadingQuests) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-primary/20 rounded w-3/4"></div>
            <div className="h-4 bg-primary/20 rounded"></div>
            <div className="h-4 bg-primary/20 rounded w-5/6"></div>
          </div>
        </Card>
      </div>
    );
  }

  if (!gameState || !capybaras || !quests) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md p-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Welcome to Capybara Café!</h1>
          <p className="mb-6">Click to start your cozy café adventure</p>
          <Button 
            onClick={handleStart} 
            size="lg"
            disabled={isStarting}
          >
            {isStarting ? "Starting..." : "Start Game"}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8">
          <GameBoard 
            gameState={gameState}
            capybaras={capybaras}
            quests={quests}
            onUpdateState={updateGameState.mutate}
          />
          <Controls 
            gameState={gameState}
            onUpdateState={updateGameState.mutate}
          />
        </div>
      </div>
    </div>
  );
}