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
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Draw background
    const drawBackground = () => {
      ctx.fillStyle = "hsl(var(--background))";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    // Animation loop
    let animationFrame: number;
    const animate = () => {
      drawBackground();
      // Draw café layout
      if (gameState.cafeLayout) {
        // Draw furniture and decorations based on layout
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, [gameState.cafeLayout]);

  return (
    <motion.div
      className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-card shadow-xl"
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
          position={{ x: 0, y: 0 }} // Calculate position based on layout
        />
      ))}
    </motion.div>
  );
}
