import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Header } from "@/components/Header";
import { ProgressBar } from "@/components/ProgressBar";
import { Pagination } from "@/components/Pagination";

import { WelcomePage } from "@/pages/WelcomePage";
import { QuestionPage } from "@/pages/QuestionPage";
import { InterstitialPage } from "@/pages/InterstitialPage";
import { ProcessingPage } from "@/pages/ProcessingPage";
import { ResultsPage } from "@/pages/ResultsPage";

import { Answers } from "@/lib/scoring";

type Screen = 
  | "welcome" 
  | `question-${number}` 
  | "interstitial-1" 
  | "interstitial-2" 
  | "processing" 
  | "results";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [answers, setAnswers] = useState<Answers>({});

  const handleReset = () => {
    setAnswers({});
    setCurrentScreen("welcome");
  };

  const handleStart = () => {
    setCurrentScreen("question-0");
  };

  const handleAnswer = (questionIndex: number, score: number) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: score }));
    
    // Determine next screen
    if (questionIndex === 7) {
      setCurrentScreen("interstitial-1");
    } else if (questionIndex === 13) {
      setCurrentScreen("interstitial-2");
    } else if (questionIndex === 19) {
      setCurrentScreen("processing");
    } else {
      setCurrentScreen(`question-${questionIndex + 1}` as Screen);
    }
  };

  const handleInterstitialContinue = (step: 1 | 2) => {
    if (step === 1) setCurrentScreen("question-8");
    if (step === 2) setCurrentScreen("question-14");
  };

  const handleProcessingComplete = () => {
    setCurrentScreen("results");
  };

  const isQuestionScreen = currentScreen.startsWith("question-");
  const questionIndex = isQuestionScreen ? parseInt(currentScreen.split("-")[1]) : 0;
  const progress = isQuestionScreen ? ((questionIndex + 1) / 20) * 100 : 0;

  return (
    <TooltipProvider>
      <div className="min-h-[100dvh] w-full flex flex-col bg-background text-foreground font-sans selection:bg-primary/20 overflow-x-hidden" style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <Header onClose={handleReset} />
        {isQuestionScreen && <ProgressBar progress={progress} />}
        
        <main className="flex-1 flex flex-col relative w-full h-full">
          <AnimatePresence mode="wait">
            {currentScreen === "welcome" && (
              <WelcomePage key="welcome" onStart={handleStart} />
            )}
            
            {isQuestionScreen && (
              <QuestionPage 
                key={`q-${questionIndex}`} 
                questionIndex={questionIndex} 
                onAnswer={(score) => handleAnswer(questionIndex, score)} 
              />
            )}

            {currentScreen === "interstitial-1" && (
              <InterstitialPage key="i1" step={1} onContinue={() => handleInterstitialContinue(1)} />
            )}

            {currentScreen === "interstitial-2" && (
              <InterstitialPage key="i2" step={2} onContinue={() => handleInterstitialContinue(2)} />
            )}

            {currentScreen === "processing" && (
              <ProcessingPage key="processing" onComplete={handleProcessingComplete} />
            )}

            {currentScreen === "results" && (
              <ResultsPage key="results" answers={answers} onReset={handleReset} />
            )}
          </AnimatePresence>
        </main>

        {isQuestionScreen && (
          <div className="w-full bg-background/80 backdrop-blur-sm border-t pb-[env(safe-area-inset-bottom)]">
            <Pagination total={20} current={questionIndex} answered={answers} />
          </div>
        )}
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
