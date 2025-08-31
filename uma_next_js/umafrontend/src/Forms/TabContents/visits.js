import Select from "@/component/Select/Select";
import React, { useContext, useEffect, useState } from "react";
import { BsPencil } from "react-icons/bs";
import { FcClearFilters } from "react-icons/fc";
import styles from "./../style.module.css";
import Modal from "@/component/Modal/Modal";
import InputRow from "@/component/InputRow/InputRow";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import { Context } from "@/store/store";
import { MdDelete } from "react-icons/md";
import { axios_ } from "@/axios";
import { dateFormat, hasAccess, hasPermission } from "@/util";
// let visit = [
//   {
//     _id: 1,
//     clientName: "Rajan",
//     dateofVisit: "10-May-2024",
//     visitors: "Rajan, Shiv, Sonveer",
//     visitOutcome: "Qutotation",
//     remark: "Client want to show us a new design on next visit, this is just extra line to see how big commnets will look like in FE",
//     feedback: "this is client feedback. he want faster delivery",
//   },
//   {
//     _id: 2,
//     clientName: "Rajan",
//     dateofVisit: "10-May-2024",
//     visitors: "Rajan, Shiv, Sonveer",
//     visitOutcome: "Qutotation",
//     remark: "Client want to show us a new design on next visit, this is just extra line to see how big commnets will look like in FE",
//     feedback: "this is client feedback. he want faster delivery",
//   },
//   {
//     _id: 3,
//     clientName: "Rajan",
//     dateofVisit: "10-May-2024",
//     visitors: "Rajan, Shiv, Sonveer ,  commnets will ,Sonveer ,delivery , Shiv, Sonveer ,  commnets will ,Sonveer ,delivery",
//     visitOutcome: "Qutotation",
//     remark: "Client want to show us a new design on next visit, this is just extra line to see how big commnets will look like in FE",
//     feedback: "this is client feedback. he want faster delivery",
//   },
// ];
function Visits({ record }) {
  const [visits, setVisits] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [edit, setEDit] = useState(false);
  const [index, setIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visitForm, setVisitForm] = useState({
    companyName: "",
    dateofVisit: "",
    visitedBy: "",
    visitOutcome: "",
    visitRemark: "",
    feedback: "",
  });
  const { showMessage, permissonArr } = useContext(Context);

  //get Visist by clinet email

  useEffect(() => {
    getVisits();
  }, [record]);

  //api needs to implement
  async function getVisits() {
    try {
      const id = record?._id;
      const data = await axios_.post("client/getVisits", { id });
      if (data.status === 200) {
        setVisits(data.data.data);
      }
    } catch (e) {
      console.log(e);
    }
  }

  //Edit visit
  async function handleVisitEdit(visitObj, index) {
    setEDit(true);
    setVisitForm(visitObj);
    setIndex(index);
    setShowModal(true);
  }

  //Delete visit
  async function handleDelete(visitObj, ind) {
    //make an aoi call with visit id and delete this
    // setVisits((prev) => {
    //   let arr = [...prev];

    // });
    try {
      const res = await axios_.post("client/deleteVisit", { visitId: visitObj?._id });
      if (res.status === 200) {
        showMessage("Visite deleted successfully", true);
        setVisits((prev) => {
          let arr = [...prev];
          arr.splice(ind, 1);
          return arr;
        });
      }
    } catch (e) {
      showMessage("Error while deleting visit", false);
    }
  }

  function handleChange(e) {
    setVisitForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // Save New Visist Or Save Edited Visit
  async function handleSave() {
    if (visitForm.visitedBy == "" || visitForm.visitRemark == "") {
      showMessage("Please fill all the fields. and try again", false);
      return;
    }

    //check for edit state
    if (edit) {
      let newVisit = visitForm;
      //make an api call to update the visit in be
      const clientId = record._id;
      newVisit.clientId = clientId;

      const response = await axios_.post("client/updateVisit", { clientId, newVisit });
      if (response.status === 200) {
        setVisits((prev) => {
          let arr = [...prev];
          arr.splice(index, 1, newVisit);
          return arr;
        });
        showMessage("Visit updated successfully", true);
        setShowModal(false);
        setIndex(null);
        setEDit(false);
        setVisitForm({
          companyName: "",
          dateofVisit: "",
          visitedBy: "",
          visitOutcome: "",
          visitRemark: "",
          feedback: "",
        });
        return;
      } else {
        showMessage("Failed to update visit ", false);
        setShowModal(false);
        setIndex(null);
        setEDit(false);
        setVisitForm({
          companyName: "",
          dateofVisit: "",
          visitedBy: "",
          visitOutcome: "",
          visitRemark: "",
          feedback: "",
        });
        return;
      }
    } else {
      //  MEANS WE WANT TO CREATE  THE NEW VISIT --> NO EDIT
      const visit = visitForm;
      visit.mail = record?.email;
      visit.clientId = record?._id;

      const res = await axios_.post("client/createVisit", { visit });
      if (res.status === 200) {
        showMessage("Visit created Successfully", true);
        setVisits((prev) => {
          return [...prev, visitForm];
        });
        setShowModal(false);
      } else {
        showMessage("Unable to create visit. Please try again", false);
        setShowModal(false);
      }
    }
  }
  function handleAddVisist() {
    setEDit(false);
    setVisitForm({
      companyName: "",
      dateofVisit: "",
      visitedBy: "",
      visitOutcome: "",
      visitRemark: "",
      feedback: "",
    });
    setIndex(null);
    setShowModal(true);
  }
  function handleFilterChange() {
    setSearchQuery(e.target.value);
  }

  function handleFilter() {}

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <Modal title="Add/Update Visit" visible={showModal} onClose={() => setShowModal(false)} maxWidth="90%" minHeight="90%">
        <InputRow col={2}>
          <Input type="text" name="visitedBy" title="Visitor" value={visitForm?.visitedBy} onChange={handleChange} />
          <Input type="date" name="dateofVisit" title="Date of visit" value={visitForm?.dateofVisit} onChange={handleChange} />
          <Input type="text" name="visitOutcome" title="visit Outcome" value={visitForm?.visitOutcome} onChange={handleChange} />
          <Input type="text" name="visitRemark" title="Visit Remark" value={visitForm?.visitRemark} onChange={handleChange} />
          <Input type="text" name="feedback" title="Feedback" value={visitForm?.feedback} onChange={handleChange} />
          {hasAccess(2, permissonArr) && <Button title={"Submit"} onClick={handleSave} />}
        </InputRow>
      </Modal>
      <div style={{ display: "flex", height: "4rem", alignItems: "center", paddingLeft: "2rem", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Select title="Visitor" name="user" value={searchQuery} onChange={handleFilterChange} />
          <FcClearFilters size={20} style={{ cursor: "pointer" }} onClick={handleFilter} />
        </div>
      </div>

      <div style={{ color: "var(--gold)", fontSize: "12px", display: "flex", justifyContent: "flex-end", width: "98%", margin: "0.5rem", cursor: "pointer" }}>
        {hasPermission(permissonArr, "Create_Update") && <span onClick={() => handleAddVisist()}>Add Visit</span>}
      </div>
      <div className={styles.mouTable} style={{ maxHeight: "32rem" }}>
        <table style={{ width: "100%" }}>
          <tr>
            <th>Date</th>
            <th>Visitor(s)</th>
            <th>Visit Outcome</th>
            <th>Remark</th>
            <th>Feedback</th>
            <th>Action</th>
          </tr>
          {visits?.length ? (
            visits.map((visit, index) => {
              return (
                <tr>
                  <td>{dateFormat(visit.dateofVisit, false)}</td>
                  <td>
                    <span style={{ display: "flex", gap: "5px", justifyContent: "center", alignItem: "center", flexWrap: "wrap" }}>
                      {visit?.visitedBy?.split(",").map((visitor, index) => {
                        return visitor !== "" ? <span className={styles.chip}>{visitor}</span> : <span>No Information</span>;
                      })}
                    </span>
                  </td>
                  <td>
                    <span>{visit.visitOutcome}</span>
                  </td>
                  <td style={{ textAlign: "left", lineHeight: "15px", paddingInline: "15px" }}>{visit.visitRemark}</td>
                  <td style={{ textAlign: "left", lineHeight: "15px", paddingInline: "15px" }}>
                    <span>{visit.feedback}</span>
                  </td>

                  <td>
                    <BsPencil size={13} color="var(--gold)" style={{ cursor: "pointer" }} onClick={() => handleVisitEdit(visit, index)} />
                    {permissonArr[3] === 1 && <MdDelete size={15} color="red" style={{ cursor: "pointer", marginLeft: "0.7rem" }} onClick={() => handleDelete(visit, index)} />}{" "}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={20}>No Visits by now</td>
            </tr>
          )}
        </table>
      </div>
    </div>
  );
}

export default Visits;
