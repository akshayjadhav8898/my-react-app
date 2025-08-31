"use client";

import React, { useContext, useEffect, useState, useCallback, useMemo } from "react";
import { axios_ } from "@/axios";
import { FcFolder } from "react-icons/fc";
import DataTable from "@/component/DataTable/DataTable";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import { Context } from "@/store/store";
import { FaArrowLeft } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import styles from "./style.module.css";
import { debounce } from "@/util";

function VendorDocument({ docPermissionArr }) {
  // IT IS DOCUMENT SO WE CANNOT UPDATE THE DOCUMENT
  docPermissionArr[2] = 0;
  const [vendorList, setVendorList] = useState([]);
  const [filteredVendorList, setFilteredVendorList] = useState([]);
  const [selected, setSelected] = useState(1);
  const [vendorId, setVendorId] = useState(null);
  const [documents, setDocuments] = useState({ list: [], permissions: docPermissionArr || [0, 0, 0, 0] });
  const [showDelete, setShowDelete] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(undefined);
  const [searchText, setSearchText] = useState("");
  const [company, setCompany] = useState(null);

  const { showMessage } = useContext(Context);

  const handleChange = (e) => {
    setSearchText(e.target.value);
  };
  // Define searchHandler function with useCallback
  const searchHandler = useCallback(() => {
    if (searchText === "") {
      setFilteredVendorList(vendorList);
    } else {
      const filteredArray = vendorList.filter((item) => item.companyName.toLowerCase().includes(searchText.toLowerCase()));
      setFilteredVendorList(filteredArray);
    }
  }, [searchText, vendorList]);

  // Memoize the debounced searchHandler
  const debouncedSearchHandler = useMemo(() => debounce(searchHandler, 900), [searchHandler]);

  useEffect(() => {
    debouncedSearchHandler();
  }, [searchText, debouncedSearchHandler]);

  useEffect(() => {
    getList();
  }, []);

  useEffect(() => {
    getClientDocuments();
  }, [vendorId]);

  const getList = async () => {
    try {
      const res = await axios_.post("/client/getVendors");
      if (res.status === 200) {
        const clients = res.data.data.map((ele) => ({
          companyName: ele.companyName,
          clientId: ele._id,
        }));
        setVendorList(clients);
        setFilteredVendorList(clients);
      }
    } catch (e) {
      console.log(e);
    }
  };

  // companyName

  const getClientDocuments = async () => {
    try {
      if (vendorId) {
        const res = await axios_.post("client/getVendorDocument", { vendorId: vendorId });
        if (res.status === 200) {
          setDocuments((prev) => ({
            ...prev,
            list: res.data.data,
          }));
          if (res.data.data.length === 0) {
            setDocuments({ list: [], permissions: docPermissionArr });
            // setDocuments({ list: [], permissions: [0, 1, 2, 1] });
          }
        }
      }
    } catch (e) {
      console.trace(e);
    }
  };

  const handleClick = async (id, comp) => {
    setCompany(comp);
    setSelected((prev) => prev + 1);
    setVendorId(id);
  };

  const handleDelete = async (col, index) => {
    setDeleteIndex({ col, index });
    setShowDelete(true);
  };

  const deleteRecord = async ({ col, index }) => {
    try {
      let documentName = deleteIndex?.col?.documentFile;
      let documentId = deleteIndex?.col?._id;
      let index = deleteIndex?.index;

      const deleteResponse = await axios_.post("/client/deleteVendorDoc", { documentId, documentName });
      if (deleteResponse.status === 200) {
        setDocuments((prev) => ({
          ...prev,
          list: prev.list.filter((_, ind) => ind !== index),
        }));
        showMessage("Document deleted", true);
        setShowDelete(false);
        setDeleteIndex(undefined);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handlePrev = () => {
    if (selected > 0) {
      setSelected((prev) => prev - 1);
    }
  };

  return (
    <div style={{ margin: "1.5rem" }}>
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord} visible={showDelete} />

      {selected === 1 && (
        <>
          <div>
            <input type="text" value={searchText} placeholder="Search" name="search" className="search" style={{ position: "relative" }} onChange={handleChange} />
            <CiSearch style={{ position: "absolute", left: "10rem", top: "2.7rem", cursor: "pointer" }} />
          </div>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "1rem" }}>
            {filteredVendorList.length > 0 ? (
              filteredVendorList.map((client, index) => (
                <div className={styles.folder} key={index} style={{ textAlign: "center", cursor: "pointer", maxWidth: "5rem" }} onClick={() => handleClick(client.clientId, client?.companyName)}>
                  <FcFolder size={55} />
                  <p style={{ fontSize: "0.8rem" }}>{client.companyName}</p>
                </div>
              ))
            ) : (
              <p style={{ marginTop: "1rem", textAlign: "center", width: "100%" }}>No data to show</p>
            )}
          </div>
        </>
      )}

      {selected === 2 && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", marginBottom: "1rem", textAlign: "center", alignItems: "center", gap: "1rem" }}>
            <div className={`${selected === 1 ? styles.hide : styles.flex}`} style={{ gap: "0.8rem", marginBottom: "0.5rem", alignItems: "center", cursor: "pointer" }} onClick={handlePrev}>
              <FaArrowLeft style={{ cursor: "pointer" }} name="left" />
              <p style={{ fontSize: "0.9rem" }}>Back</p>
            </div>

            <div>
              <input type="text" value={searchText} placeholder="Search" name="search" className="search" style={{ position: "relative", marginBottom: "1rem" }} onChange={handleChange} />
              <CiSearch style={{ position: "absolute", left: "14rem", top: "2.7rem", cursor: "pointer" }} />
              <p>{}</p>
            </div>
          </div>
          <div style={{ marginBottom: "2rem", fontWeight: "bold" }}>
            <h2> Documents of {company}</h2>
          </div>
          {documents?.list?.length > 0 ? (
            <DataTable data={documents} showOptions={true} itemsPerPage={20} onRefresh={getClientDocuments} handleDelete={handleDelete} handleEdit={() => {}} />
          ) : (
            <div style={{ width: "75vw", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <h2>No Document to show</h2>
            </div>
          )}{" "}
        </div>
      )}
    </div>
  );
}

export default VendorDocument;
