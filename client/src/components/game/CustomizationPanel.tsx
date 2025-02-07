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
          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Color</label>
            <div className="flex gap-2">
              {CAPYBARA_COLORS.map((color) => (
                <button
                  key={color.value}
                  className={cn(
                    "w-8 h-8 rounded-full border-2",
                    outfit.color === color.value
                      ? "border-primary"
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorChange(color.value)}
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