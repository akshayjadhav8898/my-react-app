import React from "react";
import styles from "./style.module.css";
let mouBody = [
  { key: "Round__-2__0#002-0#010", value: ["Round", "-2", "	0.002-0.010"] },
  { key: "Round__+2-8__0#011-0#069", value: ["Round", "+2-8", "0.011-0.069"] },
  { key: "Round__+8-11__0#070-0#086", value: ["Round", "+8-11", "0.070-0.086"] },
  { key: "Round__+11-12__0#070-0#086", value: ["Round", "+11-12", "0.070-0.086"] },
  { key: "MQ_Pear__-7__0#01-0#034", value: ["MQ/Pear", "-7", "0.01-0.034"] },
  { key: "MQ_Pear__+7__0#035-0#059", value: ["MQ/Pear", "+7", "0.035-0.059"] },
  { key: "MQ_Pear__1/10__0#06-0#11", value: ["MQ/Pear", "1/10", "0.06-0.11"] },
  { key: "MQ_Pear__1/6__0#12-0#15", value: ["MQ/Pear", "1/6", "0.12-0.15"] },
  { key: "MQ_Pear__1/5__0#16-0#20", value: ["MQ/Pear", "1/5", "0.16-0.20"] },
  { key: "MQ_Pear__1/4__0#21-0#25", value: ["MQ/Pear", "1/4", "0.21-0.25"] },
  { key: "MQ_Pear__1/3__0#26-0#33", value: ["MQ/Pear", "1/3", "0.26-0.33"] },
  { key: "BG__-2__N/A", value: ["BG", "-2", "N/A"] },
  { key: "BG__2-2#5__N/A", value: ["BG", "2-2.5", "N/A"] },
  { key: "BG__2#5-3__N/A", value: ["BG", "2.5-3", "N/A"] },
];

function DiamondTablee({ clients = [], tableData = [], diamondQuality = "" }) {
  return (
    <div className={styles.container}>
      <div className={styles.scrollContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.stickyHeader1}>Shape</th>
              <th className={styles.stickyHeader2}>Seive Size</th>
              <th className={styles.stickyHeader3}>Range</th>
              {tableData?.map(({ clientId }) => (
                <th key={clientId?._id}>{clientId?.companyName}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mouBody?.map((mou, index) => {
              let field = `${mou.key}__${diamondQuality}`;
              return (
                <tr key={mou.key + index} className={styles.cellHeader}>
                  <td className={styles.stickyCell1}>{mou?.value[0]}</td>
                  <td className={styles.stickyCell2}>{mou?.value[1]}</td>
                  <td className={styles.stickyCell3}>{mou?.value[2]}</td>
                  {tableData?.map((record, ind) => (
                    <td key={ind + "Rec"}>{record[field] ?? "-"}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DiamondTablee;
