import css from "./styles.module.scss";

interface IQuestion {
  text: string;
  emojiCode?: number;
}

const Question = ({ text, emojiCode }: IQuestion) => {
  return (
    <>
      {emojiCode && (
        <span className={css.emoji}>{String.fromCodePoint(emojiCode)}</span>
      )}
      <h2 className={css.title}>{text}</h2>
    </>
  );
};

export default Question;
