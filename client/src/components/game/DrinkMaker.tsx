import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Howl } from "howler";
import { Coffee, Milk, IceCream, DropletsIcon, Leaf, Snowflake } from "lucide-react";

// ASMR sound effects
const pourSound = new Howl({
  src: ["/sounds/pour.mp3"],
  volume: 0.5,
});

const steamSound = new Howl({
  src: ["/sounds/steam.mp3"],
  volume: 0.3,
});

const stirSound = new Howl({
  src: ["/sounds/stir.mp3"],
  volume: 0.4,
});

interface DrinkMakerProps {
  onComplete: (drink: string) => void;
  onCancel: () => void;
}

export function DrinkMaker({ onComplete, onCancel }: DrinkMakerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [making, setMaking] = useState(false);

  const addIngredient = (ingredient: string, sound: Howl) => {
    setMaking(true);
    sound.play();

    // Animate the making process
    setTimeout(() => {
      setIngredients([...ingredients, ingredient]);
      setCurrentStep(prev => prev + 1);
      setMaking(false);
    }, 1000);
  };

  const steps = [
    {
      name: "Base",
      description: "Choose your drink base",
      options: [
        { 
          name: "Espresso", 
          icon: <Coffee className="w-5 h-5" />,
          color: "#4A2B20",
          sound: pourSound
        },
        { 
          name: "Green Tea", 
          icon: <Leaf className="w-5 h-5" />,
          color: "#90B44B",
          sound: pourSound
        },
        {
          name: "Cold Brew",
          icon: <Snowflake className="w-5 h-5" />,
          color: "#2D3748",
          sound: pourSound
        }
      ]
    },
    {
      name: "Milk",
      description: "Add your preferred milk",
      options: [
        { 
          name: "Steamed Milk", 
          icon: <Milk className="w-5 h-5" />,
          color: "#FFF5E6",
          sound: steamSound
        },
        { 
          name: "Cold Milk", 
          icon: <Milk className="w-5 h-5" />,
          color: "#FFFFFF",
          sound: pourSound
        },
        {
          name: "No Milk",
          icon: <DropletsIcon className="w-5 h-5" />,
          color: "transparent",
          sound: pourSound
        }
      ]
    },
    {
      name: "Topping",
      description: "Finish with a topping",
      options: [
        { 
          name: "Ice Cream", 
          icon: <IceCream className="w-5 h-5" />,
          color: "#FFF9E6",
          sound: stirSound
        },
        { 
          name: "Whipped Cream", 
          icon: <DropletsIcon className="w-5 h-5" />,
          color: "#FFFFFF",
          sound: stirSound
        },
        {
          name: "None",
          icon: null,
          color: "transparent",
          sound: stirSound
        }
      ]
    }
  ];

  const currentStepData = steps[currentStep];

  // Animated cup contents based on ingredients
  const CupPreview = () => (
    <div className="relative w-32 h-40 mx-auto mb-8">
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Cup */}
        <svg viewBox="0 0 100 120" className="w-full h-full">
          {/* Cup body */}
          <path
            d="M20 20 L30 110 Q50 120 70 110 L80 20"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="4"
          />

          {/* Liquid layers */}
          {ingredients.map((ingredient, index) => {
            const step = steps.find(s => s.options.some(o => o.name === ingredient));
            const option = step?.options.find(o => o.name === ingredient);
            return (
              <motion.rect
                key={index}
                x="30"
                y={110 - (index + 1) * 30}
                width="40"
                height="30"
                fill={option?.color || "#000"}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 0.8, scaleY: 1 }}
                transition={{ duration: 0.5 }}
              />
            );
          })}
        </svg>
      </motion.div>
    </div>
  );

  return (
    <motion.div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div 
        className="bg-white rounded-lg p-6 w-full max-w-md space-y-6"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold text-center">Make a Drink</h2>

        {/* Progress visualization */}
        <div className="flex justify-between mb-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.name}
              className={`flex-1 h-2 rounded-full mx-1 ${
                idx < currentStep
                  ? "bg-primary"
                  : idx === currentStep
                  ? "bg-primary/50"
                  : "bg-gray-200"
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: idx * 0.1 }}
            />
          ))}
        </div>

        {/* Cup preview */}
        <CupPreview />

        {currentStep < steps.length ? (
          <>
            <div className="text-center mb-4">
              <h3 className="text-lg font-medium">
                {currentStepData.name}
              </h3>
              <p className="text-gray-600">
                {currentStepData.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <AnimatePresence mode="wait">
                {currentStepData.options.map((option) => (
                  <motion.div
                    key={option.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <Button
                      variant="outline"
                      className={`h-24 w-full flex flex-col items-center justify-center gap-2 ${
                        making ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      onClick={() => !making && addIngredient(option.name, option.sound)}
                      disabled={making}
                    >
                      {option.icon}
                      {option.name}
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-lg">Your masterpiece is ready!</p>
            <Button 
              className="w-full" 
              onClick={() => onComplete(ingredients.join(" + "))}
            >
              Serve Drink
            </Button>
          </div>
        )}

        <Button 
          variant="ghost" 
          className="w-full"
          onClick={onCancel}
        >
          Cancel
        </Button>
      </motion.div>
    </motion.div>
  );
}