import { Target } from "lucide-react";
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
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Target className="w-10 h-10 text-primary" />
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
        Get ready to start the{" "}
        <span className="text-primary">ADHD Test</span>!
      </h1>

      <ul className="text-left w-full max-w-md space-y-4 mb-10">
        <li className="flex items-start gap-3">
          <span className="text-primary font-bold text-lg mt-0.5">✓</span>
          <span className="text-base text-foreground">
            You will get 20 questions reflecting on your focus, impulsivity, and daily habits.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-primary font-bold text-lg mt-0.5">✓</span>
          <span className="text-base text-foreground">
            Choose the answer that best represents your attention style.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-primary font-bold text-lg mt-0.5">✓</span>
          <span className="text-base text-foreground">
            There are no right or wrong answers — just be honest.
          </span>
        </li>
      </ul>
      
      <Button 
        size="lg" 
        className="w-full sm:w-auto min-w-[240px] rounded-xl text-lg h-14" 
        onClick={onStart}
        data-testid="button-start"
      >
        Start Test
      </Button>
    </motion.div>
  );
}
