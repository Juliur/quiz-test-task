"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const QuizRoot = () => {
  const router = useRouter();

  useEffect(() => {
    router.push("/quiz/");
  }, [router]);

  return null;
};

export default QuizRoot;
