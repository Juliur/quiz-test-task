"use client";
import { quizConfig } from "@/config/quizConfig";
import { useQuiz } from "@/context/quizContext";
import { use, useEffect } from "react";

export default function QuizStepPage({
  params,
}: {
  params: Promise<{ stepId: string }>;
}) {
  const { stepId } = use(params);
  const step = quizConfig.find((q) => q.questionId === stepId);

  const { setCurrentStepId } = useQuiz();

  useEffect(() => {
    if (!step) return;

    setCurrentStepId(step?.questionId);
  }, [step?.questionId, setCurrentStepId]);

  if (!step) return <div>Step not found</div>;

  const StepComponent = step.component;
  return <StepComponent />;
}
