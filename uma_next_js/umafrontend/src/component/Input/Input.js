import React, { useEffect, useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import styles from "./style.module.css";

function Input({ value = "", required = false, name = "", type = "text", min = "", max = "", title = "Enter Title", onChange, showTitle = true, permission = [1, 1] }, style = {}) {
  const [inputType, setInputType] = useState(type);
  function handleChange(e) {
    // do other stuff here if need to.
    onChange(e);
  }

  return (
    <div className={styles.inputContainer} style={{ fontSize: "12px" }}>
      {type === "password" && (
        <span
          className={styles.password}
          onClick={() => {
            setInputType((prev) => {
              return prev == "password" ? "input" : type;
            });
          }}
        >
          <BsEye />
        </span>
      )}
      {showTitle && (
        <span className={styles.title}>
          {title} {required && <p style={{ color: "red" }}>{"*"}</p>}
        </span>
      )}
      {permission[1] == 1 ? (
        <input
          className={styles.input}
          type={inputType}
          min={min}
          max={max}
          placeholder={title}
          name={name}
          onChange={handleChange}
          value={value}
          autoComplete="current-password"
          style={{ ...style }}
        />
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

export default Input;
