
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type GameState } from "@shared/schema";
import { motion } from "framer-motion";
import { Coffee, Coins, Star } from "lucide-react";
import { useCallback, memo } from "react";

interface ControlsProps {
  gameState: GameState;
  onUpdateState: (state: Partial<GameState>) => void;
}

const StatCard = memo(({ 
  icon: Icon, 
  label, 
  value, 
  action 
}: { 
  icon: typeof Coins; 
  label: string; 
  value: string | number;
  action?: { label: string; onClick: () => void };
}) => (
  <Card className="p-4 bg-card/50 backdrop-blur">
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-primary" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-lg font-bold truncate">{value}</p>
      </div>
      {action && (
        <Button
          variant="outline"
          size="sm"
          onClick={action.onClick}
          className="shrink-0"
        >
          {action.label}
        </Button>
      )}
    </div>
  </Card>
));

StatCard.displayName = "StatCard";

export function Controls({ gameState, onUpdateState }: ControlsProps) {
  const handleCoinIncrease = useCallback(() => {
    onUpdateState({ coins: gameState.coins + 10 });
  }, [gameState.coins, onUpdateState]);

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <StatCard
        icon={Coins}
        label="Coins"
        value={gameState.coins}
        action={{
          label: "+10",
          onClick: handleCoinIncrease
        }}
      />
      
      <StatCard
        icon={Star}
        label="Level"
        value={gameState.level}
      />
      
      <StatCard
        icon={Coffee}
        label="Break Time"
        value="Time for a snack!"
        action={{
          label: "Break",
          onClick: () => {}
        }}
      />
    </motion.div>
  );
}
