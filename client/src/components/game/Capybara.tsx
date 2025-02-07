import { motion } from "framer-motion";
import { type Capybara as CapybaraType, type OutfitConfig } from "@shared/schema";
import { CustomizationPanel } from "./CustomizationPanel";
import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface CapybaraProps {
  capybara: CapybaraType;
  position: { x: number; y: number };
}

export function Capybara({ capybara, position }: CapybaraProps) {
  const updateOutfit = useMutation({
    mutationFn: async (outfit: OutfitConfig) => {
      const res = await apiRequest("PATCH", `/api/capybaras/${capybara.id}`, {
        outfit,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/capybaras"] });
    },
  });

  const handleUpdateOutfit = useCallback((outfit: OutfitConfig) => {
    updateOutfit.mutate(outfit);
  }, [updateOutfit]);

  const outfit = capybara.outfit as OutfitConfig;
  const baseColor = outfit.color || "brown";

  return (
    <motion.div
      className="absolute cursor-pointer"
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
      <div className="relative group">
        {/* Capybara Avatar */}
        <div className="w-24 h-24 relative">
          {/* Base Capybara SVG */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Body */}
            <circle cx="50" cy="50" r="40" fill={baseColor} />
            {/* Eyes */}
            <circle cx="35" cy="40" r="5" fill="black" />
            <circle cx="65" cy="40" r="5" fill="black" />
            {/* Nose */}
            <circle cx="50" cy="55" r="8" fill="black" />

            {/* Outfit Items */}
            {outfit.hat && (
              <g transform="translate(30, 10)">
                <path
                  d="M0 0h40v10l-20 5l-20-5z"
                  fill="#FFD700"
                  className="drop-shadow-md"
                />
              </g>
            )}

            {outfit.glasses && (
              <g transform="translate(25, 35)">
                <path
                  d="M0 0h15v15h-15z M35 0h15v15h-15z M15 7.5h20"
                  fill="none"
                  stroke="black"
                  strokeWidth="2"
                />
              </g>
            )}

            {outfit.shirt && (
              <path
                d="M10 50 Q50 60 90 50 L85 90 Q50 100 15 90 Z"
                fill="#4CAF50"
                className="drop-shadow-sm"
              />
            )}
          </svg>

          {/* Task Indicator */}
          {capybara.currentTask && (
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full" />
          )}
        </div>

        {/* Name Tag */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-medium bg-white/90 px-2 py-0.5 rounded-full shadow-sm">
          {capybara.name}
        </div>

        {/* Customization Button */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <CustomizationPanel 
            capybara={capybara}
            onUpdateOutfit={handleUpdateOutfit}
          />
        </div>
      </div>
    </motion.div>
  );
}