import React, { useState } from "react";
import styles from "./style.module.css";

function PrintContactList({ contact = [], handlePrint, setSelectedContact }) {
  function handleChange(e, contact) {
    const { checked } = e.target;
    checked ? setSelectedContact((prev) => [...prev, contact]) : setSelectedContact((prev) => prev.filter((rec) => rec?._id !== contact?._id));
  }
  function getValue(rec) {
    contact.forEach((con) => {
      con?._id === rec?._id;
    });
  }
  return (
    <>
      {contact?.length > 0 ? (
        <table className={styles.tbl}>
          <tbody>
            <tr>
              <th>Select</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Mobile Number</th>
              {/* <th>Alternate Mobile</th> */}
              <th>Mail</th>
              <th> city </th>
              <th> state </th>
              <th> country </th>
            </tr>
          </tbody>
          <tbody>
            {contact?.length > 0 &&
              contact?.map((cont, ind) => {
                return (
                  <tr key={cont + ind}>
                    <td className={styles.td}>
                      <input type="checkbox" value={() => getValue(cont)} onClick={(e) => handleChange(e, cont)} className={styles.td} />
                    </td>
                    <td>{cont?.name}</td>
                    <td>{cont?.designation}</td>
                    <td>{cont?.mobile_Number}</td>
                    {/* <td>{cont?.alternate_Mobile_Number}</td> */}
                    <td>{cont?.mail}</td>
                    <td>{cont?.city}</td>
                    <td>{cont?.state}</td>
                    <td>{cont?.country}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      ) : (
        <p>No contacts</p>
      )}
    </>
  );
}

export default PrintContactList;
