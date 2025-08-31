import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { camelCaseToEnglish } from "@/util";
import React, { useState, useEffect, useContext } from "react";
import styles from "./style.module.css";

const modules = ["View"];
const initialPermission = {};
modules.forEach((mo) => {
  initialPermission[mo] = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
});

function TabAccess({ permissionArr, selectedUser, setShowModal }) {
  // const [clientTabPermissions, setClientTabPermissions] = useState(initialPermission);
  const { showMessage, clientTabPermissions, setClientTabPermissions } = useContext(Context);

  const id = selectedUser?._id;
  useEffect(() => {
    getPermissions();
  }, [selectedUser]);

  // GET THE GIVEN PERMISSIONS
  async function getPermissions() {
    try {
      if (selectedUser) {
        const res = await axios_.post("admin/getTabPermission");
        const data = res.data.data;
        const selectedUserData = data?.filter((ele) => ele?.userId === id);
        const stateData = selectedUserData[0];
        if (stateData) {
          delete stateData?.userId;
          delete stateData?._v;
          delete stateData?._id;
          setClientTabPermissions(stateData?.list[0]);
        } else {
          setClientTabPermissions(initialPermission);
        }
      } else {
        const initialPermission = {};
        modules.forEach((mo) => {
          initialPermission[mo] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        });
        setClientTabPermissions(initialPermission);
      }
    } catch (e) {
      console.log("Error while getting clientTabPermissions", e);
    }
  }

  // Handle checkbox changes (toggle values in the array)
  // const handleChange = (module, index) => {
  //   //NEED TO CHANGE THE 11 INDEX FROM DB
  //   setClientTabPermissions((prevPermissions) => ({
  //     ...prevPermissions,
  //     [module]: prevPermissions[module]?.map((perm, i) => (i === index ? (perm === 1 ? 0 : 1) : perm)),
  //   }));
  // };

  const handleChange = (module, index) => {
    setClientTabPermissions((prev) => {
      let obj = { ...prev };
      obj.View = [...obj.View];
      obj.View[index] = obj?.View[index] === 1 ? 0 : 1;
      return obj;
    });
  };

  // HANDLE UPDATE/CREATE ENTRY IN DB
  async function handleSubmit() {
    try {
      const res = await axios_.post("admin/createTabPermission", { clientTabPermissions, id });

      if (res.status === 200) {
        showMessage("Permission created / updated successfully", true);
        setShowModal(false);
      } else {
        showMessage("Unable to create / update the clientTabPermissions", false);
      }
    } catch (e) {
      console.log(e);
      showMessage("An error occurred while updating clientTabPermissions", false);
    }
  }

  return (
    <div className={styles.tbl} style={{ width: "100%", height: "100%", overflowY: "auto" }}>
      <table style={{ width: "100%", height: "100%", overflowX: "auto" }}>
        <thead>
          <tr>
            <th>Action</th>
            <th>Info </th>
            <th>KYC</th>
            <th>Mou</th>
            <th>JobWork Mou</th>
            <th>Visits</th>
            <th>Order\Quot Instruction</th>
            <th>MFG Instruction</th>
            <th>Dispatch Instruction</th>
            <th>Client Preference</th>
            <th>Client Document</th>
            <th>Client Scoring</th>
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
                    checked={clientTabPermissions[mod]?.[0] === 1} // create (index 0)
                    onChange={() => handleChange(mod, 0)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[1] === 1} // view (index 1)
                    onChange={() => handleChange(mod, 1)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[2] === 1} // update (index 2)
                    onChange={() => handleChange(mod, 2)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[3] === 1} // delete (index 3)
                    onChange={() => handleChange(mod, 3)}
                    style={{ cursor: "pointer" }}
                  />
                </td>

                {/*  */}
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[4] === 1} // create (index 0)
                    onChange={() => handleChange(mod, 4)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[5] === 1} // view (index 1)
                    onChange={() => handleChange(mod, 5)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[6] === 1} // update (index 2)
                    onChange={() => handleChange(mod, 6)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[7] === 1} // delete (index 3)
                    onChange={() => handleChange(mod, 7)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[8] === 1} // update (index 2)
                    onChange={() => handleChange(mod, 8)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[9] === 1} // delete (index 3)
                    onChange={() => handleChange(mod, 9)}
                    style={{ cursor: "pointer" }}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={clientTabPermissions[mod]?.[10] === 1} // delete (index 3)
                    onChange={() => handleChange(mod, 10)}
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

export default TabAccess;

// TabAccess
