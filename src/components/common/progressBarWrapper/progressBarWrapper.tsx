"use client";

import { useQuiz } from "@/context/quizContext";
import { ProgressBar } from "../progressBar";
import css from "./styles.module.scss";

const ProgressBarWrapper = ({ children }: { children: React.ReactNode }) => {
  const { progressPercent } = useQuiz();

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
