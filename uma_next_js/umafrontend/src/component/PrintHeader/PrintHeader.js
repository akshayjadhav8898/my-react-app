import { dateFormat } from "@/util";
import React from "react";
import styles from "./style.module.css";

function PrintHeader({ record = {}, title = "Client Name" }) {
  return (
    <div className={styles.printHeader}>
      <img src="https://www.umaornaments.com/images/logo.png" className={styles.logo} />
      <span className={styles.text}>B-40, 1 St Floor Nand Bhavan Ind.Estate,Mahakali Caves Road, Andheri(E)Mumbai- 400 093</span>
      <div className={styles.details}>
        <p>
          {title}: {record?.companyName}
        </p>
        <p>Date: {dateFormat(record?.updatedAt) || dateFormat(record?.createdAt)}</p>
      </div>
    </div>
  );
}

export default PrintHeader;
