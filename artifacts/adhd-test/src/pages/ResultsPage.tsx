import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { calculateScore, Answers } from "@/lib/scoring";
import { useToast } from "@/hooks/use-toast";

interface ResultsPageProps {
  answers: Answers;
  onReset: () => void;
}

function getRiskColor(riskLevel: string) {
  switch (riskLevel) {
    case "Low": return "text-green-600 bg-green-50 border-green-200";
    case "Mild": return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "Moderate": return "text-amber-500 bg-amber-50 border-amber-200";
    case "High": return "text-orange-500 bg-orange-50 border-orange-200";
    case "Very High": return "text-red-500 bg-red-50 border-red-200";
    default: return "text-gray-500 bg-gray-50 border-gray-200";
  }
}

function getInterpretation(riskLevel: string) {
  switch (riskLevel) {
    case "Low": return "Your responses are not strongly consistent with adult ADHD. Everyone experiences occasional inattention or restlessness — your patterns fall within typical ranges.";
    case "Mild": return "Your responses show some ADHD-consistent patterns, though they may also reflect stress, sleep disruption, or other temporary factors.";
    case "Moderate": return "Your symptom profile shows meaningful patterns consistent with adult ADHD across several areas. Consider scheduling an evaluation with a healthcare professional who specializes in adult ADHD.";
    case "High": return "Your responses indicate strong ADHD-consistent patterns across multiple life domains. Many adults discover they have ADHD later in life — a professional assessment can open the door to strategies and support that make a real difference.";
    case "Very High": return "Your responses indicate significant ADHD-consistent symptoms that appear to impact multiple areas of your life. A professional ADHD evaluation is strongly encouraged.";
    default: return "";
  }
}

export function ResultsPage({ answers, onReset }: ResultsPageProps) {
  const { toast } = useToast();
  const results = calculateScore(answers);
  const colorClasses = getRiskColor(results.riskLevel);

  const handleComingSoon = () => {
    toast({
      title: "Feature coming soon",
      description: "This feature is not yet available in the MVP.",
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 flex flex-col items-center p-6 max-w-2xl mx-auto w-full pb-20"
    >
      <h1 className="text-3xl font-bold text-foreground mb-8">
        Your ADHD Screening Result
      </h1>

      <div className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center mb-6 shadow-sm ${colorClasses}`}>
        <span className="text-5xl font-bold tracking-tighter">
          {results.composite}
        </span>
      </div>

      <h2 className={`text-2xl font-bold mb-2 ${colorClasses.split(' ')[0]}`}>
        {results.riskLevel} Risk
      </h2>

      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm font-medium">
          Part A Screener: {results.partAScreen === "positive" ? "Positive screen" : "Negative screen"}
        </span>
      </div>

      <p className="text-lg text-center text-foreground leading-relaxed mb-10 max-w-xl">
        {getInterpretation(results.riskLevel)}
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="p-4 bg-card border rounded-xl shadow-sm text-center">
          <p className="text-sm text-muted-foreground mb-1">Part A: Screener</p>
          <p className="text-xl font-bold">{results.partAPositiveCount} of 6</p>
          <p className="text-xs text-muted-foreground mt-1">positive indicators</p>
        </div>
        <div className="p-4 bg-card border rounded-xl shadow-sm text-center">
          <p className="text-sm text-muted-foreground mb-1">Part B: Symptoms</p>
          <p className="text-xl font-bold">{results.partBSum} / 32</p>
          <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${(results.partBSum / 32) * 100}%` }} />
          </div>
        </div>
        <div className="p-4 bg-card border rounded-xl shadow-sm text-center">
          <p className="text-sm text-muted-foreground mb-1">Part C: Impact</p>
          <p className="text-xl font-bold">{results.partCAverage.toFixed(1)} / 4.0</p>
          <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${(results.partCAverage / 4) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-3 mb-10">
        <Button 
          size="lg" 
          className="w-full rounded-xl text-lg h-14" 
          onClick={handleComingSoon}
        >
          View Full Profile
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full rounded-xl text-lg h-14" 
          onClick={onReset}
        >
          Retake Test
        </Button>
        <Button 
          variant="link" 
          className="w-full text-muted-foreground hover:text-foreground" 
          onClick={handleComingSoon}
        >
          Explore Other Tests
        </Button>
      </div>

      <div className="text-xs text-muted-foreground text-center max-w-lg p-4 bg-muted/50 rounded-lg">
        ⚠ Important: This screening tool is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Only a licensed healthcare professional can diagnose ADHD.
      </div>
    </motion.div>
  );
}
