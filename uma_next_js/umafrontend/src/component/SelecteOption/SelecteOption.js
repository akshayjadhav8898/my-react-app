import React from "react";
import styles from "./style.module.css";

function SelecteOption({ options = [], onClick, selected }) {
  function handleClick(opt, index) {
    if (opt == "Both") {
      onClick("Mou", index);
    } else {
      onClick(opt, index);
    }
  }
  return (
    <div className={styles.container}>
      {options?.map((opt, index) => {
        return (
          <div key={index} className={styles.main} onClick={() => handleClick(opt, index)}>
            <p className={styles.optTitle}>{opt}</p>
          </div>
        );
      })}
    </div>
  );
}

export default SelecteOption;
