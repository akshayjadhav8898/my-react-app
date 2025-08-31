"use client";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import React, { useContext, useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import styles from "./style.module.css";
import { useRouter } from "next/navigation";
import { Context } from "@/store/store";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import Spinner from "../Spinner/Spinner";
import ViewFolders from "./ViewFolders";
import ShowView from "./ShowView";
function ViewsComponent() {
  const [selected, setSelected] = useState(1);
  const [folders, setFolders] = useState([]);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(undefined);
  const [deleteView, setDeleteView] = useState(null);
  const [selectedView, setSelectedView] = useState({});
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const { showMessage, viewPermissions } = useContext(Context);

  useEffect(() => {
    getViews();
  }, []);

  // get tha all views and make unque folder based on the state
  async function getViews() {
    try {
      setLoading(true);
      const data = await axios_.post("client/getAllViews");
      const fold = data.data.data;
      const views = fold.reduce((acc, current) => {
        if (!acc.some((item) => item.viewName === current.viewName)) {
          acc.push(current);
        }
        setLoading(false);
        return acc;
      }, []);
      setFolders(views);
    } catch (e) {
      console.log(e);
    }
  }

  //render the selected tbale if user click on the view folder
  function handleFolderClick(viewRecord) {
    setSelectedView(viewRecord);
    setSelected(2);
    // router.push(`view/${foldObj.viewName}`);
    // handleClientFilter(foldObj?.searchQuery);
  }

  //Delete View
  async function deleteRecord() {
    try {
      //get if form fold and delete it from be
      const res = await axios_.post("client/deleteView", { id: deleteView?._id });
      if (res.status === 200) {
        setFolders((prev) => {
          let arr = [...prev];
          return arr.filter((ele) => ele._id !== deleteView._id);
        });
        showMessage("View Deleted Successfully", true);
      } else {
        showMessage("Failde to delete view", false);
      }

      setShowDelete(false);
    } catch (e) {
      console.log(e);
    }
  }
  function handlerFunction(fold) {
    setShowDelete(true);
    setDeleteView(fold);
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
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord.bind(this, deleteIndex)} visible={showDelete} />
      <ViewFolders visible={selected} handlerFunction={handlerFunction} viewPermissions={viewPermissions} handleClick={handleFolderClick} folders={folders} />
      <ShowView visible={selected} setSelected={setSelected} selectedView={selectedView} />
    </div>
  );
}

export default ViewsComponent;
