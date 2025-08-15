import React from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";

interface IProgressBar {
  percent: number;
  className?: string;
}

const ProgressBar = ({ percent, className }: IProgressBar) => {
  return (
    <div className={classNames(styles.wrapper, className)}>
      <div className={styles.label}>{percent}%</div>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
