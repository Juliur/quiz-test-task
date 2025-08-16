import { ChangeEvent, useState, DragEvent } from "react";

const MAX_SIZE_MB = 10;

export const useDragNDrop = () => {
  const [image, setImage] = useState<File>();
  const [inProgress, setInProgress] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [isError, setIsError] = useState(false);

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    setIsError(false);
    setInProgress(true);

    const file = event.target.files?.[0];
    if (!file) {
      setInProgress(false);
      return;
    }

    if (!isValidSize(file)) {
      setIsError(true);
      setInProgress(false);
      return;
    }

    await new Promise((r) => setTimeout(r, 1000)); // simulate delay for visual feedback

    setImage(file);
    setInProgress(false);
  };

  const handleDrop = async (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    setIsError(false);
    setInProgress(true);

    const file = event.dataTransfer.files?.[0];
    if (!file) {
      setInProgress(false);
      return;
    }

    if (!isValidSize(file)) {
      setIsError(true);
      setInProgress(false);
      return;
    }

    await new Promise((r) => setTimeout(r, 1000)); // simulate delay for visual feedback
    setImage(file);
    setInProgress(false);
  };

  const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const isValidSize = (file: File) => file.size / 1024 / 1024 <= MAX_SIZE_MB;

  return {
    image,
    inProgress,
    isDragging,
    isError,
    handleUpload,
    handleDrop,
    handleDragOver,
    handleDragLeave,
  };
};
