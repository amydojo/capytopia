import { motion } from "framer-motion";
import { useState } from "react";
import { Coffee, CupSoda, Croissant } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type GameState } from "@shared/schema";
import { DrinkMaker } from "./DrinkMaker";

interface CafeUIProps {
  gameState: GameState;
  onAction: (action: string, details?: any) => void;
}

export function CafeUI({ gameState, onAction }: CafeUIProps) {
  const [showDrinkMaker, setShowDrinkMaker] = useState(false);

  const handleDrinkComplete = (drink: string) => {
    onAction("serve_drink", { drink });
    setShowDrinkMaker(false);
  };

  return (
    <>
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          variant="outline"
          size="lg"
          className="bg-white/90 hover:bg-white"
          onClick={() => setShowDrinkMaker(true)}
        >
          <Coffee className="w-5 h-5 mr-2" />
          Make Drink
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="bg-white/90 hover:bg-white"
          onClick={() => onAction("serve_drink")}
        >
          <CupSoda className="w-5 h-5 mr-2" />
          Serve
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="bg-white/90 hover:bg-white"
          onClick={() => onAction("bake")}
        >
          <Croissant className="w-5 h-5 mr-2" />
          Bake
        </Button>
      </motion.div>

      {showDrinkMaker && (
        <DrinkMaker
          onComplete={handleDrinkComplete}
          onCancel={() => setShowDrinkMaker(false)}
        />
      )}
    </>
  );
}