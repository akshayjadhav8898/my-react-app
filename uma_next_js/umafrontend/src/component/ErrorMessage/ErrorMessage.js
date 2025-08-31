// src/components/ErrorMessage.js
import React from "react";
import { AiOutlineWarning } from "react-icons/ai"; // Warning icon
import styles from "./style.module.css"; // Custom styles

const ErrorMessage = ({ message }) => {
  function onClose() {}
  return (
    <div className={styles.notificationContainer}>
      <div className={styles.iconContainer}>
        <AiOutlineWarning size={30} />
      </div>
      <div className={styles.messageContainer}>
        <h3 className={styles.title}>Something went wrong!</h3>
        <p className={styles.message}>{message || "Please try again later."}</p>
      </div>
      <button className={styles.closeButton} onClick={onClose}>
        ✕
      </button>
    </div>
  );
};

export default ErrorMessage;
