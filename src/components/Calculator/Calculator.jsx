import Display from "./Display";
import Buttons from "./Buttons";
import styles from "./Calculator.module.css";
import { useState } from "react";

function Calculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");

  let handleKey = (event) => {
    let value = event.target.value;
    if (value === "CE") {
      setExpr("");
      setResult("");
    } else if (value === "=") {
      try {
        const safeExpr = expr.replace(/x/g, "*");

        const res = eval(safeExpr);
        setResult(res);
        setExpr(String(res));
      } catch {
        setResult("Error");
      }
    } else if (value === "⌫") {
      setExpr((prev) => prev.split("").slice(0, -1).join(""));
    } else {
      setExpr((prev) => prev + value);
      setResult("");
    }
  };

  return (
    <>
      <div className={`card ${styles.calculatorBox}`}>
        <div className="card-body">
          <Display expr={expr} result={result} />
          <Buttons returningKey={handleKey} />
        </div>
      </div>
    </>
  );
}

export default Calculator;
