import React, { useCallback, useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import { axios_ } from "@/axios";
import Button from "../Button/Button";
import { Context } from "@/store/store";

function UserListWithCheck({ users, selectedUser, setShowModal }) {
  const [selectedPemissions, setSelectedPermissions] = useState({});
  const [accountManagers, setAccountManagers] = useState([]);
  const { showMessage, setUser } = useContext(Context);

  useEffect(() => {
    setSelectedPermissions(selectedUser?.canViewClientOf || {});
    getAccountMangers();
  }, [selectedUser]);

  async function verifyuser() {
    try {
      let token = localStorage.getItem("token");
      if (token) {
        let res = await axios_.post("auth/verifyUser", { token });
        if (res.status == 200) {
          setUser(() => res.data.data);
        } else {
          showMessage("Invalid user", false);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function getAccountMangers() {
    try {
      let res = await axios_.post("common/GET", { use: "DropDownsValues", query: { name: "accountManager" } });
      if (res.status === 200) {
        setAccountManagers(res?.data?.data);
      }
    } catch (e) {
      console.log(e);
    }
  }

  function handleChange(e) {
    const { name, checked } = e.target;

    setSelectedPermissions((prev) => ({ ...prev, [name]: checked }));

    return;
  }

  async function handleSubmit() {
    try {
      const res = await axios_.post("admin/updateUser", { id: selectedUser?._id, selectedPemissions });
      if (res.status === 200) {
        showMessage("Permission successfully saved", true);
        setShowModal(false);
        verifyuser();
      }
    } catch (e) {
      showMessage("Failed to svae permissions. Please try again", false);
      console.log(e);
    }
  }

  function isChecked(id) {
    return selectedPemissions?.[id] || false;
  }
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <p className={styles.info}>user can view the client of checked accountManager</p>
        <Button title="Submit" onClick={handleSubmit} />
      </div>
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Account Manager</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {accountManagers?.map((accManager, ind) => {
            return (
              <tr key={accManager?.value + ind}>
                <td>{accManager?.value}</td>
                <td>
                  <input type="checkbox" name={accManager?.value} onChange={handleChange} checked={isChecked(accManager?.value)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default UserListWithCheck;
