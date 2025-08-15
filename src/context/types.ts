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
  next?: StepId | ((answer: QuizAnswer) => StepId | null);
};

export type QuizAnswers = Partial<Record<StepId, unknown>>;

export interface IQuizContext {
  quizConfig: QuizStepConfig[];

  answers: Partial<Record<StepId, QuizAnswer>>;
  setAnswer: (id: StepId, value: QuizAnswer) => void;
  getAnswer: (id: StepId) => QuizAnswer | undefined;

  currentStepId: StepId;
  setCurrentStepId: (id: StepId) => void;

  goToNextStep: () => void;

  progressPercent: number;

  resetQuiz: () => void;
}

export interface IQuizProvider {
  children: ReactNode;
  quizConfig: QuizStepConfig[];
}
