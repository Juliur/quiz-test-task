"use client";
import React from "react";
import css from "./styles.module.scss";

interface IFallbackProps {
  error?: Error;
}

export const ErrorFallback = ({ error }: IFallbackProps) => {
  return (
    <div className={css.fallback}>
      <h3 className={css.fallback__title}>Something went wrong</h3>
      {error && <pre className={css.fallback__error}>{error.message}</pre>}
    </div>
  );
};
