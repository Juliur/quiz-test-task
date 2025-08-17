"use client";
import { useUserLocation } from "./hooks/useUserLocation";
import Loader from "../../common/loader/loader";
import { AnswerOption } from "../../common/answerOption";
import { useState } from "react";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import Question from "@/components/common/question/question";

const Country = () => {
  const { userCountry } = useUserLocation();
  const { currentStep, setAnswerAndNext } = useQuiz();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    if (currentStep) {
      setAnswerAndNext(currentStep.questionId, value);
    }
  };
  console.log(userCountry);
  if (!userCountry) return <Loader />;

  return (
    <>
      <Question text={`Are you from ${userCountry}?`} />
      {currentStep?.options?.map(({ value, label, dynamicLabel }) => (
        <AnswerOption
          key={value}
          label={dynamicLabel ? `${label} ${userCountry}` : label}
          isSelected={selected === value}
          onSelect={() => handleSelect(value)}
        />
      ))}
    </>
  );
};

export default Country;
