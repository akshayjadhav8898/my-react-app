import React, { useState } from "react";
import styles from "./style.module.css";
import Modal from "../Modal/Modal";
import Button from "../Button/Button";
import Input from "../Input/Input";

function DeleteModal({ title, inputFlag = false, handleSyncSheet = () => {}, handleCancel = () => {}, handleDelete = () => {}, visible, style }) {
  const [sheetFlag, setSheetFlag] = useState("");
  return (
    <Modal visible={visible} minHeight={"10vh"} maxWidth="20vw" title="Confirm?" onClose={() => handleCancel(false)} modalTransaprent={true} style={{ ...style }}>
      <div className={styles.deleteModal} style={{ ...style }}>
        <p style={{ marginBottom: ".2rem", textAlign: "center" }}>{title}</p>
        <div style={{ marginBottom: "1rem" }}>
          {inputFlag && <Input title="" type="number" name="sheetFlag" value={sheetFlag} onChange={(e) => setSheetFlag(e.target.value)} />}
          {inputFlag && <Button onClick={() => handleSyncSheet(sheetFlag)} title={"Sync.. "} style={{ backgroundColor: "green", color: "white" }} />}
          {!inputFlag && <Button onClick={handleDelete} title={"Delete"} style={{ backgroundColor: "red", color: "white" }} />}
          <Button onClick={() => handleCancel(false)} title={"Cancel"} />
        </div>
      </div>
    </Modal>
  );
}

export default DeleteModal;
