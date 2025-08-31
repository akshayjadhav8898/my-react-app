import React from "react";
import styles from "./style.module.css";
function MissingClients({ missingFieldClients = [] }) {
  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tr}>
            <th>Company Name</th>
            <th className={styles.width}>Missing Fields</th>;
          </tr>
        </thead>
        <tbody>
          {missingFieldClients?.map((client) => {
            return (
              <tr className={styles.tr}>
                <td>{client?.companyName}</td>
                <td className={styles.flex}>
                  {client?.missingFields.map((field) => {
                    return <span className={styles.field}>{field}</span>;
                  })}
                </td>
                {/* {client?.missingFields.map((field) => {
                  console.log("fields", field);
                  return <td>{field}</td>;
                })} */}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default MissingClients;
