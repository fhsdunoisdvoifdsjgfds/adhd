import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface WelcomePageProps {
  onStart: () => void;
}

export function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto text-center"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Brain className="w-8 h-8 text-primary" />
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
        How Strong Are Your ADHD Patterns?
      </h1>
      
      <p className="text-lg text-muted-foreground mb-6">
        This screening evaluates attention, focus, hyperactivity, and impulse control — the core dimensions of adult ADHD.
      </p>
      
      <p className="font-semibold text-foreground mb-8">
        20 questions · 5-7 minutes · No right or wrong answers.
      </p>
      
      <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl mb-8 text-sm text-left">
        <p>
          <span className="font-bold mr-1">⚠ Important:</span>
          This is a screening tool for informational purposes only. It does not provide a medical diagnosis. Only a licensed healthcare professional can diagnose ADHD.
        </p>
      </div>

      <p className="text-sm text-muted-foreground mb-8">
        Answer based on how you've felt and behaved over the past 6 months. Go with your gut — just tap the answer that feels right.
      </p>
      
      <Button 
        size="lg" 
        className="w-full sm:w-auto min-w-[240px] rounded-xl text-lg h-14" 
        onClick={onStart}
        data-testid="button-start"
      >
        Begin Screening
      </Button>
    </motion.div>
  );
}
