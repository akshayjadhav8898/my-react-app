"use client";
import { axios_ } from "@/axios";
import styles from "./sytyle.module.css";
import { useCallback, useContext, useEffect, useState } from "react";
import Modal from "@/component/Modal/Modal";
import UserAccessForm from "@/component/UserAccessForm";
import Tabs from "@/component/tabs/tabs";
import Tab from "@/component/tab/tab";
import TabAccess from "@/component/TabAccess/TabAccess";
import TableAccess from "@/component/TableAccess/TableAccess";
import UserList from "@/component/UserList/UserList";
import ClinetListForTag from "@/component/ClientList/ClientList";
import { Context } from "@/store/store";
import ClientList from "@/component/ClientList/ClientList";
import { MdHeight } from "react-icons/md";
import UserListWithCheck from "@/component/UserListWithCheck/UserListWithCheck";

const tags = [{ name: "imp", title: "Important client" }, { name: "block", title: "Block Client" }, , { name: "visited", title: "Visited Client" }];

function Manage_Access({ permissionArr }) {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAccountMangerViewModal, setShowAccountMangerWiseViewModal] = useState(false);

  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    try {
      let res = await axios_.post("admin/getusers");
      // const per = await axios_.post("client/permissionMapping");
      if (res.status === 200) {
        setUsers(res?.data?.data);
      }
    } catch (e) {
      console.log(e);
    }
  }
  function handleAccesClick(user) {
    setShowModal(true);
    setSelectedUser(user);
  }
  async function handleAccountManger_Wise_View(userRecord) {
    try {
      setSelectedUser(userRecord);
      setShowAccountMangerWiseViewModal(true);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className={styles.container}>
      <Modal visible={showModal} maxWidth="90%" minHeight="80%" title={`Add Permissions for ${selectedUser?.name}`} onClose={() => setShowModal(false)}>
        <Tabs>
          <Tab title="User Access">
            <UserAccessForm permissionArr={permissionArr} selectedUser={selectedUser} setShowModal={setShowModal} />
          </Tab>
          <Tab title="Tab Access">
            <TabAccess permissionArr={permissionArr} selectedUser={selectedUser} setShowModal={setShowModal} />
          </Tab>
          <Tab title="Table Access">
            <TableAccess permissionArr={permissionArr} selectedUser={selectedUser} setShowModal={setShowModal} />
          </Tab>
        </Tabs>
      </Modal>

      {/* ACCOUNT MANGER WISE VIEW ACCESS */}
      <Modal visible={showAccountMangerViewModal} title={`Add permission for ${selectedUser?.name}`} onClose={() => setShowAccountMangerWiseViewModal(false)} maxWidth="40%" minHeight="80%">
        <UserListWithCheck users={users} selectedUser={selectedUser} setShowModal={setShowAccountMangerWiseViewModal} />
      </Modal>

      {/*  */}
      <UserList handleAccesClick={handleAccesClick} users={users} getUsers={getUsers} handleAccountManger_Wise_View={handleAccountManger_Wise_View} />
      <ClientList />
    </div>
  );
}

export default Manage_Access;
