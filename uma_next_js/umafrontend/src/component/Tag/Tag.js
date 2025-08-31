import React from "react";
import styles from "./style.module.css";
const msgs = { block: "Blocked Client", visited: "Visited Client", imp: "Important Client" };
function Tag({ color, tag }) {
  console.log("tag", tag);
  return (
    <div className={styles.tag} style={{ "--color": color }}>
      <span className={styles.tooltip}>{msgs?.[tag]}</span>
    </div>
  );
}

export default Tag;
