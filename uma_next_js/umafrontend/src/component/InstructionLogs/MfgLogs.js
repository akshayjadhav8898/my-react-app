import Link from "next/link";
import React, { useContext } from "react";
import styles from "./style.module.css";
import { Context } from "@/store/store";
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

function MfgLogs({ logs = [], handleDelete }) {
  const { user } = useContext(Context);

  return (
    <div>
      <div className={styles.logHeader}>
        <p>Manufacture Logs</p>
        {isAdmin(user?.role) && (
          <div className={styles.deleteBtn} onClick={() => handleDelete("id", "Mfg_Instrucion_Log", "All")}>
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
                  {/* <th>Client</th> */}
                  <th>Updated At</th>
                  <th>Packing List</th>
                  <th>Seprate Img Req</th>
                  <th>Mode Of Sharing</th>
                  <th>Instruction</th>
                  <th>Remark</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {logs?.map((log, index) => {
                  return (
                    <tr key={index} className={styles.tableRow} style={{ cursor: "pointer" }}>
                      {isAdmin(user?.role) && (
                        <td onClick={() => handleDelete(log?._id, "Mfg_Instrucion_Log")}>
                          <IoClose color="red" size={20} />
                        </td>
                      )}

                      <td>{log?.updatedBy}</td>
                      {/* <td>{log?.clientId.companyName}</td> */}
                      <td>{formatDateTime(log.updatedAt)}</td>
                      <td>{log?.pckgListFormat}</td>
                      <td>{log?.sep_Image_Req}</td>
                      <td>{log?.mod_Of_Sharing}</td>
                      <td>{log?.instruction}</td>
                      <td>{log?.remark}</td>

                      <td>
                        {log?.documentFile ? (
                          <Link href={`https://umaapi.theofficeapps.com/files/${log?.documentFile}`} target="_blank">
                            View
                          </Link>
                        ) : (
                          <>--</>
                        )}
                        {/* <Link href={`https://umaapi.theofficeapps.com/files/${log?.documentFile}`} target="_blank">
                            View
                          </Link> */}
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

export default MfgLogs;
