import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Capybara } from "@/components/game/Capybara";
import { type GameState, type Quest, type Capybara as CapybaraType } from "@shared/schema";
import { Coins, Star, Coffee, CupSoda, Croissant, Users } from "lucide-react";
import { CafeUI } from "./CafeUI";

interface GameBoardProps {
  gameState: GameState;
  capybaras: CapybaraType[];
  quests: Quest[];
  onUpdateState: (state: Partial<GameState>) => void;
}

// Define café zones with additional metadata
const CAFE_ZONES = {
  COUNTER: {
    id: "counter",
    name: "Service Counter",
    color: "#FFE4D6",
    borderColor: "#8B4513",
    icon: <Coffee className="w-6 h-6" />,
    description: "Take orders and serve drinks"
  },
  KITCHEN: {
    id: "kitchen",
    name: "Kitchen",
    color: "#E6F3FF",
    borderColor: "#4A90E2",
    icon: <Croissant className="w-6 h-6" />,
    description: "Prepare delicious treats"
  },
  SEATING: {
    id: "seating",
    name: "Seating Area",
    color: "#F5FFE6",
    borderColor: "#4CAF50",
    icon: <Users className="w-6 h-6" />,
    description: "Where capybaras relax"
  },
  GARDEN: {
    id: "garden",
    name: "Garden Patio",
    color: "#F0FFF4",
    borderColor: "#2F855A",
    icon: <CupSoda className="w-6 h-6" />,
    description: "Outdoor relaxation"
  }
};

export function GameBoard({ gameState, capybaras, quests, onUpdateState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [positions, setPositions] = useState<{[key: string]: {x: number, y: number}}>({});
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  // Draw café environment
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

    // Initialize capybara positions if not set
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

    // Background with pattern
    ctx.fillStyle = "#FFF9F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative grid pattern
    ctx.strokeStyle = "#F0E6E0";
    ctx.lineWidth = 1;
    const gridSize = 40;

    // Draw diagonal lines for a more interesting pattern
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + gridSize, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y + gridSize);
      ctx.stroke();
    }

    // Draw café zones with rounded corners and shadows
    const drawZone = (x: number, y: number, width: number, height: number, zone: typeof CAFE_ZONES.COUNTER) => {
      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 5;
      ctx.shadowOffsetY = 5;

      // Background
      ctx.fillStyle = zone.color;
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, 15);
      ctx.fill();

      // Border
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = zone.borderColor;
      ctx.lineWidth = hoveredZone === zone.id ? 4 : 2;
      ctx.stroke();

      // Zone label
      ctx.fillStyle = '#333333';
      ctx.font = '16px Inter';
      ctx.fillText(zone.name, x + 20, y + 30);
    };

    // Draw zones with proper spacing
    drawZone(50, 50, canvas.width - 100, 100, CAFE_ZONES.COUNTER);
    drawZone(50, 200, 200, canvas.height - 250, CAFE_ZONES.KITCHEN);
    drawZone(300, 200, canvas.width - 350, canvas.height - 250, CAFE_ZONES.SEATING);
    drawZone(300, canvas.height - 180, canvas.width - 350, 130, CAFE_ZONES.GARDEN);

    // Add decorative elements
    // Plants
    const drawPlant = (x: number, y: number) => {
      ctx.fillStyle = '#2F855A';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 10, y - 20, x, y - 30);
      ctx.quadraticCurveTo(x + 10, y - 20, x, y);
      ctx.fill();
    };

    // Add plants around the café
    [
      [80, 160],
      [270, 160],
      [460, 160],
      [80, canvas.height - 40],
      [270, canvas.height - 40],
      [460, canvas.height - 40]
    ].forEach(([x, y]) => drawPlant(x, y));

  }, [capybaras, positions, hoveredZone]);

  const handleZoneHover = (zoneId: string | null) => {
    setHoveredZone(zoneId);
  };

  const handleZoneClick = (zoneId: string) => {
    setActiveZone(zoneId);
    // TODO: Trigger zone-specific actions
  };

  return (
    <div className="relative w-full space-y-4">
      {/* Game Stats with animations */}
      <motion.div 
        className="flex justify-between items-center px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Coins className="w-5 h-5 text-yellow-500" />
          <span className="font-medium">{gameState.coins}</span>
        </motion.div>
        <motion.div 
          className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Star className="w-5 h-5 text-amber-500" />
          <span className="font-medium">Level {gameState.level}</span>
        </motion.div>
      </motion.div>

      {/* Main Game Board */}
      <motion.div
        className="relative w-full h-[70vh] rounded-lg overflow-hidden bg-card shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full touch-none"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Determine which zone is being hovered
            // TODO: Implement proper zone hit detection
            handleZoneHover(null);
          }}
        />

        {/* Capybaras with staggered animation */}
        <AnimatePresence>
          {capybaras.map((capybara, index) => (
            <motion.div
              key={capybara.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1 }}
            >
              <Capybara
                capybara={capybara}
                position={positions[capybara.id] || { x: 0, y: 0 }}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Zone tooltips */}
        {hoveredZone && (
          <motion.div
            className="absolute pointer-events-none bg-white/90 px-3 py-2 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2">
              {CAFE_ZONES[hoveredZone as keyof typeof CAFE_ZONES].icon}
              <span className="font-medium">
                {CAFE_ZONES[hoveredZone as keyof typeof CAFE_ZONES].name}
              </span>
            </div>
            <p className="text-sm text-gray-600">
              {CAFE_ZONES[hoveredZone as keyof typeof CAFE_ZONES].description}
            </p>
          </motion.div>
        )}

        {/* Game UI */}
        <CafeUI gameState={gameState} onAction={(action) => {
          // TODO: Handle game actions
          console.log("Game action:", action);
        }} />
      </motion.div>
    </div>
  );
}