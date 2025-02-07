import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { type Capybara, type CustomizationItem, type OutfitConfig } from "@shared/schema";
import { Paintbrush, Crown, Shirt, Glasses } from "lucide-react";
import { cn } from "@/lib/utils";

const CAPYBARA_COLORS = [
  { value: "brown", label: "Classic Brown" },
  { value: "light-brown", label: "Light Brown" },
  { value: "dark-brown", label: "Dark Brown" },
  { value: "grey", label: "Grey" },
];

interface CustomizationPanelProps {
  capybara: Capybara;
  onUpdateOutfit: (outfit: OutfitConfig) => void;
}

export function CustomizationPanel({ capybara, onUpdateOutfit }: CustomizationPanelProps) {
  const [outfit, setOutfit] = useState<OutfitConfig>(capybara.outfit as OutfitConfig);

  const { data: items = [] } = useQuery<CustomizationItem[]>({
    queryKey: ["/api/customization-items"],
  });

  const handleColorChange = (color: string) => {
    const newOutfit = { ...outfit, color };
    setOutfit(newOutfit);
    onUpdateOutfit(newOutfit);
  };

  const handleItemChange = (type: keyof OutfitConfig, value: string) => {
    const itemValue = value === "none" ? null : value;
    const newOutfit = { ...outfit, [type]: itemValue };
    setOutfit(newOutfit);
    onUpdateOutfit(newOutfit);
  };

  // Preview capybara with current outfit
  const PreviewCapybara = () => (
    <div className="w-32 h-32 mx-auto mb-6">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Body */}
        <circle cx="50" cy="50" r="40" fill={outfit.color || "brown"} />
        {/* Eyes */}
        <circle cx="35" cy="40" r="5" fill="black" />
        <circle cx="65" cy="40" r="5" fill="black" />
        {/* Nose */}
        <circle cx="50" cy="55" r="8" fill="black" />

        {/* Current Outfit Preview */}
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
    </div>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Paintbrush className="w-4 h-4 mr-2" />
          Customize
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Customize {capybara.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Preview */}
          <PreviewCapybara />

          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Color</label>
            <div className="flex gap-2 justify-center">
              {CAPYBARA_COLORS.map((color) => (
                <button
                  key={color.value}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-transform hover:scale-110",
                    outfit.color === color.value
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorChange(color.value)}
                  title={color.label}
                />
              ))}
            </div>
          </div>

          {/* Outfit Items */}
          <div className="space-y-4">
            {/* Hats */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Crown className="w-4 h-4" />
                Hat
              </label>
              <Select
                value={outfit.hat || "none"}
                onValueChange={(value) => handleItemChange("hat", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a hat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Hat</SelectItem>
                  {items
                    .filter((item) => item.type === "hat")
                    .map((item) => (
                      <SelectItem key={item.id} value={item.name}>
                        {item.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            {/* Shirts */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Shirt className="w-4 h-4" />
                Shirt
              </label>
              <Select
                value={outfit.shirt || "none"}
                onValueChange={(value) => handleItemChange("shirt", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a shirt" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Shirt</SelectItem>
                  {items
                    .filter((item) => item.type === "shirt")
                    .map((item) => (
                      <SelectItem key={item.id} value={item.name}>
                        {item.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            {/* Glasses */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Glasses className="w-4 h-4" />
                Glasses
              </label>
              <Select
                value={outfit.glasses || "none"}
                onValueChange={(value) => handleItemChange("glasses", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose glasses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Glasses</SelectItem>
                  {items
                    .filter((item) => item.type === "glasses")
                    .map((item) => (
                      <SelectItem key={item.id} value={item.name}>
                        {item.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}