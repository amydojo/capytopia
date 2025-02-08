import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Capybara } from "@/components/game/Capybara";
import { type GameState, type Quest, type Capybara as CapybaraType } from "@shared/schema";
import { Coins, Star } from "lucide-react";

interface GameBoardProps {
  gameState: GameState;
  capybaras: CapybaraType[];
  quests: Quest[];
  onUpdateState: (state: Partial<GameState>) => void;
}

// Define café zones
const CAFE_ZONES = {
  COUNTER: "counter",
  KITCHEN: "kitchen",
  SEATING: "seating",
  GARDEN: "garden"
};

export function GameBoard({ gameState, capybaras, quests, onUpdateState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [positions, setPositions] = useState<{[key: string]: {x: number, y: number}}>({});
  const [activeZone, setActiveZone] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = canvas.parentElement;
    if (!container) return;

    // Set canvas size
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    // Initialize positions if not set
    if (Object.keys(positions).length === 0) {
      const newPositions: {[key: string]: {x: number, y: number}} = {};
      capybaras.forEach((capybara) => {
        newPositions[capybara.id] = {
          x: Math.random() * (canvas.width - 100),
          y: Math.random() * (canvas.height - 100)
        };
      });
      setPositions(newPositions);
    }

    // Draw café environment
    // Background
    ctx.fillStyle = "#FFF9F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid pattern
    ctx.strokeStyle = "#F0E6E0";
    ctx.lineWidth = 1;
    const gridSize = 40;

    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw café zones
    // Counter area
    ctx.fillStyle = "#FFE4D6";
    ctx.fillRect(50, 50, canvas.width - 100, 100);
    ctx.strokeStyle = "#8B4513";
    ctx.strokeRect(50, 50, canvas.width - 100, 100);

    // Kitchen area
    ctx.fillStyle = "#E6F3FF";
    ctx.fillRect(50, 200, 200, canvas.height - 250);
    ctx.strokeStyle = "#4A90E2";
    ctx.strokeRect(50, 200, 200, canvas.height - 250);

    // Seating area
    ctx.fillStyle = "#F5FFE6";
    ctx.fillRect(300, 200, canvas.width - 350, canvas.height - 250);
    ctx.strokeStyle = "#4CAF50";
    ctx.strokeRect(300, 200, canvas.width - 350, canvas.height - 250);

  }, [capybaras, positions]);

  return (
    <div className="relative w-full space-y-4">
      {/* Game Stats */}
      <div className="flex justify-between items-center px-4">
        <div className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-sm">
          <Coins className="w-5 h-5 text-yellow-500" />
          <span className="font-medium">{gameState.coins}</span>
        </div>
        <div className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-sm">
          <Star className="w-5 h-5 text-amber-500" />
          <span className="font-medium">Level {gameState.level}</span>
        </div>
      </div>

      {/* Game Board */}
      <motion.div
        className="relative w-full h-[60vh] md:h-[70vh] rounded-lg overflow-hidden bg-card shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full touch-none"
        />

        {/* Capybaras */}
        {capybaras.map((capybara) => (
          <Capybara
            key={capybara.id}
            capybara={capybara}
            position={positions[capybara.id] || { x: 0, y: 0 }}
          />
        ))}
      </motion.div>
    </div>
  );
}