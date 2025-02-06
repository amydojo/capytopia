import { motion } from "framer-motion";
import { type Capybara as CapybaraType } from "@shared/schema";

interface CapybaraProps {
  capybara: CapybaraType;
  position: { x: number; y: number };
}

export function Capybara({ capybara, position }: CapybaraProps) {
  return (
    <motion.div
      className="absolute"
      style={{
        x: position.x,
        y: position.y,
      }}
      drag
      dragConstraints={{
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative w-16 h-16">
        <img
          src="https://images.unsplash.com/photo-1453227588063-bb302b62f50b"
          alt={capybara.name}
          className="w-full h-full object-cover rounded-full"
        />
        {capybara.currentTask && (
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full" />
        )}
      </div>
    </motion.div>
  );
}
