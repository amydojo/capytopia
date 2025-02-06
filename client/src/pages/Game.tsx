import { useQuery, useMutation } from "@tanstack/react-query";
import { GameBoard } from "@/components/game/GameBoard";
import { Controls } from "@/components/game/Controls";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useCallback, useState } from "react";
import { initAudio } from "@/lib/audio";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type GameState, type Capybara, type Quest } from "@shared/schema";
import { motion } from "framer-motion";

export default function Game() {
  const [isStarting, setIsStarting] = useState(false);
  const [started, setStarted] = useState(false);

  const { data: gameState, isLoading: loadingState } = useQuery<GameState>({
    queryKey: ["/api/game-state/1"],
    enabled: started
  });

  const { data: capybaras = [], isLoading: loadingCapybaras } = useQuery<Capybara[]>({
    queryKey: ["/api/capybaras"],
    enabled: started
  });

  const { data: quests = [], isLoading: loadingQuests } = useQuery<Quest[]>({
    queryKey: ["/api/quests"],
    enabled: started
  });

  const updateGameState = useMutation({
    mutationFn: async (state: Partial<GameState>) => {
      const res = await apiRequest("PATCH", "/api/game-state/1", state);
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
      setStarted(true);
      // Refresh queries after starting
      await queryClient.invalidateQueries();
    } catch (error) {
      console.error("Failed to start game:", error);
    } finally {
      setIsStarting(false);
    }
  }, []);

  if (!started) {
    return (
      <motion.div 
        className="min-h-screen bg-background p-4 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Card className="w-full max-w-md p-8 text-center bg-card/50 backdrop-blur shadow-xl">
          <motion.h1 
            className="text-3xl font-bold mb-4 text-primary"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
          >
            Welcome to Capybara Café!
          </motion.h1>
          <motion.p 
            className="mb-8 text-muted-foreground"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Click to start your cozy café adventure
          </motion.p>
          <Button 
            onClick={handleStart} 
            size="lg"
            disabled={isStarting}
            className="w-full bg-primary hover:bg-primary/90"
          >
            {isStarting ? "Starting..." : "Start Game"}
          </Button>
        </Card>
      </motion.div>
    );
  }

  if (loadingState || loadingCapybaras || loadingQuests) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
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

  if (!gameState) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="w-full max-w-md p-6">
          <p className="text-center text-muted-foreground">
            Failed to load game state. Please try again.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-4">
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