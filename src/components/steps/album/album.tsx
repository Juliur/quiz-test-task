"use client";
import { useState } from "react";
import { AnswerOption } from "@/components/common/answerOption";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import { Loader } from "@/components/common/loader";
import Question from "@/components/common/question/question";

const Album = () => {
  const { setAnswerAndNext, currentStep } = useQuiz();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    if (currentStep) {
      setAnswerAndNext(currentStep.questionId, value);
    }
  };

  if (!currentStep) return <Loader />;

  return (
    <>
      <Question text="Ready to create your first photo album?" />
      {currentStep?.options?.map(({ value, label }) => (
        <AnswerOption
          key={value}
          label={label}
          isSelected={selected === value}
          onSelect={() => handleSelect(value)}
        />
      ))}
    </>
  );
};

export default Album;
