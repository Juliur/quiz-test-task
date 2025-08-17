"use client";
import { useEffect, useState } from "react";
import { useQuiz } from "@/contexts/quizContext/quizContext";
import DragNDrop from "@/components/common/dragNDrop/dragNDrop";
import { QuizQuestion } from "@/components/common/question";

import { getBase64 } from "@/utils";

const Upload = () => {
  const { setAnswerAndNext, currentStep } = useQuiz();
  const [image, setImage] = useState<File | undefined>(undefined);

  useEffect(() => {
    if (!image || !currentStep) return;

    const saveImage = async () => {
      const base64Image = (await getBase64(image)) as string;
      setAnswerAndNext(currentStep.questionId, base64Image);
    };

    saveImage();
  }, [image]);

  return (
    <>
      <QuizQuestion text="Upload an Image" />
      <DragNDrop onImageUploaded={setImage} />
    </>
  );
};

export default Upload;
