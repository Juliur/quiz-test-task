import React from "react";
import classNames from "classnames";
import css from "./styles.module.scss";

interface IProgressBar {
  percent: number;
  className?: string;
}

const ProgressBar = ({ percent, className }: IProgressBar) => {
  return (
    <div className={classNames(css["progress__wrapper"], className)}>
      <div className={css["progress__label"]}>{percent}%</div>
      <div className={css["progress__bar"]}>
        <div
          className={css["progress__progress"]}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
