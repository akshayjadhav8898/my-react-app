import React from "react";
import PrintHeader from "../PrintHeader/PrintHeader";
import styles from "./printOnly.module.css"; // custom print-only CSS

function VendorMouPrintView({ record = {}, mouData = [], terms = [] }) {
  return (
    <div className={styles.printView}>
      {/* Header */}
      <PrintHeader record={{ companyName: record?.vendorName, createdAt: record?.createdAt }} />

      {/* MOU Table */}
      <table className={styles.printTable} border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Product</th>
            <th>Unit</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {mouData?.map((item, index) => (
            <tr key={index}>
              <td>{item.product || "-"}</td>
              <td>{item.unit || "-"}</td>
              <td>{item.rate || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Terms */}
      <div style={{ marginTop: "2rem" }}>
        <p style={{ fontWeight: "bold" }}>Terms:</p>
        {terms?.length ? (
          <ol style={{ marginLeft: "1.5rem" }}>
            {terms.map((term, i) => (
              <li key={i}>{term}</li>
            ))}
          </ol>
        ) : (
          <p>No terms provided.</p>
        )}
      </div>
    </div>
  );
}

export default VendorMouPrintView;
