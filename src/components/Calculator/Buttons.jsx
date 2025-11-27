import styles from "./Buttons.module.css";

export default function Buttons({ returningKey }) {
  let btnList = [
    "(",
    ")",
    "⌫",
    "CE",
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "x",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
  ];

  return (
    <div className={styles.buttonKeys}>
      {btnList.map((btn) => {
        return (
          <input
            type="button"
            value={btn}
            key={btn}
            className={`btn btn-secondary ${styles.btn}`}
            onClick={returningKey}
          />
        );
      })}
    </div>
  );
}
