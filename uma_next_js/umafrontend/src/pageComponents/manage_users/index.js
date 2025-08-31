"use client";
import Add from "@/component/AddItem/Add";
import styles from "./sytyle.module.css";
import DataTable from "@/component/DataTable/DataTable";
import { useContext, useEffect, useState } from "react";
import Modal from "@/component/Modal/Modal";
import { axios_ } from "@/axios";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import Select from "@/component/Select/Select";
import { Context } from "@/store/store";
let initialData = { userId: "", role: "", name: "", password: "" };

function Mange_users({ userPermissonArr }) {
  const { showMessage } = useContext(Context);
  const [edit, setEdit] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState(initialData);
  useEffect(() => {
    if (data.length == 0) getusers();
  }, []);

  function handleChage(name, value) {
    setFormData((prev) => {
      return { ...prev, [name]: value };
    });
  }

  function handleEdit(record) {
    setEdit(true);
    setFormData(record);
    setShowModal(true);
  }
  async function getusers() {
    try {
      let res = await axios_.post("admin/getuser");
      if (res.status == 200) {
        let users = res.data.data.map(({ canViewClientOf, ...rest }) => rest);

        setData(users || []);
      } else {
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleDelete(record) {
    try {
      let res = await axios_.post("auth/deleteUser", { _id: record._id });
      if (res.status == 200) {
        showMessage("Success", true);
        setData((prev) => prev.filter((user) => user._id != record._id));
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleSaveUser(event) {
    try {
      event.preventDefault(); // ✅ Prevents form submission and redirection
      let { userId, password, name, role } = formData;
      if (userId == "" || role == "" || name == "" || password == "") {
        return showMessage("Please fill all fields", false);
      }
      let res;
      if (edit) {
        if (formData.password == "") delete formData.password;
        res = await axios_.post("auth/editUser", formData);
      } else {
        res = await axios_.post("auth/createUser", formData);
      }
      if (res?.status == 200) {
        await getusers();
        showMessage("User Created / Updated Successfully", true);
        setShowModal(false);
      } else {
        showMessage("Failed to Create/Update User, Please Try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      <Modal
        visible={showModal}
        title={edit ? "Edit User" : "Add New User"}
        minHeight={"50%"}
        maxWidth="20rem"
        onClose={() => {
          setEdit(false);
          setFormData(initialData);
          setShowModal(false);
        }}
      >
        <form className={styles.form}>
          <Select
            title="Role*"
            name="roles"
            value={formData?.role}
            onChange={(e) => {
              handleChage("role", e.target.value);
            }}
            options={[]}
          />

          <Input
            title="Login Email*"
            value={formData.userId}
            onChange={(e) => {
              handleChage("userId", e.target.value);
            }}
          />
          <Input
            title="Name*"
            value={formData.name}
            onChange={(e) => {
              handleChage("name", e.target.value);
            }}
          />
          <Input
            type="password"
            title="Password*"
            value={formData.password}
            onChange={(e) => {
              handleChage("password", e.target.value);
            }}
          />
          <Select
            title="Account Manager"
            // name="isAccountManager"
            value={formData?.accountManager || ""}
            onChange={(e) => handleChage("accountManager", e.target.value)}
            options={[
              { text: "Yes", value: "Yes" },
              { text: "No", value: "No" },
            ]}
            selectName="select"
          />
          <Button title="Submit" onClick={handleSaveUser} />
        </form>
      </Modal>
      <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
        <div className={styles.tableContainer}>
          {data.length == 0 ? (
            <span>Please Select Dropdown Name</span>
          ) : (
            <div style={{ display: "flex", width: "100%", justifyContent: "flex-end", flexDirection: "column" }}>
              {userPermissonArr[0] === 1 && (
                <Add
                  onClick={() => {
                    setFormData(initialData);
                    setShowModal(true);
                  }}
                />
              )}

              <DataTable data={{ list: data, permissions: userPermissonArr }} showOptions={true} handleEdit={handleEdit} handleDelete={handleDelete} onRefresh={getusers} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Mange_users;
