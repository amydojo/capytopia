import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Capybara } from "./Capybara";
import { type GameState, type Quest } from "@shared/schema";

interface GameBoardProps {
  gameState: GameState;
  capybaras: Capybara[];
  quests: Quest[];
  onUpdateState: (state: Partial<GameState>) => void;
}

export function GameBoard({ gameState, capybaras, quests, onUpdateState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size based on container
    const resize = () => {
      const container = canvas.parentElement;
      if (!container) return;

      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Draw background and grid
    const drawBackground = () => {
      if (!ctx || !canvas) return;

      // Fill with a warm, cozy background color
      ctx.fillStyle = "#FFF9F5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw a subtle grid pattern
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
    };

    drawBackground();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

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
          position={{ x: 0, y: 0 }}
        />
      ))}
    </motion.div>
  );
}