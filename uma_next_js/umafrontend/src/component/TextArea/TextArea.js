import React, { useEffect, useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import styles from "./style.module.css";

function TextArea({ value = "", name = "", title = "Enter Title", onChange, showTitle = true, permission = [1, 1] }, style = {}, width = "") {
  function handleChange(e) {
    // do other stuff here if need to.
    onChange(e);
  }

  return (
    <div className={styles.inputContainer} style={{ fontSize: "12px" }}>
      {showTitle && <span className={styles.title}>{title}</span>}
      {permission[1] == 1 ? (
        <textarea className={styles.input} placeholder={title} name={name} onChange={handleChange} value={value} style={{ ...style }} />
      ) : permission[1] == 0 && permission[0] == 1 ? (
        <span className={styles.hidden}>{value}</span>
      ) : (
        <span className={styles.hidden}>
          <BsEyeSlash />
        </span>
      )}
    </div>
  );
}

export default TextArea;
