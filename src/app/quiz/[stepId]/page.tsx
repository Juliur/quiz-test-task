"use client";
import { quizConfig } from "@/config/quizConfig";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { use, useEffect } from "react";

export default function QuizStepPage({
  params,
}: {
  params: Promise<{ stepId: string }>;
}) {
  const { stepId } = use(params);
  const step = quizConfig.find((q) => q.questionId === stepId);

  const { setCurrentStepId } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!step) {
      router.replace("/quiz");
      return;
    }
    setCurrentStepId(step.questionId);
  }, [step, router, setCurrentStepId]);

  if (!step) return null;

  const StepComponent = step.component;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15 }}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <StepComponent />
    </motion.div>
  );
}
