import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface InterstitialPageProps {
  step: 1 | 2;
  onContinue: () => void;
}

function Illustration({ step }: { step: 1 | 2 }) {
  if (step === 1) {
    return (
      <svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-8">
        <circle cx="100" cy="90" r="40" fill="#e0f2f0" stroke="#2D7D6F" strokeWidth="2"/>
        <circle cx="100" cy="90" r="24" fill="#2D7D6F" opacity="0.2"/>
        <path d="M100 66 Q100 50 88 44" stroke="#2D7D6F" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="85" cy="40" r="8" fill="#e0f2f0" stroke="#2D7D6F" strokeWidth="1.5"/>
        <text x="81" y="44" fontSize="9" fill="#2D7D6F" fontWeight="bold">!</text>
        <path d="M100 66 Q112 50 122 46" stroke="#2D7D6F" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="126" cy="42" r="8" fill="#e0f2f0" stroke="#2D7D6F" strokeWidth="1.5"/>
        <text x="122" y="46" fontSize="9" fill="#2D7D6F" fontWeight="bold">?</text>
        <path d="M100 66 Q100 48 100 38" stroke="#2D7D6F" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="100" cy="30" r="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5"/>
        <text x="96.5" y="34" fontSize="10" fill="#ca8a04">💡</text>
        <circle cx="80" cy="90" r="4" fill="#2D7D6F" opacity="0.5"/>
        <circle cx="100" cy="90" r="4" fill="#2D7D6F"/>
        <circle cx="120" cy="90" r="4" fill="#2D7D6F" opacity="0.5"/>
        <rect x="60" y="110" width="80" height="8" rx="4" fill="#2D7D6F" opacity="0.15"/>
        <rect x="75" y="122" width="50" height="8" rx="4" fill="#2D7D6F" opacity="0.1"/>
      </svg>
    );
  }
  return (
    <svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-8">
      <rect x="70" y="110" width="60" height="30" rx="6" fill="#e0f2f0" stroke="#2D7D6F" strokeWidth="1.5"/>
      <rect x="85" y="100" width="30" height="14" rx="4" fill="#2D7D6F" opacity="0.3"/>
      <circle cx="100" cy="75" r="22" fill="#2D7D6F" opacity="0.15" stroke="#2D7D6F" strokeWidth="1.5"/>
      <path d="M90 75 l7 7 l13-14" stroke="#2D7D6F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="55" cy="55" r="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5"/>
      <text x="48" y="61" fontSize="14">📋</text>
      <circle cx="145" cy="55" r="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5"/>
      <text x="138" y="61" fontSize="14">🎯</text>
      <circle cx="48" cy="100" r="12" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5"/>
      <text x="42" y="105" fontSize="12">⚡</text>
      <circle cx="152" cy="100" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
      <text x="146" y="105" fontSize="12">✨</text>
      <line x1="69" y1="62" x2="82" y2="70" stroke="#2D7D6F" strokeWidth="1" strokeDasharray="3 2" opacity="0.5"/>
      <line x1="131" y1="62" x2="118" y2="70" stroke="#2D7D6F" strokeWidth="1" strokeDasharray="3 2" opacity="0.5"/>
      <line x1="60" y1="89" x2="82" y2="80" stroke="#2D7D6F" strokeWidth="1" strokeDasharray="3 2" opacity="0.5"/>
      <line x1="140" y1="89" x2="118" y2="80" stroke="#2D7D6F" strokeWidth="1" strokeDasharray="3 2" opacity="0.5"/>
    </svg>
  );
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
      <Illustration step={step} />

      <h2 className="text-2xl font-bold text-foreground mb-4">
        {isStep1
          ? "Your Mind Has Its Own Rhythm"
          : "Focus Begins With Understanding"
        }
      </h2>

      <p className="text-lg text-muted-foreground mb-10">
        {isStep1 
          ? "Attention isn't one-size-fits-all. Some minds are wired to seek stimulation and shift focus rapidly — and that can be a strength in the right context."
          : "Every question you answer helps you better recognize how your mind naturally works — and that's the first step to harnessing your strengths."
        }
      </p>

      <Button 
        size="lg" 
        className="w-full rounded-xl text-lg h-14" 
        onClick={onContinue}
        data-testid="button-continue"
      >
        Continue
      </Button>
    </motion.div>
  );
}
