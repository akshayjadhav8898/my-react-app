import Link from "next/link";
import React, { useContext } from "react";
import styles from "./style.module.css";
import { Context } from "@/store/store";
import DataTable from "../DataTable/DataTable";
import { isAdmin } from "@/util";
import { IoClose } from "react-icons/io5";
function formatDateTime(dateString) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}
function DispatchInsLogs({ logs, handleDelete }) {
  const { user } = useContext(Context);
  return (
    <div>
      <div className={styles.logHeader}>
        <p>Dispatch Instruction Logs</p>
        {isAdmin(user?.role) && (
          <div className={styles.deleteBtn} onClick={() => handleDelete("id", "DispatchLogs", "All")}>
            <IoClose color="red" size={20} />
            <p>Delete All</p>
          </div>
        )}
      </div>

      <div className={styles.log} style={{ textAlign: "center", marginTop: "10px", borderTop: "1px solid gold ", paddingTop: "10px", maxWidth: "100%", marginBottom: "10px" }}>
        {logs?.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.tableRow}>
                  {isAdmin(user?.role) && <th>Action</th>}
                  <th>Updated By</th>
                  <th>Updated At</th>
                  <th>Send For approval</th>
                  <th>Gold Rate Cut</th>
                  <th>Packing list Approval </th>
                  <th>Confirmation From client Before Dispatch </th>
                  <th>Logistics</th>
                  <th>Billing Type</th>
                  <th>3rd Party QC </th>
                  <th>Packing List Format</th>
                  <th>Remark</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {logs?.map((log, index) => {
                  return (
                    <tr key={index} className={styles.tableRow}>
                      {isAdmin(user?.role) && (
                        <td style={{ cursor: "pointer" }} onClick={() => handleDelete(log?._id, "DispatchLogs", "All")}>
                          <IoClose color="red" size={20} />
                        </td>
                      )}
                      <td>{log?.updatedBy}</td>
                      {/* <td>{log?.clientId.companyName}</td> */}
                      <td>{formatDateTime(log.updatedAt)}</td>
                      <td>{log?.send_for_Approval}</td>
                      <td>{log?.gold_rate_cut}</td>
                      <td>{log?.packing_list_approval}</td>
                      <td>{log?.client_Confirmation}</td>
                      <td>{log?.logistics}</td>
                      <td>{log?.billingType}</td>
                      <td>{log?.third_Party}</td>
                      <td>{log?.packFormat}</td>
                      <td>{log?.remark}</td>
                      <td>
                        {log?.documentFile ? (
                          <>
                            {" "}
                            <Link href={`https://umaapi.theofficeapps.com/files/${log?.documentFile}`} target="_blank">
                              View
                            </Link>
                            {/* <Link href={`http://localhost:3035//files/${log?.documentFile}`} target="_blank">
                              View
                            </Link> */}
                          </>
                        ) : (
                          <>--</>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No Logs Available</p>
        )}
      </div>
    </div>
  );
}

export default DispatchInsLogs;
