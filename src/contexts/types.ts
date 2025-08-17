import { ReactNode } from "react";

export enum StepId {
  COUNTRY = "country",
  ALBUM = "album",
  UPLOAD = "upload",
  PREVIEW = "preview",
  END = "end",
}

export type QuizAnswer = unknown;

export type QuizStepConfig = {
  questionId: StepId;
  component: React.ComponentType;
  options?: QuizOption[];
  next?: Record<string, StepId>;
  isFinal?: boolean;
};

export interface QuizOption {
  value: string;
  label: string;
  dynamicLabel?: boolean;
}

export type QuizAnswers = Partial<Record<StepId, unknown>>;

export interface IQuizContext {
  quizConfig: QuizStepConfig[];
  currentStep: QuizStepConfig | undefined;

  answers: Partial<Record<StepId, QuizAnswer>>;
  setAnswerAndNext: (id: StepId, value: QuizAnswer) => void;

  currentStepId: StepId;
  setCurrentStepId: (id: StepId) => void;

  progressPercent: number;

  resetQuiz: () => void;
}

export interface IQuizProvider {
  children: ReactNode;
  quizConfig: QuizStepConfig[];
}
