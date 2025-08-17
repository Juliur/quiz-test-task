"use client";
import { useEffect, useState } from "react";
import css from "./styles.module.scss";
import { AnswerOption } from "@/components/common/answerOption";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import { Loader } from "@/components/common/loader";

const Album = () => {
  const { setAnswerAndNext, currentStep } = useQuiz();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected !== null && currentStep) {
      setAnswerAndNext(currentStep.questionId, selected);
    }
  }, [selected]);

  if (!currentStep) return <Loader />;

  return (
    <>
      <h2 className={css.title}>Ready to create your first photo album?</h2>
      {currentStep?.options?.map(({ value, label }) => (
        <AnswerOption
          key={value}
          label={label}
          isSelected={selected === value}
          onSelect={() => setSelected(value)}
        />
      ))}
    </>
  );
};

export default Album;
