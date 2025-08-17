"use client";
import { QuizQuestion } from "@/components/common/question";
import { useQuiz } from "@/contexts/quizContext/quizContext";

const TheEnd = () => {
  const { setAnswerAndNext: setAnswer } = useQuiz();

  return (
    <>
      <QuizQuestion text="Well then let’s try next time" emojiCode={0x1f44b} />
    </>
  );
};

export default TheEnd;
