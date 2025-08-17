import { QuizStepConfig, StepId } from "../../types";

interface IQuizProgress {
  quizConfig: QuizStepConfig[];
  currentStepId: StepId;
  currentStep: QuizStepConfig | undefined;
}

export const useQuizProgress = (
  quizConfig: QuizStepConfig[],
  currentStepId: StepId,
  currentStep: QuizStepConfig | undefined
) => {
  // calculates default user's path (longest)
  const getDefaultLinearPath = (): StepId[] => {
    const path: StepId[] = [];

    let currentId: StepId | undefined = quizConfig[0]?.questionId;

    while (currentId) {
      path.push(currentId);
      const step = quizConfig.find((s) => s.questionId === currentId);
      if (!step || !step.next) break;

      const next = step.next;

      if (typeof next === "string") {
        currentId = next;
      } else if (typeof next === "object") {
        //if isDefault=true - we are on the longest branch
        const optionValue = step.options?.find((opt) => opt.isDefault)?.value;
        if (!optionValue) break;
        currentId = next[optionValue as keyof typeof next];
      }
    }

    return path;
  };

  const defaultPath = getDefaultLinearPath();
  console.log("defaultPath", defaultPath);

  const currentStepIndex = defaultPath.findIndex((id) => id === currentStepId);
  const stepsBefore = currentStepIndex === -1 ? 0 : currentStepIndex;
  const isLastStep = currentStepIndex === defaultPath.length - 1;
  const isFinalStep = currentStep?.isFinal;
  const quizEnded = isLastStep || isFinalStep;
  const progressPercent = quizEnded
    ? 100
    : Math.floor((stepsBefore / (defaultPath.length - 1)) * 100);

  return { progressPercent };
};
