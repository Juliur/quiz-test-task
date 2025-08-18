"use client";
import { useCallback } from "react";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import DragNDrop from "@/components/common/dragNDrop/dragNDrop";
import { QuizQuestion } from "@/components/common/question";

import { getBase64 } from "@/utils";
import { useIndexedDB } from "@/hooks/useIndexedDB";
import { QUIZ_INDEXED_DB_NAME, QUIZ_STORE_NAME } from "@/constants";

const Upload = () => {
  const { setAnswerAndNext, currentStep } = useQuiz();
  const { setItem, isReady } = useIndexedDB(
    QUIZ_INDEXED_DB_NAME,
    QUIZ_STORE_NAME
  );

  const handleImageUploaded = useCallback(
    async (image: File) => {
      if (!isReady || !currentStep || !image) return;

      try {
        const base64Image = (await getBase64(image)) as string;
        const imageKey = `${currentStep.questionId}-${Date.now()}`;
        await setItem(imageKey, base64Image);

        setAnswerAndNext(currentStep.questionId, imageKey);
      } catch (err) {
        console.error("Error saving image:", err);
      }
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
