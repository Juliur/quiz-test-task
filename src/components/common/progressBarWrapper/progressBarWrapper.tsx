"use client";

import { useQuiz } from "@/contexts/quizContext/quizContext";
import { ProgressBar } from "../progressBar";
import css from "./styles.module.scss";
import { Loader } from "../loader";

const ProgressBarWrapper = ({ children }: { children: React.ReactNode }) => {
  const { progressPercent, currentStep } = useQuiz();

  if (!currentStep) return <Loader />;

  return (
    <div className={css["progress-wrapper"]}>
      <ProgressBar
        percent={progressPercent}
        className={css["progress-wrapper__top"]}
      />
      <div className={css["progress-wrapper__content"]}>{children}</div>
    </div>
  );
};

export default ProgressBarWrapper;
