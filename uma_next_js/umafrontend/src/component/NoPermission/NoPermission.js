import React from "react";
import { BiLockAlt } from "react-icons/bi"; // Lock icon for no permission
import styles from "./NoPermission.module.css"; // Optional: external CSS file for styling

function NoPermission() {
  return (
    <div className="customersContainer">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.iconContainer}>
            <BiLockAlt size={80} color="#ffffff" />
          </div>
          <h1 className={styles.title}>Access Denied</h1>
          <p className={styles.subtitle}>You don't have permission to view this page.</p>
          <p className={styles.description}>Please contact your administrator or ensure that your permissions are correctly set up.</p>
        </div>
      </div>
    </div>
  );
}

export default NoPermission;
