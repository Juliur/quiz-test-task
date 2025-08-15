"use client";
import {
  CURRENT_QUESTION_ID,
  QUIZ_ANSWERS_KEY,
  USER_COUNTRY,
} from "@/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { createContext, useContext, useMemo } from "react";
import {
  IQuizContext,
  IQuizProvider,
  QuizAnswer,
  QuizAnswers,
  StepId,
} from "./types";

const QuizContext = createContext<IQuizContext | undefined>(undefined);

export function QuizProvider({ children, quizConfig }: IQuizProvider) {
  const [answers, setAnswers] = useLocalStorage<QuizAnswers>(
    QUIZ_ANSWERS_KEY,
    {}
  );

  const [currentStepId, setCurrentStepId] = useLocalStorage<StepId>(
    CURRENT_QUESTION_ID,
    quizConfig[0]?.questionId || ""
  );

  const setAnswer = (id: StepId, value: QuizAnswer) => {
    const updatedAnswers = {
      ...answers,
      [id]: value,
    };
    setAnswers(updatedAnswers);
  };

  const getAnswer = (id: StepId) => answers[id];

  const currentStep = quizConfig.find(
    (step) => step.questionId === currentStepId
  );

  const goToNextStep = () => {
    if (!currentStep) return;

    const answer = getAnswer(currentStep.questionId);
    const next =
      typeof currentStep.next === "function"
        ? currentStep.next(answer)
        : currentStep.next;

    if (next) {
      setCurrentStepId(next);
    }
  };

  const totalSteps = quizConfig.length;
  const completedSteps = Object.keys(answers).length;
  const progressPercent = Math.floor((completedSteps / totalSteps) * 100);

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStepId(quizConfig[0]?.questionId || "");
    localStorage.removeItem(USER_COUNTRY);
  };

  return (
    <QuizContext.Provider
      value={{
        quizConfig,
        answers,
        setAnswer,
        getAnswer,
        currentStepId,
        setCurrentStepId,
        goToNextStep,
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
