"use client";

import React, { useEffect } from "react";
import classNames from "classnames";
import css from "./styles.module.scss";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";

interface IProgressBar {
  percent: number;
  className?: string;
  duration?: number;
}

const ProgressBar = ({ percent, className, duration = 0.6 }: IProgressBar) => {
  const progress = useMotionValue(percent);

  const rounded = useTransform(progress, (v) => Math.round(v));
  const width = useTransform(progress, (v) => `${v}%`);

  useEffect(() => {
    const controls = animate(progress, percent, {
      duration,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [percent, progress, duration]);

  return (
    <div className={classNames(css["progress__wrapper"], className)}>
      <div className={css["progress__label"]}>
        <motion.span>{rounded}</motion.span>%
      </div>
      <div
        className={css["progress__bar"]}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={css["progress__progress"]}
          style={{ width }}
          aria-valuenow={percent}
          role="progressbar"
        />
      </div>
    </div>
  );
};

export default ProgressBar;
