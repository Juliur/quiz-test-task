"use client";
import { useCallback, useEffect, useState } from "react";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import DragNDrop from "@/components/common/dragNDrop/dragNDrop";
import { QuizQuestion } from "@/components/common/question";

import { getBase64 } from "@/utils";
import { useIndexedDB } from "@/hooks/useIndexedDB";
import { QUIZ_INDEXED_DB_NAME, QUIZ_STORE_NAME } from "@/constants";

const Upload = () => {
  const { setAnswerAndNext, currentStep } = useQuiz();
  const [image, setImage] = useState<File | undefined>(undefined);
  const { setItem, isReady } = useIndexedDB(
    QUIZ_INDEXED_DB_NAME,
    QUIZ_STORE_NAME
  );

  const handleImageUploaded = useCallback(
    async (image: File) => {
      console.log("handleImageUploaded", isReady, currentStep, image);
      if (!isReady || !currentStep || !image) return;

      try {
        const base64Image = (await getBase64(image)) as string;
        const imageKey = `${currentStep.questionId}-${Date.now()}`;
        await setItem(imageKey, base64Image);

        setAnswerAndNext(currentStep.questionId, imageKey);
      } catch (err) {
        console.error("Error saving image:", err);
      }

      setImage(image);
    },
    [isReady, currentStep]
  );

  return (
    <>
      <QuizQuestion text="Upload an Image" />
      <DragNDrop onImageUploaded={handleImageUploaded} />
    </>
  );
};

export default Upload;
