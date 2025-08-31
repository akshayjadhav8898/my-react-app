import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { camelCaseToEnglish } from "@/util";
import React, { useState, useEffect, useContext } from "react";

const modules = [
  "dashboard",
  "customerList",
  "vendorList",
  "clientScoring",
  "clientVisit",
  "client_Document",
  "client_View",
  "vendor_View",
  "googlForm",
  "dropDown",
  "manageUser",
  "manageTeams",
  "userAccess",
  "resource",
  "vendorDocument",
];
const initialPermission = {};
modules.forEach((mo) => {
  initialPermission[mo] = [0, 0, 0, 0];
});

function UserAccessForm({ permissionArr, selectedUser, setShowModal }) {
  const [permissions, setPermissions] = useState(initialPermission);
  const { showMessage } = useContext(Context);

  const id = selectedUser?._id;
  useEffect(() => {
    getPermissions();
  }, [selectedUser]);

  // GET THE GIVEN PERMISSIONS
  async function getPermissions() {
    try {
      if (selectedUser) {
        const res = await axios_.post("admin/getPermissions");
        const data = res.data.data;
        const selectedUserData = data.filter((ele) => ele?.userId === id);
        const stateData = selectedUserData[0];
        if (stateData) {
          delete stateData?.userId;
          delete stateData?._v;
          delete stateData?._id;
          setPermissions(stateData?.list[0]);
        } else {
          setPermissions(initialPermission);
        }
      } else {
        const initialPermission = {};
        modules.forEach((mo) => {
          initialPermission[mo] = [0, 0, 0, 0];
        });
        setPermissions(initialPermission);
      }
    } catch (e) {
      console.log("Error while getting permissions", e);
    }
  }

  // Handle checkbox changes (toggle values in the array)
  const handleChange = (module, index) => {
    setPermissions((prevPermissions) => ({
      ...prevPermissions,
      [module]: prevPermissions[module]?.map((perm, i) => (i === index ? (perm === 1 ? 0 : 1) : perm)),
    }));
  };

  // HANDLE UPDATE/CREATE ENTRY IN DB
  async function handleSubmit() {
    try {
      const res = await axios_.post("admin/createPermission", { permissions, id });
      if (res.status === 200) {
        showMessage("Permission created / updated successfully", true);
        setShowModal(false);
      } else {
        showMessage("Unable to create / update the permissions", false);
      }
    } catch (e) {
      console.log(e);
      showMessage("An error occurred while updating permissions", false);
    }
  }

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <table style={{ width: "100%", height: "100%" }}>
        <thead>
          <tr>
            <th>Module</th>
            <th>Create</th>
            <th>View</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {modules.map((mod) => {
            return (
              <tr key={mod}>
                <td>{camelCaseToEnglish(mod)}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={permissions[mod]?.[0] === 1} // create (index 0)
                    onChange={() => handleChange(mod, 0)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={permissions[mod]?.[1] === 1} // view (index 1)
                    onChange={() => handleChange(mod, 1)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={permissions[mod]?.[2] === 1} // update (index 2)
                    onChange={() => handleChange(mod, 2)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={permissions[mod]?.[3] === 1} // delete (index 3)
                    onChange={() => handleChange(mod, 3)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.5rem" }}>
        {(permissionArr[0] === 1 || permissionArr[2] === 1) && (
          <button onClick={handleSubmit} style={{ cursor: "pointer" }}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

export default UserAccessForm;
