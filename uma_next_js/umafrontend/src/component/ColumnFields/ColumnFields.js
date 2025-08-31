import React, { useState } from "react";
import styles from "./style.module.css";

function ColumnFields({ colValue, index, colName = "", selectedColFilter = "", setSelectedColFilter = () => {} }) {
  const [selectedIndex, setSelectedindex] = useState([]);
  //   console.log("SetSElected Foilter", setSelectedColFilter);

  function handleCheck(index, value) {
    setSelectedColFilter((prev) => {
      let obj = { ...prev };

      if (!obj?.[colName]) {
        obj[colName] = [];
      }

      if (!obj?.[colName]?.includes(value)) {
        obj[colName] = [...obj?.[colName], value];
      } else {
        obj[colName] = obj[colName]?.filter((colValue) => colValue !== value);
      }
      return obj;
    });
  }
  return (
    <div>
      <div className={styles.subContainer} onClick={() => handleCheck(index, colValue)} style={{ cursor: "pointer" }}>
        <p className={styles.check} style={{ background: selectedColFilter?.[colName]?.includes(colValue) ? "red" : "transparent" }}></p>
        <span>{colValue}</span>
      </div>
    </div>
  );
}

export default ColumnFields;
