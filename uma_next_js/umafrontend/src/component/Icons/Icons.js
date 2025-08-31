import { Context } from "@/store/store";
import { hasBtnAccess, hasPermission } from "@/util";
import React, { useContext } from "react";
import { BsPrinter, BsSave } from "react-icons/bs";
import styles from "./style.module.css";

function Buttons({ onSubmit, onPrint }) {
  const { permissonArr, user } = useContext(Context);

  return (
    <div className={styles.container}>
      {hasBtnAccess("print", user?.btnPermissions) && (
        <span onClick={onPrint} className={styles.buttons}>
          <BsPrinter />
          <p>Print</p>
        </span>
      )}
      <span>
        {hasPermission(permissonArr, "Create_Update") && (
          <div onClick={() => onSubmit()} className={styles.buttons}>
            <BsSave title="Save" size={16} />
            <p>Save</p>
          </div>
        )}
      </span>
    </div>
  );
}

export default Buttons;
