import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Capybara } from "@/components/game/Capybara";
import { type GameState, type Quest, type Capybara as CapybaraType } from "@shared/schema";

interface GameBoardProps {
  gameState: GameState;
  capybaras: CapybaraType[];
  quests: Quest[];
  onUpdateState: (state: Partial<GameState>) => void;
}

export function GameBoard({ gameState, capybaras, quests, onUpdateState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [positions, setPositions] = useState<{[key: string]: {x: number, y: number}}>({});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = canvas.parentElement;
    if (!container) return;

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

    // Draw background and grid
    ctx.fillStyle = "#FFF9F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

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
  }, [capybaras, positions]);

  return (
    <motion.div
      className="relative w-full h-[60vh] md:h-[70vh] rounded-lg overflow-hidden bg-card shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full touch-none"
      />
      {capybaras.map((capybara) => (
        <Capybara
          key={capybara.id}
          capybara={capybara}
          position={positions[capybara.id] || { x: 0, y: 0 }}
        />
      ))}
    </motion.div>
  );
}