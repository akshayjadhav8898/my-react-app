import React from "react";
import styles from "./style.module.css";
function DiamondTable({ mouTableRow, formTable, mou = {}, handleChangeTable = () => {}, visibleColumns = [], setVisibleColumns }) {
  const allColumns = [
    { key: "IJ/SI", label: "IJ/SI" },
    { key: "HI/SI", label: "HI/SI" },
    { key: "HI/VS-SI", label: "HI/VS-SI" },
    { key: "GH/VS-SI", label: "GH/VS-SI" },
    { key: "GH/VVS-VS", label: "GH/VVS-VS" },
    { key: "FG/VVS-VS", label: "FG/VVS-VS" },
    { key: "FG VVS", label: "FG VVS" },
    { key: "EF VVS", label: "EF VVS" },
    { key: "GH/VVS-VS(LC)", label: "GH/VVS-VS(LC)" },
    { key: "HI/VVS-VS", label: "HI/VVS-VS" }, //
    { key: "IJ/VS-SI", label: "IJ/VS-SI" },
    //NEW
    { key: "EF VVS | A", label: "EF VVS | A" },
    { key: "EF VVS | AA", label: "EF VVS | AA" },
    { key: "EF VVS | AAA", label: "EF VVS | AAA" },

    //
    { key: "GH S12 I1", label: "GH S12 I1" },
    // { key: "IJ VS SI", label: "IJ VS SI" },
    { key: "FG VS", label: "FG VS" },
  ];

  return (
    <div>
      {/* Checkbox Section for Selecting Columns */}

      <table style={{ fontSize: "10px" }} className={styles.diamondTbl}>
        <thead style={{ zIndex: 100000 }}>
          <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
            <th colSpan={3} className={styles.trr}>
              Diamond Quality
            </th>
            {/* <th className={styles.trr}>IJ/SI</th> */}

            {/* Conditionally render only selected columns */}
            {allColumns
              ?.filter((col) => visibleColumns?.includes(col.key))
              ?.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
          </tr>
          <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
            <th>Shape</th>
            <th>Seive Size</th>
            <th>Range</th>
            {/* <th>Rate</th>     */}

            {allColumns
              ?.filter((col) => visibleColumns?.includes(col.key))
              ?.map((col) => (
                <th key={col.key}>Rate</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {mouTableRow.map((row, rIndex) => (
            <tr key={"mou_t1_" + rIndex}>
              {row?.slice(0, 4)?.map((cell, cIndex) => (
                <td key={cIndex}>{cell}</td>
              ))}

              {formTable[rIndex]
                ?.filter((_, cIndex) => visibleColumns?.includes(allColumns[cIndex]?.key))
                ?.map((fieldName, cIndex) => (
                  <td key={cIndex}>
                    <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                      <input
                        value={mou?.[fieldName] || ""}
                        name={fieldName}
                        style={{
                          width: "80%",
                          margin: "0px",
                          border: "none",
                          borderRadius: "0px",
                          textAlign: "right",
                        }}
                        onChange={(e) => handleChangeTable(fieldName, e.target.value)}
                      />
                    </span>
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DiamondTable;
