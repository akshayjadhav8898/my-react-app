"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
import styles from "./style.module.css";
import Modal from "@/component/Modal/Modal";
import { Context } from "@/store/store";
import DataTable from "@/component/DataTable/DataTable";
import DeleteModal from "@/component/DeleteModal/DeleteModal";
import axios from "axios";
import { axios_ } from "@/axios";
import { FaSlack } from "react-icons/fa";

function GForm({ formPermissins }) {
  const [visitData, setVisitData] = useState();
  const [showModal, setShowModal] = useState(false);
  const [record, setRecord] = useState({ formName: "", formUrl: "" });
  const [editRecord, setEditRecord] = useState(false);
  const [formList, setFormList] = useState({
    list: [],
    permissions: formPermissins,
  });
  // { formName: "Client Visit Form", formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScKsAys7UlY4zOotLKdoN5Pf1EAd1fxtSUBdqgBf18NFJ22pQ/viewform" }
  const [showDelete, setShowDelete] = useState(false);

  const { showMessage } = useContext(Context);

  const nameRef = useRef(null);
  const linkRef = useRef(null);

  useEffect(() => {
    getFormData();
  }, []);

  async function getFormData() {
    try {
      const data = await axios_.post("common/getFormData");

      setFormList((prev) => {
        let obj = { ...prev };
        obj.list = [...data.data.data];
        return obj;
      });
    } catch (e) {
      console.log("Error while fetching google form data", e);
    }
  }

  async function handleForm(e) {
    e.preventDefault();
    // if user want to edit then dont create the new entry just update it with index.
    if (editRecord) {
      let recordId = editRecord._id;
      let formData = {};
      formData.formName = nameRef.current.value;
      formData.formUrl = linkRef.current.value;
      const res = await axios_.post("common/updateForm", { recordId, formData });
      if (res.status === 200) {
        showMessage("Form updated successfully", true);
        setShowModal(false);

        nameRef.current.value = "";
        linkRef.current.value = "";

        // so that state will update in FE
        getFormData();
        return;
      }
    } else {
      let formData = {};
      formData.formName = nameRef.current.value;
      formData.formUrl = linkRef.current.value;
      const res = await axios_.post("common/uploadForm", { formData });

      if (res.status === 200) {
        setFormList((prev) => {
          const newList = [...prev.list, res.data.data];
          return {
            ...prev,
            list: newList,
          };
        });
        showMessage("Form Sybmitted successfully", true);
        setShowModal(false);
        nameRef.current.value = "";
        linkRef.current.value = "";
      } else {
        setShowModal(false);
        showMessage("Failed to save", false);
      }
    }
  }
  async function deleteRecord(rec) {
    //find out the clicked list obj from formList and delete them.
    // formList.list
    try {
      let formId = record._id;
      const res = await axios_.post("common/deleteForm", { formId });
      if (res.status === 200) {
        setFormList((prev) => {
          let obj = { ...prev };
          obj.list = obj.list.filter((item) => item._id !== formId);
          return obj;
        });
        setShowDelete(false);
        showMessage("Form Deleted Successfylly", true);
      } else {
        showMessage("Failed to delete", false);
        setShowDelete(false);
      }
    } catch (e) {
      console.log("Error while deleting google Form", e);
    }
  }
  function handleDelete(rec) {
    setRecord(rec);
    setShowDelete(true);
  }
  function handleFormEdit(rec, index) {
    //clicked data so first we need to store this data into db and the we need to update in db also
    setEditRecord(rec);
    nameRef.current.value = rec.formName;
    linkRef.current.value = rec.formUrl;
    setShowModal(true);
  }

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord} visible={showDelete} />
      <Modal visible={showModal} maxWidth="40%" minHeight="40%" title="Add Form" onClose={() => setShowModal(false)}>
        <form className={styles.modalForm}>
          <input type="text" ref={nameRef} placeholder="Enter form name" />
          <input type="text" ref={linkRef} placeholder="Enter form link" />
          <input type="button" value="Save" onClick={(e) => handleForm(e)} />
        </form>
      </Modal>
      <div onClick={() => setShowModal(true)} style={{ display: "flex", justifyContent: "flex-end", width: "95%", color: "var(--gold)", cursor: "pointer" }}>
        {formPermissins[0] === 1 && <p>Add New Form</p>}
      </div>
      <div className={styles.formContainer}>
        <DataTable data={formList} handleDelete={handleDelete} handleEdit={handleFormEdit} />
        {/* {formList?.list?.map((form) => {
            return (
              <div style={{ display: "flex ", gap: "0.5rem", fontSize: "0.9rem" }}>
                <p>{form.formName}</p>
                <a href={form.formUrl} target="_blank">
                  Open
                </a>
              </div>
            );
          })} */}
      </div>
    </div>
  );
}

export default GForm;
