import styles from "./Display.module.css";

export default function Display({ expr, result }) {
  return (
    <input
      type="text"
      className={styles.display}
      value={result || expr || 0}
      disabled
    />
  );
}
