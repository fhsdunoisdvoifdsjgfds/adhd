import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { questions } from "@/lib/questions";

interface QuestionPageProps {
  questionIndex: number;
  onAnswer: (score: number) => void;
}

const ANSWER_OPTIONS = [
  { label: "Strongly Agree", score: 4, bgClass: "bg-[#8FBE8F] hover:bg-[#7EAD7E] text-[#1A2E1A]" },
  { label: "Agree", score: 3, bgClass: "bg-[#C8E6C8] hover:bg-[#B7D5B7] text-[#1A2E1A]" },
  { label: "Neutral", score: 2, bgClass: "bg-[#F5F0C0] hover:bg-[#E4DFB0] text-[#4A4510]" },
  { label: "Disagree", score: 1, bgClass: "bg-[#F5C8C8] hover:bg-[#E4B7B7] text-[#4A1010]" },
  { label: "Strongly Disagree", score: 0, bgClass: "bg-[#E8A0A0] hover:bg-[#D78F8F] text-[#4A1010]" },
];

export function QuestionPage({ questionIndex, onAnswer }: QuestionPageProps) {
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const question = questions[questionIndex];

  const handleSelect = (score: number) => {
    if (selectedScore !== null) return;
    setSelectedScore(score);
    setTimeout(() => {
      onAnswer(score);
      setSelectedScore(null);
    }, 400); // brief flash
  };

  return (
    <motion.div 
      key={questionIndex}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex flex-col items-center justify-center p-6 max-w-xl mx-auto w-full"
    >
      <div className="w-full text-center mb-8">
        <p className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
          Question {questionIndex + 1} of 20
        </p>
        <h2 className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
          {question.text}
        </h2>
      </div>

      <div className="w-full flex flex-col gap-3">
        {ANSWER_OPTIONS.map((option) => (
          <button
            key={option.score}
            onClick={() => handleSelect(option.score)}
            disabled={selectedScore !== null}
            className={cn(
              "w-full py-4 px-6 rounded-xl text-lg font-medium transition-all duration-200",
              option.bgClass,
              selectedScore === option.score ? "scale-[0.98] ring-2 ring-primary ring-offset-2" : "",
              selectedScore !== null && selectedScore !== option.score ? "opacity-50 grayscale-[0.5]" : ""
            )}
            data-testid={`answer-${option.score}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
