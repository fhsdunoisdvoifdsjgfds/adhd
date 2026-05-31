import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessingPageProps {
  onComplete: () => void;
}

const STEPS = [
  "Scoring attention patterns",
  "Evaluating hyperactivity signals",
  "Measuring life impact",
  "Generating your ADHD profile",
];

export function ProcessingPage({ onComplete }: ProcessingPageProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= STEPS.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeStep >= STEPS.length) {
      setTimeout(() => {
        onComplete();
      }, 500);
    }
  }, [activeStep, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col items-center justify-center p-6 max-w-md mx-auto w-full"
    >
      <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
        Analyzing Your Responses
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        Hang tight while we analyze your answers across attention, hyperactivity, and life impact patterns...
      </p>

      <div className="w-full space-y-4">
        {STEPS.map((step, idx) => {
          const isComplete = activeStep > idx;
          const isCurrent = activeStep === idx;
          
          return (
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border shadow-sm"
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300",
                isComplete ? "bg-primary border-primary text-white scale-100" : 
                isCurrent ? "border-primary/50 text-transparent scale-110 animate-pulse" : 
                "border-muted text-transparent scale-100"
              )}>
                <Check className="w-4 h-4" />
              </div>
              <span className={cn(
                "font-medium transition-colors duration-300",
                isComplete ? "text-foreground" : 
                isCurrent ? "text-foreground" : 
                "text-muted-foreground"
              )}>
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
