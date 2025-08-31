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
import Loader from "@/component/Loader/Loader";
import Save from "@/component/SaveItem/Save";

function Manage_Teams({ teamPermissionArr }) {
  teamPermissionArr[2] = 0;
  const [teamName, setTeamName] = useState("");
  const [selected, setSelected] = useState("");
  const [tableData, setTableData] = useState([]);
  const [options, setOptions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showTeamMemberModal, setShowTeamMemberModal] = useState(false);
  const [selectedTeamMember, setSelectedTeamMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { showMessage } = useContext(Context);

  async function getUnAssignedUsers() {
    try {
      let res = await axios_.post("admin/getUnAssignedUsers");

      if (res.status === 200) {
        setUsers(res.data.data);
        setLoading(false);
      } else {
        setUsers([]);
        setLoading(false);
      }
    } catch (e) {}
  }

  async function handleDelete(record) {
    // return console.log("record To Delete", record);
    try {
      let res = await axios_.post("admin/deleteTeamsMember", {
        team: selected,
        member: record._id,
      });
      if (res.status == 200) {
        setTableData((prev) => {
          let obj = { ...prev };
          let list = obj.list.filter((item) => item._id != record._id);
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
      let { _id } = e.target.data.data;
      setSelected(_id);
      let res = await axios_.post("admin/getTeamsMembers", { value: _id });
      if (res?.status == 200) {
        setTableData((prev) => {
          if (res?.data?.data?.length > 0) {
            return {
              list: res?.data?.data?.map((member) => {
                return member?.member;
              }),
              permissions: teamPermissionArr,
              // permissions: [1, 0, 0, 1],
            };
          } else {
            return [];
          }
        });
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function submitTeamName() {
    try {
      let data = { displayName: teamName, name: toCamelCase(teamName) };
      let res = await axios_.post("admin/addTeams", data);
      if (res.status == 200) {
        setShowModal(false);
        showMessage("Success", true);
        getTeams();
      } else {
        showMessage("Failed, Please try again", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function submitTeamMembers() {
    try {
      let res = await axios_.post("admin/addTeamsMembers", selectedTeamMember);
      if (res.status == 200) {
        showMessage("Success", true);
        setShowTeamMemberModal(false);
        handleChage({ target: { value: selected } });
      }
    } catch (e) {
      console.log(e);
    }
  }
  function selectTeamMember(checked, member) {
    if (checked) {
      setSelectedTeamMembers((prev) => {
        return [...prev, { name: selected, member: member._id }];
      });
    } else {
      setSelectedTeamMembers((prev) => {
        return prev.filter((mem) => mem.member != member._id);
      });
    }
  }

  return (
    <>
      {/* Add Team member modal */}
      <Modal
        visible={showTeamMemberModal}
        title={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            Add Team Member
            {users.length > 0 && (
              <span style={{ display: "flex" }}>
                <Save onClick={submitTeamMembers} />
              </span>
            )}
          </div>
        }
        maxWidth="50rem"
        onClose={() => {
          setShowTeamMemberModal(false);
        }}
      >
        <div className={styles.container}>
          <p>Select User(s) </p>
          {loading ? (
            <Loader />
          ) : users.length == 0 ? (
            <p>No Unassigned user found</p>
          ) : (
            <table style={{ width: "100%" }}>
              {users.map((user) => {
                return (
                  <tr>
                    <td>
                      <input type="checkbox" onChange={(e) => selectTeamMember(e.target.checked, user)} />
                    </td>
                    <td>{user.name}</td>
                    <td>{user.userId}</td>
                    <td>{user.role}</td>
                  </tr>
                );
              })}
            </table>
          )}
        </div>
      </Modal>

      <Modal visible={showModal} title="Add New Team" onClose={() => setShowModal(false)} maxWidth="30rem">
        <div className="fullFlex">
          <Input
            value={teamName}
            showTitle={false}
            title="Enter Team name"
            onChange={(e) => {
              setTeamName(e.target.value);
            }}
          />
          <Button title={"Submit"} onClick={submitTeamName} />
        </div>
      </Modal>
      <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
        <div style={{ display: "flex", gap: "5px" }}>
          <Select name="teams" onChange={handleChage} title="Select Team Name" api="/admin/getTeams" />
          {teamPermissionArr[0] === 1 && (
            <Add
              style={{ alignItems: "flex-start", paddingTop: "5px" }}
              onClick={() => {
                setShowModal(true);
              }}
            />
          )}
        </div>
        <div className={styles.tableContainer}>
          {tableData.length == 0 && selected == "" ? (
            <span style={{ fontSize: "12px" }}>Please Select Team Name</span>
          ) : (
            <div
              style={{
                display: "flex",
                width: "100%",
                flexDirection: "column",
              }}
            >
              {teamPermissionArr[0] === 1 && (
                <Add
                  title="Add Team Member"
                  onClick={() => {
                    getUnAssignedUsers();
                    setShowTeamMemberModal(true);
                  }}
                />
              )}

              <DataTable data={tableData} showOptions={false} handleDelete={handleDelete} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Manage_Teams;
