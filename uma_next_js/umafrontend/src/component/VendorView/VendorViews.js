"use client";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import React, { useContext, useEffect, useState } from "react";
import { BsCheckLg, BsCrosshair, BsTable } from "react-icons/bs";
import { FaArrowLeft } from "react-icons/fa";
import styles from "./style.module.css";
import { useRouter } from "next/navigation";
import { Context } from "@/store/store";
import { IoClose } from "react-icons/io5";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import Vendor_View_Folders from "../Vendor_View_Folders/Vendor_View_Folders";
import Show_Vendor_View from "../Show_Vendor_View/Show_Vendor_View";
function VendorViews() {
  const [folders, setFolders] = useState([]);
  const [selected, setSelected] = useState(1);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteView, setDeleteView] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewPermissions, setviewPermissions] = useState([1, 1, 1, 1]);
  const [selectedView, setSelectedView] = useState({});
  const { showMessage } = useContext(Context);

  const router = useRouter();

  useEffect(() => {
    getViews();
  }, []);

  // GET ALL THE VENDOR VIEWS
  async function getViews() {
    const data = await axios_.post("client/getAllVendorViews");
    const fold = data.data.data;
    const uniqueClients = fold.reduce((acc, current) => {
      if (!acc.some((item) => item.viewName === current.viewName)) {
        acc.push(current);
      }

      return acc;
    }, []);
    setFolders(uniqueClients);
  }
  function handleClick(viewRecord) {
    setSelectedView(viewRecord);
    setSelected(2);
  }
  function handlerFunction(fold) {
    setShowDelete(true);
    setDeleteView(fold);
  }
  async function handleFolderDelete() {
    setShowDelete(false);
    try {
      const res = await axios_.post("client/deleteVendorView", { id: deleteView?._id });
      if (res.status == 200) {
        let updatedFolders = folders.filter((ele) => ele._id !== deleteView?._id);
        setFolders(updatedFolders);
        setDeleteView(null);
        showMessage("View Folder deleted successfully", true);
      } else {
        showMessage("Unable to delete folder", false);
      }
    } catch (e) {
      console.log(e);
    }
  }
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
        <Spinner />
      </div>
    );
  }
  return (
    <div>
      <DeleteModal handleCancel={setShowDelete} handleDelete={handleFolderDelete} visible={showDelete} />
      <Vendor_View_Folders visible={selected} handlerFunction={handlerFunction} viewPermissions={viewPermissions} handleClick={handleClick} folders={folders} />
      <Show_Vendor_View visible={selected} setSelected={setSelected} selectedView={selectedView} />
    </div>
  );
}

export default VendorViews;
