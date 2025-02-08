import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Howl } from "howler";
import { Coffee, Milk, IceCream, DropletsIcon } from "lucide-react";

// ASMR sound effects
const pourSound = new Howl({
  src: ["/sounds/pour.mp3"],
  volume: 0.5,
});

const steamSound = new Howl({
  src: ["/sounds/steam.mp3"],
  volume: 0.3,
});

interface DrinkMakerProps {
  onComplete: (drink: string) => void;
  onCancel: () => void;
}

export function DrinkMaker({ onComplete, onCancel }: DrinkMakerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [ingredients, setIngredients] = useState<string[]>([]);

  const addIngredient = (ingredient: string, sound: Howl) => {
    sound.play();
    setIngredients([...ingredients, ingredient]);
    setCurrentStep(prev => prev + 1);
  };

  const steps = [
    {
      name: "Base",
      options: [
        { name: "Espresso", icon: <Coffee className="w-5 h-5" /> },
        { name: "Tea", icon: <DropletsIcon className="w-5 h-5" /> }
      ]
    },
    {
      name: "Milk",
      options: [
        { name: "Steamed Milk", icon: <Milk className="w-5 h-5" /> },
        { name: "Cold Milk", icon: <Milk className="w-5 h-5" /> }
      ]
    },
    {
      name: "Topping",
      options: [
        { name: "Ice Cream", icon: <IceCream className="w-5 h-5" /> },
        { name: "None", icon: null }
      ]
    }
  ];

  const currentStepData = steps[currentStep];

  return (
    <motion.div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4"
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
            <div
              key={step.name}
              className={`flex-1 h-2 rounded-full mx-1 ${
                idx < currentStep
                  ? "bg-primary"
                  : idx === currentStep
                  ? "bg-primary/50"
                  : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {currentStep < steps.length ? (
          <>
            <h3 className="text-lg font-medium mb-4">
              Choose {currentStepData.name}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {currentStepData.options.map((option) => (
                <Button
                  key={option.name}
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2"
                  onClick={() => addIngredient(option.name, pourSound)}
                >
                  {option.icon}
                  {option.name}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-lg">Your drink is ready!</p>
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
