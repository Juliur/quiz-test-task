"use client";

import Image from "next/image";
import { QuizQuestion } from "@/components/common/question";
import css from "./styles.module.scss";
import { StepId } from "@/contexts/types";
import { useQuiz } from "@/contexts/quizContext/quizContext";

const Preview = () => {
  const { answers } = useQuiz();

  const uploadedImage = answers[StepId.UPLOAD] as string;

  return (
    <>
      <QuizQuestion text="Image uploaded successfully" emojiCode={0x1f389} />

      {uploadedImage && (
        <div className={css["preview__wrapper"]}>
          <Image
            className={css.preview}
            src={uploadedImage}
            alt="uploaded"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
    </>
  );
};

export default Preview;
