"use client";

import Image from "next/image";
import { QuizQuestion } from "@/components/common/question";
import css from "./styles.module.scss";
import { StepId } from "@/contexts/types";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import { useIndexedDB } from "@/hooks/useIndexedDB";
import { useEffect, useState } from "react";
import { QUIZ_INDEXED_DB_NAME, QUIZ_STORE_NAME } from "@/constants";
import { Loader } from "@/components/common/loader";

const Preview = () => {
  const { answers } = useQuiz();
  const { getItem, isReady } = useIndexedDB(
    QUIZ_INDEXED_DB_NAME,
    QUIZ_STORE_NAME
  );
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    console.log(isReady);
    if (!isReady) return;
    const loadImage = async () => {
      const key = answers[StepId.UPLOAD] as string;
      const base64 = await getItem(key);
      setImageSrc(base64);
    };
    loadImage();
  }, [isReady]);

  if (!isReady || !imageSrc) return <Loader />;

  return (
    <>
      <QuizQuestion text="Image uploaded successfully" emojiCode={0x1f389} />

      {imageSrc && (
        <div className={css["preview__wrapper"]}>
          <Image
            className={css.preview}
            src={imageSrc}
            alt="uploaded"
            fill
            sizes="(max-width: 768px) 350px, (max-width: 1920px) 450px, 528px"
          />
        </div>
      )}
    </>
  );
};

export default Preview;
