import React from "react";
import styles from "./style.module.css";

function CheckBox({ title = "", name = "", value = "", options = [], onChange = () => {} }) {
  return (
    <div className={styles.container}>
      <label className={styles.title}> {title}</label>
      {options.map((opt, ind) => {
        const optValue = opt?.toLowerCase();
        return (
          <div className={styles.lablInp} key={opt + ind}>
            <input type="radio" id={`${opt}_${name}`} name={name} checked={value === optValue} value={optValue} onChange={onChange} />
            <label htmlFor={`${opt}_${name}`}>{opt}</label>
          </div>
        );
      })}
    </div>
  );
}

export default CheckBox;
