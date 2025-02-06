import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type GameState } from "@shared/schema";
import { motion } from "framer-motion";
import { Coffee, Coins, Star } from "lucide-react";

interface ControlsProps {
  gameState: GameState;
  onUpdateState: (state: Partial<GameState>) => void;
}

export function Controls({ gameState, onUpdateState }: ControlsProps) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="p-4 bg-card/50 backdrop-blur">
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-muted-foreground">Coins</p>
            <p className="text-lg font-bold truncate">{gameState.coins}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onUpdateState({ coins: gameState.coins + 10 })}
            className="shrink-0"
          >
            +10
          </Button>
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 text-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-muted-foreground">Level</p>
            <p className="text-lg font-bold truncate">{gameState.level}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <Card className="p-4 bg-card/50 backdrop-blur">
    <div className="flex items-center gap-2">
      <Coins className="h-5 w-5 text-primary" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-muted-foreground">Coins</p>
        <p className="text-lg font-bold">{gameState.coins}</p>
      </div>
    </div>
  </Card>
  
  <Card className="p-4 bg-card/50 backdrop-blur">
    <div className="flex items-center gap-2">
      <Star className="h-5 w-5 text-primary" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-muted-foreground">Level</p>
        <p className="text-lg font-bold">{gameState.level}</p>
      </div>
    </div>
  </Card>

  <Card className="p-4 bg-card/50 backdrop-blur">
        <div className="flex items-center gap-2">
          <Coffee className="h-5 w-5 text-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-muted-foreground">Break Time</p>
            <p className="text-sm truncate">Time for a snack!</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="shrink-0"
          >
            Break
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}