import React from "react";
import styles from "./style.module.css";

function Header({ style }) {
    return (
        <div className={styles.header} style={{ ...style }}>
          <img src="/SBJ.png" alt="Uma Jewels Logo" className={styles.logo} />
        </div>
    );
}

export default Header;
