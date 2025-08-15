import React from "react";
import css from "./styles.module.scss";

interface IAnswerOption {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

const AnswerOption = ({ label, isSelected, onSelect }: IAnswerOption) => {
  return (
    <button
      className={`${css.option} ${isSelected ? css.selected : ""}`}
      onClick={onSelect}
    >
      <div className={css["option__circle"]} />
      <span className={css["option__label"]}>{label}</span>
    </button>
  );
};

export default AnswerOption;
