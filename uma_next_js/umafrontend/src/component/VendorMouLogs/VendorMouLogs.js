import React from "react";
import DataTable from "../DataTable/DataTable";
import { formatDateTime } from "@/util";

function VendorMouLogs({ logs }) {
  return (
    <div style={{ marginTop: "1rem", width: "100%" }}>
      <hr />
      <h2 style={{ margin: "0.2rem", fontWeight: "bold" }}> Logs</h2>
      {logs?.length ? (
        <>
          <table style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>updated/Created By</th>
                <th>Updated/Created At</th>
                <th>Product</th>
                <th>Unit</th>
                <th>Rate</th>
              </tr>
            </thead>

            <tbody>
              {logs?.map((log, index) => {
                return (
                  <tr key={index + log?.createdAt}>
                    <td>{log?.userId?.name}</td>
                    <td>{formatDateTime(new Date(log?.createdAt))}</td>
                    <td>{log?.record?.map((rec) => rec?.product)?.join(",  ")}</td>
                    <td>{log?.record?.map((rec) => rec?.unit)?.join(",  ")}</td>
                    <td>{log?.record?.map((rec) => rec?.rate)?.join(",  ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      ) : (
        <p style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: "1rem", alignContent: "center" }}>No logs</p>
      )}
    </div>
  );
}

export default VendorMouLogs;
