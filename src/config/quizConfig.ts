import Country from "@/components/questions/country/country";
import { QuizStepConfig, StepId } from "@/context/types";

export const quizConfig: QuizStepConfig[] = [
  {
    questionId: StepId.COUNTRY,
    component: Country,
    next: StepId.ALBUM,
  },
];
