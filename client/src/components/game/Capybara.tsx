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
  const baseColor = outfit.color || "#e6c0a0";

  // Expression paths based on the cute reference style
  const expressionPaths = {
    happy: {
      eyes: <>
        <circle cx="40" cy="45" r="3" fill="#000000" />
        <circle cx="60" cy="45" r="3" fill="#000000" />
      </>,
      mouth: <>
        <path
          d="M45 52 Q50 56 55 52"
          fill="none"
          stroke="#000000"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M47 55 Q50 58 53 55"
          fill={baseColor}
          stroke="#000000"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    },
    excited: {
      eyes: <>
        <path d="M37 45 L43 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
        <path d="M57 45 L63 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
      </>,
      mouth: <>
        <path
          d="M45 52 Q50 59 55 52"
          fill="none"
          stroke="#000000"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    },
    sleepy: {
      eyes: <>
        <path d="M37 45 Q40 43 43 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
        <path d="M57 45 Q60 43 63 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
      </>,
      mouth: <>
        <path
          d="M47 55 Q50 53 53 55"
          fill="none"
          stroke="#000000"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    },
    neutral: {
      eyes: <>
        <circle cx="40" cy="45" r="3" fill="#000000" />
        <circle cx="60" cy="45" r="3" fill="#000000" />
      </>,
      mouth: <>
        <path
          d="M47 55 L53 55"
          fill="none"
          stroke="#000000"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    }
  };

  const currentExpression = expressionPaths[outfit.expression || "happy"];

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
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Main Body - Perfect blob shape */}
            <path
              d="M25 50 
                C25 30 40 25 50 25 
                C60 25 75 30 75 50 
                C75 70 60 75 50 75 
                C40 75 25 70 25 50 Z"
              fill={baseColor}
              stroke="#000000"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Integrated Ears */}
            <circle 
              cx="35" 
              cy="40" 
              r="5" 
              fill={baseColor} 
              stroke="#000000" 
              strokeWidth="8" 
            />
            <circle 
              cx="65" 
              cy="40" 
              r="5" 
              fill={baseColor} 
              stroke="#000000" 
              strokeWidth="8" 
            />

            {/* Expression */}
            {currentExpression.eyes}
            {currentExpression.mouth}

            {/* Blush effect */}
            {outfit.blush && (
              <>
                <circle cx="30" cy="50" r="4" fill="#ffb3b3" opacity="0.6" />
                <circle cx="70" cy="50" r="4" fill="#ffb3b3" opacity="0.6" />
              </>
            )}

            {/* Held Items (like food) */}
            {outfit.heldItem === "cookie" && (
              <g transform="translate(65, 60)">
                <circle cx="0" cy="0" r="6" fill="#FFD700" stroke="#000000" strokeWidth="2" />
                <circle cx="-2" cy="-1" r="1" fill="#8B4513" />
                <circle cx="2" cy="1" r="1" fill="#8B4513" />
              </g>
            )}

            {/* Outfit Items */}
            {outfit.hat && (
              <g transform="translate(25, 15)">
                <path
                  d="M0 0 Q25 -8 50 0 L45 12 Q25 20 5 12 Z"
                  fill="#FFD700"
                  stroke="#000000"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {outfit.glasses && (
              <g transform="translate(25, 42)">
                <path
                  d="M0 0 Q5 5 10 0 M40 0 Q45 5 50 0 M10 2.5 L40 2.5"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {outfit.shirt && (
              <path
                d="M30 60 Q50 65 70 60 L65 80 Q50 85 35 80 Z"
                fill="#FFB6C1"
                stroke="#000000"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </svg>

          {/* Task Indicator */}
          {capybara.currentTask && (
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse" />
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