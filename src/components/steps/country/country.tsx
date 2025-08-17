"use client";
import { useUserLocation } from "./hooks/useUserLocation";
import Loader from "../../common/loader/loader";
import { AnswerOption } from "../../common/answerOption";
import { useEffect, useState } from "react";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import css from "./styles.module.scss";

const Country = () => {
  const { userCountry } = useUserLocation();
  const { currentStep, setAnswerAndNext } = useQuiz();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected !== null && currentStep) {
      setAnswerAndNext(currentStep.questionId, selected);
    }
  }, [selected]);

  if (!userCountry) return <Loader />;

  return (
    <>
      <h2 className={css.title}>Are you from {userCountry}?</h2>
      {currentStep?.options?.map(({ value, label, dynamicLabel }) => (
        <AnswerOption
          key={value}
          label={dynamicLabel ? `${label} ${userCountry}` : label}
          isSelected={selected === value}
          onSelect={() => setSelected(value)}
        />
      ))}
    </>
  );
};

export default Country;
