import React from "react";
import styles from "./style.module.css";

function InputRow({ children, col = 2, align = "start", style }) {
  return (
    <div className={styles.inputRow} style={{ "--col": col, "--align": `flex-${align}` }}>
      {children}
    </div>
  );
}

export default InputRow;
