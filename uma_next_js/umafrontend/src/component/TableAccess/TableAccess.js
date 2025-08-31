import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { useSearchParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import Modal from "../Modal/Modal";
import styles from "./style.module.css";
import Button from "../Button/Button";

function TableAccess({ selectedUser }) {
  const [tableFields, setTableFields] = useState([]);
  const [showModel, setShowModel] = useState({ visible: false, record: "" });
  const [selectedCol, setSelectedCol] = useState([]);
  const [tableNames, setTavleNames] = useState([
    { tableName: "Customer List", collectionName: "clients" },
    { tableName: "Vendor List", collectionName: "vendors" },
  ]);

  const { showMessage } = useContext(Context);
  useEffect(() => {
    getTableFields();
  }, [showModel]);
  useEffect(() => {
    getSelectedColumns();
  }, [selectedUser, showModel]);
  function isVisible(column) {
    let hideColumns_In_View = ["showMou", "showJobWorkMou", "sheetIndex", "editHistory", "visibleColumn", "visitingCards", "sheetIndex"];
    return !hideColumns_In_View.includes(column);
  }
  async function getTableFields() {
    try {
      const res = await axios_.post("client/getCollectionStructure", { collectionName: showModel?.record?.collectionName || "clients" });
      if (res.status === 200) {
        setTableFields(res?.data?.data?.structure?.filter((columnName, ind) => isVisible(columnName)));
      } else {
        setTableFields([]);
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function getSelectedColumns() {
    const tableName = showModel?.record.tableName;
    const userId = selectedUser?._id;
    if (tableName && userId) {
      const res = await axios_.post("client/getSelectedCol", { userId, tableName });
      if (res.status === 200) {
        setSelectedCol(res?.data?.data?.columFields || []);
      }
    }
  }

  function handleTblClick(record) {
    setShowModel({ visible: true, record: record });
  }
  function handleCheckUnchek(colName) {
    selectedCol?.includes(colName) ? setSelectedCol((prev) => prev.filter((ele) => ele !== colName)) : setSelectedCol((prev) => [...prev, colName]);
  }

  async function handleSubmit() {
    try {
      const tblName = showModel?.record?.tableName;
      const res = await axios_.post("admin/validateColAccess", { userId: selectedUser?._id, tableName: tblName || "--", columFields: selectedCol });
      if (res.status === 200) {
        showMessage("Data submitted Successfully", true);
      } else {
        showMessage("Failed to update data. Try again", false);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setShowModel((prev) => ({ ...prev, visible: false }));
    }
  }

  return (
    <div style={{ width: "100%", height: "20rem", overflowY: "auto", margin: "1rem" }}>
      <Modal visible={showModel.visible} title="Hide/UnHide Colums" onClose={() => setShowModel((prev) => ({ ...prev, visible: false }))}>
        <div className={styles.tblContainer}>
          {tableFields?.map((colName) => {
            return (
              <div className={styles.box} onClick={() => handleCheckUnchek(colName)}>
                <p className={`${styles.checkBtn} ${selectedCol.includes(colName) && styles.checked}`}></p>
                <span>{colName}</span>
              </div>
            );
          })}
        </div>
        <div className={styles.btn}>
          <Button title="Submit" onClick={handleSubmit} />
        </div>
      </Modal>
      <table>
        <thead>
          <tr>
            <th>Table Name</th>
          </tr>
        </thead>
        <tbody>
          {tableNames.map((tbl) => {
            return (
              <tr onClick={() => handleTblClick(tbl)} style={{ cursor: "pointer" }}>
                <td>{tbl.tableName}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TableAccess;
