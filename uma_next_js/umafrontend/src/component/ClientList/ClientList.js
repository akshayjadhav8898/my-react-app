import { axios_ } from "@/axios";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Pagination from "../Pagination/Pagination";
import { FaUserTag } from "react-icons/fa";

function ClientList() {
  const [clients, setClients] = useState(false);
  const [totalClients, setTotalClients] = useState();
  const [page, setPage] = useState(1);

  useEffect(() => {
    getTagedClients();
  }, [page]);
  async function getTagedClients() {
    try {
      const res = await axios_.post(`client/getTagedClients?page=${page}&&limit=${10}`);
      if (res.status === 200) {
        setClients(res?.data?.data.response);
        setTotalClients(res?.data?.data.totalDocuments);
      }
    } catch (e) {
      console.log(e);
    }
  }
  function handleClick(action) {
    const totalPages = Math.ceil(totalClients / 20); // Assuming 20 clients per page
    if (action === "inc") {
      if (page < totalPages) {
        setPage((prev) => prev + 1);
      }
    } else {
      if (page > 1) {
        setPage((prev) => prev - 1);
      }
    }
    // action === "inc" ? setPage((prev) => prev + 1) : setPage((prev) => prev - 1);
    // return clients.slice;
  }

  async function handleCheckBoxChange(e, record, index) {
    try {
      const { value, name, checked } = e.target;
      const response = await axios_.post("admin/updateMouAccess", { name, checked, clientId: record?._id });

      if (response.status === 200) {
        getTagedClients();
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div>
      <Pagination totalClients={totalClients} page={page} handleClick={handleClick} />
      {clients?.length ? (
        <table>
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Enable Mou</th>
              <th>Enable JobWork Mou</th>
            </tr>
          </thead>
          <tbody>
            {clients.length &&
              clients?.map((cli, ind) => {
                return (
                  <tr key={ind}>
                    <td>{cli?.companyName}</td>
                    <td style={{ cursor: "pointer" }}>
                      <input type="checkbox" name="showMou" checked={cli?.showMou} onChange={(e) => handleCheckBoxChange(e, cli, ind)} />
                    </td>
                    <td style={{ cursor: "pointer" }}>
                      <input type="checkbox" name="showJobWorkMou" checked={cli?.showJobWorkMou} onChange={(e) => handleCheckBoxChange(e, cli, ind)} />
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}

export default ClientList;
