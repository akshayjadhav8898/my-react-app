import React, { Children, useEffect, useState } from "react";
import styles from "./style.module.css";
import { ImCross } from "react-icons/im";
import { CiVault } from "react-icons/ci";
import ColumnFields from "../ColumnFields/ColumnFields";

function FilterModal({ visible = false, selectedColFilter = "", handleSubmit = () => {}, setSelectedColFilter = () => {}, colName = "", onClose = () => {}, Children, data = [] }) {
  const [selectedValues, setSelectedValue] = useState([]);

  // console.log("visible", visible); // column name to show
  // console.log("selectedColFilter", selectedColFilter);
  // console.log("setSelectedColFilter", setSelectedColFilter);
  // console.log("colName", colName);
  // console.log("data", data);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.keu = "Escape")) {
        onClose(events);
      }

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    };
  }, [visible, onClose]);

  function handleSubmitFilter() {
    onClose();
    handleSubmit(selectedValues);
    // setSelectedValue([]);
  }
  function handleCancel() {
    setSelectedValue([]);
    onClose();
  }
  if (!data?.length > 0) {
    return <></>;
  }

  return (
    <div className={styles.container} style={{ position: "absolute", display: `${visible ? "block" : "none"}`, padding: "0.5rem" }}>
      <div style={{ position: "relative" }} className={styles.subContainer}>
        <div className={styles.header} onClick={() => onClose()}>
          <ImCross size={20} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          {data.length > 0 &&
            data?.map((colValue, index) => {
              return <ColumnFields colValue={colValue} index={index} colName={colName} selectedColFilter={selectedColFilter} setSelectedColFilter={setSelectedColFilter} />;
            })}
        </div>
        <div className={styles.bottomHeader}>
          <span onClick={handleSubmitFilter}>Ok</span>
          <span onClick={() => handleCancel()}>Cancel</span>
        </div>
      </div>
    </div>
  );
}

export default FilterModal;
