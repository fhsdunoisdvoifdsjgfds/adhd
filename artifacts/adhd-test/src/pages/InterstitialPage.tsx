import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface InterstitialPageProps {
  step: 1 | 2;
  onContinue: () => void;
}

export function InterstitialPage({ step, onContinue }: InterstitialPageProps) {
  const isStep1 = step === 1;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col items-center justify-center p-6 max-w-md mx-auto text-center"
    >
      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
        Section {step} of 3 complete
      </p>

      <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-8">
        <Brain className="w-12 h-12 text-blue-500" />
      </div>

      <h2 className="text-2xl font-bold text-foreground mb-4">
        {isStep1 ? "Attention patterns captured" : "Almost done — 6 questions left"}
      </h2>

      <p className="text-lg text-muted-foreground mb-10">
        {isStep1 
          ? "Next up: questions about physical restlessness, energy levels, and impulse control."
          : "The final section looks at how these patterns show up in real life — work, relationships, daily routines, and emotional responses."
        }
      </p>

      <Button 
        size="lg" 
        className="w-full rounded-xl text-lg h-14" 
        onClick={onContinue}
        data-testid="button-continue"
      >
        {isStep1 ? "Continue" : "Finish the Screening"}
      </Button>
    </motion.div>
  );
}
