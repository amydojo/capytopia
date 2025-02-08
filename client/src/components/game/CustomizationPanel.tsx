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
import { Switch } from "@/components/ui/switch";
import { useQuery } from "@tanstack/react-query";
import { type Capybara, type CustomizationItem, type OutfitConfig } from "@shared/schema";
import { Paintbrush, Crown, Shirt, Glasses, Cookie, Smile } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CAPYBARA_COLORS = [
  { value: "#e6c0a0", label: "Classic Brown" },
  { value: "#deb887", label: "Sandy Brown" },
  { value: "#d2b48c", label: "Tan" },
  { value: "#bc8f8f", label: "Rosy Brown" },
];

const EXPRESSIONS = [
  { value: "happy", label: "Happy" },
  { value: "excited", label: "Excited" },
  { value: "neutral", label: "Neutral" },
  { value: "sleepy", label: "Sleepy" },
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

  const handleExpressionChange = (expression: string) => {
    const newOutfit = { ...outfit, expression };
    setOutfit(newOutfit);
    onUpdateOutfit(newOutfit);
  };

  const handleBlushChange = (enabled: boolean) => {
    const newOutfit = { ...outfit, blush: enabled };
    setOutfit(newOutfit);
    onUpdateOutfit(newOutfit);
  };

  const handleItemChange = (type: keyof OutfitConfig, value: string) => {
    const itemValue = value === "none" ? null : value;
    const newOutfit = { ...outfit, [type]: itemValue };
    setOutfit(newOutfit);
    onUpdateOutfit(newOutfit);
  };

  const PreviewCapybara = () => (
    <div className="w-32 h-32 mx-auto mb-6">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Main Body - Perfect blob shape */}
        <path
          d="M25 50 
            C25 30 40 25 50 25 
            C60 25 75 30 75 50 
            C75 70 60 75 50 75 
            C40 75 25 70 25 50 Z"
          fill={outfit.color || "#e6c0a0"}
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
          fill={outfit.color || "#e6c0a0"} 
          stroke="#000000" 
          strokeWidth="8" 
        />
        <circle 
          cx="65" 
          cy="40" 
          r="5" 
          fill={outfit.color || "#e6c0a0"} 
          stroke="#000000" 
          strokeWidth="8" 
        />

        {/* Expression - changes based on selected expression */}
        {outfit.expression === "happy" && (
          <>
            <circle cx="40" cy="45" r="3" fill="#000000" />
            <circle cx="60" cy="45" r="3" fill="#000000" />
            <path
              d="M45 52 Q50 56 55 52"
              fill="none"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M47 55 Q50 58 53 55"
              fill={outfit.color || "#e6c0a0"}
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}

        {outfit.expression === "excited" && (
          <>
            <path d="M37 45 L43 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <path d="M57 45 L63 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <path
              d="M45 52 Q50 59 55 52"
              fill="none"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}

        {outfit.expression === "sleepy" && (
          <>
            <path d="M37 45 Q40 43 43 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <path d="M57 45 Q60 43 63 45" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            <path
              d="M47 55 Q50 53 53 55"
              fill="none"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}

        {outfit.expression === "neutral" && (
          <>
            <circle cx="40" cy="45" r="3" fill="#000000" />
            <circle cx="60" cy="45" r="3" fill="#000000" />
            <path
              d="M47 55 L53 55"
              fill="none"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Blush effect */}
        {outfit.blush && (
          <>
            <circle cx="30" cy="50" r="4" fill="#ffb3b3" opacity="0.6" />
            <circle cx="70" cy="50" r="4" fill="#ffb3b3" opacity="0.6" />
          </>
        )}

        {/* Held Items */}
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

        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="outfit">Outfit</TabsTrigger>
          </TabsList>

          <TabsContent value="appearance" className="space-y-4">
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

            {/* Expression Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Smile className="w-4 h-4" />
                Expression
              </label>
              <Select
                value={outfit.expression}
                onValueChange={(value) => handleExpressionChange(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose expression" />
                </SelectTrigger>
                <SelectContent>
                  {EXPRESSIONS.map((expression) => (
                    <SelectItem key={expression.value} value={expression.value}>
                      {expression.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Blush Toggle */}
            <div className="flex items-center justify-between">
              <Label htmlFor="blush-mode" className="text-sm font-medium">
                Blush Effect
              </Label>
              <Switch
                id="blush-mode"
                checked={outfit.blush}
                onCheckedChange={handleBlushChange}
              />
            </div>

            {/* Held Items */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Cookie className="w-4 h-4" />
                Hold Item
              </label>
              <Select
                value={outfit.heldItem || "none"}
                onValueChange={(value) => handleItemChange("heldItem", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose item" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Item</SelectItem>
                  <SelectItem value="cookie">Cookie</SelectItem>
                  {items
                    .filter((item) => item.type === "food")
                    .map((item) => (
                      <SelectItem key={item.id} value={item.name}>
                        {item.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="outfit" className="space-y-4">
            <PreviewCapybara />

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
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}