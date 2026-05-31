import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { questions } from "@/lib/questions";

interface QuestionPageProps {
  questionIndex: number;
  onAnswer: (score: number) => void;
}

const ANSWER_OPTIONS = [
  { label: "Strongly Agree", score: 4, bgClass: "bg-[#8FBE8F] active:bg-[#7EAD7E] text-[#1A2E1A]" },
  { label: "Agree", score: 3, bgClass: "bg-[#C8E6C8] active:bg-[#B7D5B7] text-[#1A2E1A]" },
  { label: "Neutral", score: 2, bgClass: "bg-[#F5F0C0] active:bg-[#E4DFB0] text-[#4A4510]" },
  { label: "Disagree", score: 1, bgClass: "bg-[#F5C8C8] active:bg-[#E4B7B7] text-[#4A1010]" },
  { label: "Strongly Disagree", score: 0, bgClass: "bg-[#E8A0A0] active:bg-[#D78F8F] text-[#4A1010]" },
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
    }, 400);
  };

  return (
    <motion.div 
      key={questionIndex}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex flex-col w-full overflow-y-auto"
    >
      <div className="flex flex-col w-full max-w-xl mx-auto px-5 pt-8 pb-4">
        <div className="text-center mb-6">
          <p className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
            Question {questionIndex + 1} of 20
          </p>
          <h2 className="text-lg md:text-xl font-medium text-foreground leading-relaxed">
            {question.text}
          </h2>
        </div>

        <div className="flex flex-col gap-3 pb-4">
          {ANSWER_OPTIONS.map((option) => (
            <button
              key={option.score}
              onClick={() => handleSelect(option.score)}
              disabled={selectedScore !== null}
              className={cn(
                "w-full py-4 px-5 rounded-xl text-base font-medium transition-all duration-200",
                option.bgClass,
                selectedScore === option.score ? "scale-[0.97] ring-2 ring-primary ring-offset-2" : "",
                selectedScore !== null && selectedScore !== option.score ? "opacity-50" : ""
              )}
              data-testid={`answer-${option.score}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
