"use client";
import { useGeo } from "./hooks/useGeo";
import Loader from "../../common/loader/loader";
import { AnswerOption } from "../../common/answerOption";
import { useEffect, useState } from "react";
import { useQuiz } from "@/context/quizContext";
import { StepId } from "@/context/types";
import css from "./styles.module.scss";

const Country = () => {
  const { userCountry } = useGeo();
  const { setAnswer, goToNextStep } = useQuiz();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected !== null) {
      setAnswer(StepId.COUNTRY, selected);
      goToNextStep();
    }
  }, [selected]);

  if (!userCountry) return <Loader />;

  return (
    <>
      <h2 className={css.title}>Are you from {userCountry}?</h2>
      <>
        <AnswerOption
          label={`Yes, I'm from ${userCountry}`}
          isSelected={selected === "yes"}
          onSelect={() => setSelected("yes")}
        />
        <AnswerOption
          label="No, I'm from another country"
          isSelected={selected === "no"}
          onSelect={() => setSelected("no")}
        />
      </>
    </>
  );
};

export default Country;
