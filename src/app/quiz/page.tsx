"use client";
import { Loader } from "@/components/common/loader";
import { CURRENT_QUESTION_ID } from "@/constants";
import { StepId } from "@/contexts/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { quizConfig } from "@/config/quizConfig";

const QuizPage = () => {
  const router = useRouter();
  const [hasLoaded, setHasLoaded] = useState(false);

  const [storedStep] = useLocalStorage<StepId>(
    CURRENT_QUESTION_ID,
    quizConfig[0]?.questionId || ""
  );

  useEffect(() => {
    const validSteps = Object.values(StepId);
    const step = validSteps.includes(storedStep as StepId)
      ? (storedStep as StepId)
      : StepId.COUNTRY;

    router.push(`/quiz/${step}`);
    setHasLoaded(true);
  }, [router, storedStep]);

  if (!hasLoaded) return <Loader />;

  return null;
};

export default QuizPage;
