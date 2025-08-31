import React from "react";
import styles from "./style.module.css";
const MainLoader = () => {
  return (
    <div className={styles.loader_overlay}>
      <div className={`${styles.loader}`}></div>
    </div>
  );
};

export default MainLoader;
