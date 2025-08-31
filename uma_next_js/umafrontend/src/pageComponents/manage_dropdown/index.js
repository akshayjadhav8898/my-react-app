"use client";
import Add from "@/component/AddItem/Add";
import styles from "./sytyle.module.css";
import DataTable from "@/component/DataTable/DataTable";
import Select from "@/component/Select/Select";
import { useContext, useEffect, useState } from "react";
import Modal from "@/component/Modal/Modal";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import { axios_ } from "@/axios";
import { toCamelCase } from "@/util";
import { Context } from "@/store/store";

function Manage_Dropdowns({ dropDPermissions }) {
  dropDPermissions[2] = 0;

  const [ddnName, setDddName] = useState("");
  const [selected, setSelected] = useState("");
  const [tableData, setTableData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showAddDDNValues, setShowAddDDNValues] = useState(false);

  const [ddnValues, setDdnValues] = useState("");

  const { showMessage } = useContext(Context);

  async function handleDelete(record) {
    try {
      let res = await axios_.post("admin/deleteDropDown", { value: record.value });
      if (res.status == 200) {
        setTableData((prev) => {
          let obj = { ...prev };
          let list = obj.list.filter((item) => item.value != record.value);
          if (list.length > 0) {
            obj.list = list;
            return obj;
          } else {
            return [];
          }
        });
      }
    } catch (e) {}
  }

  async function handleChage(e) {
    try {
      let { value } = e.target;

      setSelected(value);
      let res = await axios_.post("admin/getDropdownValues", { value });
      if (res.status == 200) {
        setTableData((prev) => {
          if (res.data.data.length > 0) {
            return { list: res.data.data, permissions: dropDPermissions };
            // return { list: res.data.data, permissions: [1, 1, 1, 1] };
          } else {
            return [];
          }
        });
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function submitNewDDN() {
    try {
      let data = { displayName: ddnName, name: toCamelCase(ddnName) };
      let res = await axios_.post("admin/addDropDown", data);
      if (res.status == 200) {
        showMessage("Success", true);
        setShowModal(false);
      } else {
        showMessage("Failed, Please try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function addNewDropDownValue() {
    try {
      if (ddnValues == "") {
        return showMessage("Please enter values");
      }

      let values = ddnValues.split("\n").map((val) => {
        return { name: selected, value: val };
      });
      let res = await axios_.post("admin/addDropdownValues", values);
      if (res.status == 200) {
        showMessage("Success", true);
        setTableData((prev) => {
          let obj = { ...prev };
          let list = [
            ...(obj?.list || []),
            ...values.map((item) => {
              return { value: item.value };
            }),
          ];
          obj.list = list;
          obj.permissions = dropDPermissions;
          // obj.permissions = [1, 1, 1, 1];
          return obj;
        });
        setShowAddDDNValues(false);
      } else {
        showMessage("Failed, Try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div className={styles.container}>
      <Modal visible={showAddDDNValues} title="Add Value" maxWidth="20rem" onClose={() => setShowAddDDNValues(false)}>
        <div className={styles.container}>
          <p>Please enter value(s) </p>
          <textarea rows={20} className={styles.textarea} value={ddnValues} onChange={(e) => setDdnValues(e.target.value)} />
          <span className="row">
            <Button onClick={addNewDropDownValue} title={"Submit"} />
            <Button title={"Cancel"} onClick={() => setShowAddDDNValues(false)} />
          </span>
        </div>
      </Modal>
      <Modal visible={showModal} title="Add New Dropdown" maxWidth="20%" onClose={() => setShowModal(false)}>
        <div className="fullFlex">
          <Input
            value={ddnName}
            showTitle={false}
            title="Enter Dropdown name"
            onChange={(e) => {
              setDddName(e.target.value);
            }}
          />
          <Button title={"Submit"} onClick={submitNewDDN} />
        </div>
      </Modal>
      <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
        <div style={{ display: "flex", gap: "5px" }}>
          <Select name="dropdown" onChange={handleChage} title="Select Dropdown Name" api="/admin/getDropdown" showModal={showModal} />

          {dropDPermissions[0] === 1 && (
            <Add
              style={{ alignItems: "flex-start", paddingTop: "5px" }}
              onClick={() => {
                setShowModal(true);
              }}
            />
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "1rem" }}>
          {tableData.length == 0 && selected == "" ? (
            <span style={{ fontSize: "12px" }}>Please Select Dropdown Name</span>
          ) : (
            <div style={{ display: "flex", width: "100%", flexDirection: "column" }}>
              <span>
                {dropDPermissions[0] === 1 && (
                  <Add
                    onClick={() => {
                      setDdnValues("");
                      setShowAddDDNValues(true);
                    }}
                  />
                )}
              </span>
              <div className={styles.tableContainer} style={{}}>
                <DataTable data={tableData} showOptions={true} itemsPerPage={15} onRefresh2={handleChage} onRefresh={handleChage} handleDelete={handleDelete} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Manage_Dropdowns;
