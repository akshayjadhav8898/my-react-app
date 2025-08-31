import React, { useContext } from "react";
import { FaUnlockAlt, FaUserLock } from "react-icons/fa";
import Input from "../Input/Input";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";

function UserList({ users = [], handleAccesClick = () => {}, getUsers, handleAccountManger_Wise_View }) {
  const { showMessage, setUser } = useContext(Context);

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

  async function handleChnage(e, user) {
    try {
      const { name, value, checked } = e.target;
      const res = await axios_.post("client/saveBtnAccess", { userId: user?._id, name, checked });
      if (res?.status === 200) {
        verifyuser();
        showMessage("Access updated Successfully", true);
        getUsers();
      } else {
        showMessage("Failed to update Access", false);
      }
    } catch (e) {
      console.log(e);
      showMessage("Failed to update Access", false);
    }
  }

  return (
    <div style={{ marginTop: "1rem" }}>
      {users?.length > 0 && (
        <div>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th> Manage Access</th>
                <th> Manage Client View</th>
                <th>Print Access</th>
                <th>Download Access</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, ind) => {
                const { download = false, print = false } = user?.BtnAccess?.permissions || {};
                return (
                  <tr key={ind}>
                    <td>{user.name}</td>
                    <td style={{ cursor: "pointer" }} onClick={() => handleAccesClick(user)}>
                      <FaUnlockAlt size={15} />
                    </td>
                    <td style={{ cursor: "pointer" }} onClick={() => handleAccountManger_Wise_View(user)}>
                      <FaUserLock size={18} />
                    </td>
                    <td style={{ cursor: "pointer" }}>
                      <input type="checkbox" checked={print} onChange={(e) => handleChnage(e, user)} name="print" />
                    </td>
                    <td style={{ cursor: "pointer" }}>
                      {" "}
                      <input type="checkbox" checked={download} onChange={(e) => handleChnage(e, user)} name="download" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserList;
