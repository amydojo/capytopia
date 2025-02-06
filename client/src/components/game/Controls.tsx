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
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Coins className="h-6 w-6 text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">Coins</p>
            <p className="text-2xl font-bold">{gameState.coins}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onUpdateState({ coins: gameState.coins + 10 })}
          >
            +10
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Star className="h-6 w-6 text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">Level</p>
            <p className="text-2xl font-bold">{gameState.level}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 sm:col-span-2">
        <div className="flex items-center gap-4">
          <Coffee className="h-6 w-6 text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">Break Timer</p>
            <p className="text-lg">Time for a snack break!</p>
          </div>
          <Button variant="secondary" size="sm">
            Take Break
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
