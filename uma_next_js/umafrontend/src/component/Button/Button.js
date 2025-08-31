import React from "react";
import Loader from "../Loader/Loader";
import styles from "./style.module.css";
function Button({
  title,
  isBusy = false,
  type = "primary",
  style,
  onClick = (e) => {
    e.preventDefault();
  },
}) {
  return (
    <button className={`${styles.button} ${styles[type]} ${isBusy ? styles.busyButton : ""}`} d onClick={onClick} disabled={isBusy} style={{ ...style }}>
      {!isBusy ? title : <Loader />}
    </button>
  );
}

export default Button;
