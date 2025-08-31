import React from "react";
import styles from "./style.module.css";
import { IoClose } from "react-icons/io5";
import { BsCheckLg, BsCrosshair, BsTable } from "react-icons/bs";

function ViewFolders({ visible, handlerFunction, viewPermissions, handleClick, folders }) {
  if (!folders.length > 0) {
    return <p style={{ color: "var(--gold)", margin: "2rem" }}>No view. Please add Views</p>;
  }
  return (
    <div className={styles.container} style={{ display: visible === 1 ? "block" : "none" }}>
      <h2 className={styles.heading}>List of Views</h2>
      <div className={styles.folder}>
        {folders.map((fold, ind) => {
          return (
            <div key={ind} className={styles.tableView}>
              <div onClick={() => handlerFunction(fold)} className={styles.close}>
                {viewPermissions[3] === 1 && <IoClose color="red" size={25} />}
              </div>
              <div className={styles.fold} key={ind} onClick={() => handleClick(fold)}>
                <BsTable size={35} />
                <span>{fold.viewName}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ViewFolders;
