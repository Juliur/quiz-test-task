import { useRouter } from "next/navigation";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  CURRENT_QUESTION_ID,
  QUIZ_ANSWERS_KEY,
  USER_COUNTRY,
} from "@/constants";
import { QuizAnswer, QuizAnswers, QuizStepConfig, StepId } from "../../types";

export function useQuizNavigation(quizConfig: QuizStepConfig[]) {
  const router = useRouter();
  const [answers, setAnswers] = useLocalStorage<QuizAnswers>(
    QUIZ_ANSWERS_KEY,
    {}
  );

  const [currentStepId, setCurrentStepId] = useLocalStorage<StepId>(
    CURRENT_QUESTION_ID,
    quizConfig[0]?.questionId || ""
  );

  const setAnswerAndNext = (id: StepId, value: QuizAnswer) => {
    const updatedAnswers = {
      ...answers,
      [id]: value,
    };
    setAnswers(updatedAnswers);
    goToNextStep(updatedAnswers);
  };

  const currentStep = quizConfig.find(
    (step) => step.questionId === currentStepId
  );

  const goToNextStep = (answers: QuizAnswers) => {
    if (!currentStep) return;

    const answer = answers[currentStep.questionId];

    let nextPageId;
    const next = currentStep.next;

    if (answer != null && next) {
      nextPageId = next[answer as keyof typeof next] || next.default;
    }

    if (nextPageId) {
      setTimeout(() => router.push(`/quiz/${nextPageId}`), 800); // small delay simulation
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStepId(quizConfig[0]?.questionId || "");
    localStorage.removeItem(USER_COUNTRY);
  };

  return {
    answers,
    setAnswers,
    currentStepId,
    setCurrentStepId,
    currentStep,
    setAnswerAndNext,
    resetQuiz,
  };
}
