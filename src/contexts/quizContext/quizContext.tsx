"use client";

import { createContext, useContext } from "react";
import { useQuizNavigation } from "./hooks/useQuizNavigation";
import { useQuizProgress } from "./hooks/useQuizProgress";
import { IQuizContext, IQuizProvider } from "../types";

const QuizContext = createContext<IQuizContext | undefined>(undefined);

export function QuizProvider({ children, quizConfig }: IQuizProvider) {
  const {
    answers,
    currentStepId,
    setCurrentStepId,
    currentStep,
    setAnswerAndNext,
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
