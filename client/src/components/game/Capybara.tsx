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
        <div className="w-16 h-16 relative">
          {/* Base Capybara */}
          <div 
            className="w-full h-full rounded-full"
            style={{ backgroundColor: (capybara.outfit as OutfitConfig).color || 'brown' }}
          />

          {/* Outfit Items */}
          {(capybara.outfit as OutfitConfig).hat && (
            <div className="absolute top-0 left-0 w-full h-full">
              {/* Hat SVG or image would go here */}
            </div>
          )}

          {(capybara.outfit as OutfitConfig).shirt && (
            <div className="absolute top-0 left-0 w-full h-full">
              {/* Shirt SVG or image would go here */}
            </div>
          )}

          {(capybara.outfit as OutfitConfig).glasses && (
            <div className="absolute top-0 left-0 w-full h-full">
              {/* Glasses SVG or image would go here */}
            </div>
          )}

          {/* Task Indicator */}
          {capybara.currentTask && (
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full" />
          )}
        </div>

        {/* Customization Button */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <CustomizationPanel 
            capybara={capybara}
            onUpdateOutfit={handleUpdateOutfit}
          />
        </div>
      </div>
    </motion.div>
  );
}