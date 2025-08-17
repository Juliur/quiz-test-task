import { QuizStepConfig, StepId } from "../../types";

export const useQuizProgress = (
  quizConfig: QuizStepConfig[],
  currentStepId: StepId,
  currentStep: QuizStepConfig | undefined
) => {
  // calculates default user's path (longest)
  const getDefaultLinearPath = (): StepId[] => {
    const path: StepId[] = [];
    let stepId = quizConfig[0].questionId;

    while (stepId) {
      path.push(stepId);
      const step = quizConfig.find((s) => s.questionId === stepId);
      if (!step || !step.next) break;

      const next = step.next;
      const defaultNextStepId = next.default;
      if (!defaultNextStepId) break;
      stepId = defaultNextStepId;
    }

    return path;
  };

  const defaultPath = getDefaultLinearPath();
  const currentStepIndex = defaultPath.findIndex((id) => id === currentStepId);
  const isFinalStep = !currentStep?.next;
  const progressPercent = isFinalStep
    ? 100
    : Math.floor((currentStepIndex / (defaultPath.length - 1)) * 100);

  return { progressPercent };
};
