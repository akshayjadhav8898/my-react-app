import React from "react";
import styles from "./style.module.css";
import DiamondTable from "../DiamondTable/DiamondTable";
import "./printDiamond.css";
let mouTableRow = [
  ["Round", "-2", "0.002-0.010"],
  ["Round", "+2-8", "0.011-0.069"],
  ["Round", "+8-11", "0.070-0.086"],
  ["MQ/Pear", "-7", "0.01-0.034"],
  ["MQ/Pear", "+7", "0.035-0.059"],
  ["MQ/Pear", "1/10", "0.06-0.11"],
  ["MQ/Pear", "1/6", "0.12-0.15"],
  ["MQ/Pear", "1/5", "0.16-0.20"],
  ["MQ/Pear", "1/4", "0.21-0.25"],
  ["MQ/Pear", "1/3", "0.26-0.33"],
  ["BG", "-2", "N/A"],
  ["BG", "2-2.5", "N/A"],
  ["BG", "2.5-3", "N/A"],
];
let formTable = [
  [
    "Round_-2_0_002-0_010_IJ_SI",
    "Round_-2_0_002-0_010_HI_SI",
    "Round_-2_0_002-0_010_HI_VS-SI",
    "Round_-2_0_002-0_010_GH_VS-SI",
    "Round_-2_0_002-0_010_GH_VVS-VS",
    "Round_-2_0_002-0_010_FG_VVS-VS",
    "Round_-2_0_002-0_010_FG VVS",
    "Round_-2_0_002-0_010_EF VVS",
    "Round_-2_0_002-0_010_GH_VVS-VS(LC)",
    // "Round_-2_0_002-0_010_GH_VVS-VS_LC__2",
  ],
  [
    "Round_-6_0_011-0_069_IJ_SI",
    "Round_-6_0_011-0_069_HI_SI",
    "Round_-6_0_011-0_069_HI_VS-SI",
    "Round_-6_0_011-0_069_GH_VS-SI",
    "Round_-6_0_011-0_069_GH_VVS-VS",
    "Round_-6_0_011-0_069_FG_VVS-VS",
    "Round_-6_0_011-0_069_FG VVS",
    "Round_-6_0_011-0_069_EF VVS",
    "Round_-6_0_011-0_069_GH_VVS-VS(LC)",
    // "Round_-6_0_011-0_069_GH_VVS-VS_LC__2",
  ],
  [
    "Round_-3_0_070-0_086_IJ_SI",
    "Round_-3_0_070-0_086_HI_SI",
    "Round_-3_0_070-0_086_HI_VS-SI",
    "Round_-3_0_070-0_086_GH_VS-SI",
    "Round_-3_0_070-0_086_GH_VVS-VS",
    "Round_-3_0_070-0_086_FG_VVS-VS",
    "Round_-3_0_070-0_086_FG VVS",
    "Round_-3_0_070-0_086_EF VVS",
    "Round_-3_0_070-0_086_GH_VVS-VS(LC)",
    // "Round_-3_0_070-0_086_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_-7_0_01-0_034_IJ_SI",
    "MQ_Pear_-7_0_01-0_034_HI_SI",
    "MQ_Pear_-7_0_01-0_034_HI_VS-SI",
    "MQ_Pear_-7_0_01-0_034_GH_VS-SI",
    "MQ_Pear_-7_0_01-0_034_GH_VVS-VS",
    "MQ_Pear_-7_0_01-0_034_FG_VVS-VS",
    "MQ_Pear_-7_0_01-0_034_FG VVS",
    "MQ_Pear_-7_0_01-0_034_EF VVS",
    "MQ_Pear_-7_0_01-0_034_GH_VVS-VS(LC)",
    // "MQ_Pear_-7_0_01-0_034_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_7_0_035-0_059_IJ_SI",
    "MQ_Pear_7_0_035-0_059_HI_SI",
    "MQ_Pear_7_0_035-0_059_HI_VS-SI",
    "MQ_Pear_7_0_035-0_059_GH_VS-SI",
    "MQ_Pear_7_0_035-0_059_GH_VVS-VS",
    "MQ_Pear_7_0_035-0_059_FG_VVS-VS",
    "MQ_Pear_7_0_035-0_059_FG VVS",
    "MQ_Pear_7_0_035-0_059_EF VVS",
    "MQ_Pear_7_0_035-0_059_GH_VVS-VS(LC)",
    // "MQ_Pear_7_0_035-0_059_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_10_0_06-0_11_IJ_SI",
    "MQ_Pear_1_10_0_06-0_11_HI_SI",
    "MQ_Pear_1_10_0_06-0_11_HI_VS-SI",
    "MQ_Pear_1_10_0_06-0_11_GH_VS-SI",
    "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS",
    "MQ_Pear_1_10_0_06-0_11_FG_VVS-VS",
    "MQ_Pear_1_10_0_06-0_11_FG VVS",
    "MQ_Pear_1_10_0_06-0_11_EF VVS",
    "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS(LC)",
    // "MQ_Pear_1_10_0_06-0_11_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_6_0_12-0_15_IJ_SI",
    "MQ_Pear_1_6_0_12-0_15_HI_SI",
    "MQ_Pear_1_6_0_12-0_15_HI_VS-SI",
    "MQ_Pear_1_6_0_12-0_15_GH_VS-SI",
    "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS",
    "MQ_Pear_1_6_0_12-0_15_FG_VVS-VS",
    "MQ_Pear_1_6_0_12-0_15_FG VVS",
    "MQ_Pear_1_6_0_12-0_15_EF VVS",
    "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS(LC)",
    // "MQ_Pear_1_6_0_12-0_15_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_5_0_16-0_20_IJ_SI",
    "MQ_Pear_1_5_0_16-0_20_HI_SI",
    "MQ_Pear_1_5_0_16-0_20_HI_VS-SI",
    "MQ_Pear_1_5_0_16-0_20_GH_VS-SI",
    "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS",
    "MQ_Pear_1_5_0_16-0_20_FG_VVS-VS",
    "MQ_Pear_1_5_0_16-0_20_FG VVS",
    "MQ_Pear_1_5_0_16-0_20_EF_VVS",
    "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS(LC)",
    // "MQ_Pear_1_5_0_16-0_20_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_4_0_21-0_25_IJ_SI",
    "MQ_Pear_1_4_0_21-0_25_HI_SI",
    "MQ_Pear_1_4_0_21-0_25_HI_VS-SI",
    "MQ_Pear_1_4_0_21-0_25_GH_VS-SI",
    "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS",
    "MQ_Pear_1_4_0_21-0_25_FG_VVS-VS",
    "MQ_Pear_1_4_0_21-0_25_FG_VVS",
    "MQ_Pear_1_4_0_21-0_25_EF_VVS",
    "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS(LC)",
    // "MQ_Pear_1_4_0_21-0_25_GH_VVS-VS_LC__2",
  ],
  [
    "MQ_Pear_1_3_0_26-0_33_IJ_SI",
    "MQ_Pear_1_3_0_26-0_33_HI_SI",
    "MQ_Pear_1_3_0_26-0_33_HI_VS-SI",
    "MQ_Pear_1_3_0_26-0_33_GH_VS-SI",
    "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS",
    "MQ_Pear_1_3_0_26-0_33_FG_VVS-VS",
    "MQ_Pear_1_3_0_26-0_33_FG_VVS",
    "MQ_Pear_1_3_0_26-0_33_EF_VVS",
    "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS(LC)",
    // "MQ_Pear_1_3_0_26-0_33_GH_VVS-VS_LC__2",
  ],
  [
    "BG_-2_N_A_IJ_SI",
    "BG_-2_N_A_HI_SI",
    "BG_-2_N_A_HI_VS-SI",
    "BG_-2_N_A_GH_VS-SI",
    "BG_-2_N_A_GH_VVS-VS",
    "BG_-2_N_A_FG_VVS-VS",
    "BG_-2_N_A_FG_VVS",
    "BG_-2_N_A_EF_VVS",
    "BG_-2_N_A_GH_VVS-VS(LC)",
    // "BG_-2_N_A_GH_VVS-VS_LC__2",
  ],
  [
    "BG_2-2_5_N_A_IJ_SI",
    "BG_2-2_5_N_A_HI_SI",
    "BG_2-2_5_N_A_HI_VS-SI",
    "BG_2-2_5_N_A_GH_VS-SI",
    "BG_2-2_5_N_A_GH_VVS-VS",
    "BG_2-2_5_N_A_FG_VVS-VS",
    "BG_2-2_5_N_A_FG_VVS",
    "BG_2-2_5_N_A_EF_VVS",
    "BG_2-2_5_N_A_GH_VVS-VS(LC)",
    // "BG_2-2_5_N_A_GH_VVS-VS_LC__2",
  ],
  [
    "BG_2_5-3_N_A_IJ_SI",
    "BG_2_5-3_N_A_HI_SI",
    "BG_2_5-3_N_A_HI_VS-SI",
    "BG_2_5-3_N_A_GH_VS-SI",
    "BG_2_5-3_N_A_GH_VVS-VS",
    "BG_2_5-3_N_A_FG_VVS-VS",
    "BG_2_5-3_N_A_FG_VVS",
    "BG_2_5-3_N_A_EF_VVS",
    "BG_2_5-3_N_A_GH_VVS-VS(LC)",
    // "BG_2_5-3_N_A_GH_VVS-VS_LC__2",
  ],
];
let mou = {};
const allColumns = [
  { key: "HI/SI", label: "HI/SI" },
  { key: "HI/VS-SI", label: "HI/VS-SI" },
  { key: "GH/VS-SI", label: "GH/VS-SI" },
  { key: "GH/VVS-VS", label: "GH/VVS-VS" },
  { key: "FG/VVS-VS", label: "FG/VVS-VS" },
  { key: "FG VVS", label: "FG VVS" },
  { key: "EF VVS", label: "EF VVS" },
  { key: "GH/VVS-VS(LC)", label: "GH/VVS-VS(LC)" },
];
function DiamondReport() {
  return (
    <div className={styles.printContainer}>
      <div>
        <table style={{ fontSize: "10px", width: "100%" }} className={styles.diamondTbl}>
          <thead style={{ zIndex: 100000 }}>
            <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
              <th colSpan={4} className={styles.trr}>
                Diamond Quality
              </th>
              <th className={styles.trr}>IJ/SI</th>
              <th>HI/SI</th>
              <th>HI/VS-SI</th>
              <th>GH/VS-SI</th>
              <th>GH/VVS-VS</th>
              <th>FG/VVS-VS</th>
              <th>FG VVS</th>
              <th>EF VVS</th>
              <th style={{ textAlign: "center" }} colSpan={2}>
                GH/VVS-VS(LC)
              </th>
            </tr>
            <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
              <th>Client Name</th>
              <th>Shape</th>
              <th>Seive Size</th>
              <th>Range</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              <th>Rate</th>
              {/* <th>Rate</th> */}
            </tr>
          </thead>
          <tbody>
            {mouTableRow.map((row, rIndex) => {
              return (
                <tr key={"mou_t1_" + rIndex}>
                  {row.map((cell) => {
                    return <td>{cell}</td>;
                  })}
                  {formTable[rIndex].map((fieldName, cIndex) => {
                    return (
                      <td key={cIndex}>
                        <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                          <input
                            value={mou?.[fieldName] || ""}
                            name={fieldName}
                            style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                            // onChange={(e) => {
                            //   handleChangeTable(fieldName, e.target.value);
                            // }}
                          />
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h1>REprot</h1>
    </div>
  );
}

export default DiamondReport;
