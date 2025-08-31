import React from "react";
import styles from "./style.module.css";

function Loader({ variant }) {
  return <div className={`${styles.loader} ${styles[variant]}`}></div>;
}

export default Loader;
