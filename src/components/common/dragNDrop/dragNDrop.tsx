import React, { memo, useCallback, useEffect } from "react";
import UploadIcon from "../../../../public/icons/upload.svg";
import css from "./style.module.scss";
import Image from "next/image";
import classNames from "classnames";
import { useDragNDrop } from "./hooks/useDragNDrop";
import { Loader } from "../loader";

interface IDragNDrop {
  onImageUploaded: (img: File) => void;
}

const DragNDrop = memo(({ onImageUploaded }: IDragNDrop) => {
  const {
    image,
    inProgress,
    isDragging,
    isError,
    handleUpload,
    handleDrop,
    handleDragOver,
    handleDragLeave,
  } = useDragNDrop();

  useEffect(() => {
    if (!image) return;

    onImageUploaded(image);
  }, [image, onImageUploaded]);

  return (
    <>
      <label
        htmlFor="browse"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={classNames(css["drag-drop"], {
          [css["active"]]: inProgress,
          [css["dragging"]]: isDragging,
          [css["error"]]: isError,
        })}
      >
        <div className={css["drag-drop__icon"]}>
          {inProgress ? (
            <Loader size={24} />
          ) : (
            <Image
              src={UploadIcon}
              alt="upload icon"
              width={24}
              height={24}
              priority
            />
          )}
        </div>

        <p className={css["drag-drop__title"]}>
          Upload an image or drag and drop here
        </p>
        {isError && (
          <p className={css["drag-drop__error"]}>Error, please try again</p>
        )}

        <input
          type="file"
          hidden
          id="browse"
          onChange={handleUpload}
          accept=".png,.jpg,.jpeg"
        />
      </label>

      <p className={css["drag-drop__additional"]}>PNG or JPG, 10mb max</p>
    </>
  );
});

DragNDrop.displayName = "DragNDrop";
export default DragNDrop;
