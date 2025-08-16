import css from "./styles.module.scss";

interface ILoader {
  size?: number;
}

const Loader = ({ size }: ILoader) => (
  <span className={css.loader} style={{ width: size, height: size }}></span>
);
export default Loader;
