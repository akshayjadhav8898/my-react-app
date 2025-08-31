import Link from "next/link";
import React, { useContext } from "react";
import styles from "./style.module.css";
import { Context } from "@/store/store";
import DataTable from "../DataTable/DataTable";
import { axios_ } from "@/axios";
import { IoClose } from "react-icons/io5";
import { isAdmin } from "@/util";
function formatDateTime(dateString) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}

function InstructionLogs({ logs = [], handleDelete }) {
  let data = { list: logs, Permissions: [1, 1, 1, 1] };
  const { user } = useContext(Context);

  const {} = useContext(Context);
  return (
    <div>
      <div className={styles.logHeader}>
        <p>Order/Quotation Logs</p>
        {isAdmin(user?.role) && (
          <div className={styles.deleteBtn} onClick={() => handleDelete("id", "Order_Q_Instr", "All")}>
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
                  <th>Gold Kt</th>
                  <th>HUID</th>
                  <th>Certification</th>
                  <th>QC Instruction</th>
                  <th>Specific Gold Tone</th>
                  <th>Co-Branding</th>
                  <th>QC Level</th>
                  <th>Stamping Instruction</th>
                  <th>Tolerance</th>
                  <th>ColorStone Ins</th>
                  <th>Size Ins</th>
                  <th>Remark</th>
                  <th>Any specific Ins</th>
                </tr>
              </thead>
              <tbody>
                {logs?.map((log, index) => {
                  return (
                    <tr key={index} className={styles.tableRow}>
                      {isAdmin(user?.role) && (
                        <td onClick={() => handleDelete(log?._idm, "Order_Q_Instr")} style={{ cursor: "pointer" }}>
                          <IoClose color="red" size={20} />
                        </td>
                      )}

                      <td>{log?.updatedBy}</td>
                      {/* <td>{log?.clientId.companyName}</td> */}
                      <td>{formatDateTime(log?.updatedAt)}</td>
                      <td>{log?.goldKt}</td>
                      <td>{log?.huid}</td>
                      <td>{log?.certification}</td>
                      <td>{log?.qcInstructions}</td>
                      <td>{log?.specificGoldTone}</td>
                      <td>{log?.coBranding}</td>
                      <td>{log?.qcLevel}</td>
                      <td>{log?.sInstructions}</td>
                      <td>{log?.tolerance}</td>
                      <td>{log?.cInstructions}</td>
                      <td>{log?.sInstructions}</td>
                      <td>{log?.remark}</td>
                      <td>{log?.specificIns}</td>
                      {/* <td>
                        <Link href={`https://umaapi.theofficeapps.com/files/${log?.documentFile}`} target="_blank">
                            View
                          </Link>
                        <Link href={`http://localhost:3035//files/${log?.documentFile}`} target="_blank">
                          View
                        </Link>
                      </td> */}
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

export default InstructionLogs;
