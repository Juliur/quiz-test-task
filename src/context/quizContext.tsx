"use client";

import { createContext, useContext } from "react";
import { IQuizContext, IQuizProvider, QuizStepConfig } from "./types";
import { useQuizProgress } from "./hooks/useQuizProgress";
import { useQuizNavigation } from "./hooks/useQuizNavigation";

const QuizContext = createContext<IQuizContext | undefined>(undefined);

export function QuizProvider({ children, quizConfig }: IQuizProvider) {
  const {
    answers,
    currentStepId,
    setCurrentStepId,
    currentStep,
    setAnswerAndNext,
    resetQuiz,
  } = useQuizNavigation(quizConfig);

  const { progressPercent } = useQuizProgress(
    quizConfig,
    currentStepId,
    currentStep
  );

  return (
    <QuizContext.Provider
      value={{
        quizConfig,
        answers,
        currentStep,
        setAnswerAndNext,
        currentStepId,
        setCurrentStepId,
        progressPercent,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used within QuizProvider");
  return context;
}
