"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "../common/loader/loader";
import { CURRENT_QUESTION_ID } from "@/constants";
import { StepId } from "@/context/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { quizConfig } from "@/config/quizConfig";

const QuizRoot = () => {
  const router = useRouter();
  const [hasLoaded, setHasLoaded] = useState(false);

  const [storedStep] = useLocalStorage<StepId>(
    CURRENT_QUESTION_ID,
    quizConfig[0]?.questionId || ""
  );

  useEffect(() => {
    const step = storedStep || StepId.COUNTRY;

    router.push(`/quiz/${step}`);
    setHasLoaded(true);
  }, [router]);

  if (!hasLoaded) return <Loader />;
  return null;
};

export default QuizRoot;
