import React, { useContext, useEffect, useRef, useState } from "react";
import styles from "./style.module.css";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import { BsPrinter, BsSave } from "react-icons/bs";
import InputRow from "@/component/InputRow/InputRow";
import Input from "@/component/Input/Input";
import { hasPermission, uploadFile } from "@/util";
import DataTable from "@/component/DataTable/DataTable";
import Spinner from "@/component/Spinner/Spinner";
import Loader from "@/component/Loader/Loader";
import MainLoader from "@/component/MainLoader/MainLoader";
import { useReactToPrint } from "react-to-print";
import Mfg_Ins_Report from "@/app/Reports/Mfg_Ins_Report/Mfg_Ins_Report";
import DispatchInsLogs from "@/component/InstructionLogs/DispatchInsLogs";
import TextArea from "@/component/TextArea/TextArea";
import Dispatch__Instruction from "@/component/Dispatch__Instruction/Dispatch__Instruction";
import Buttons from "@/component/Icons/Icons";

function DispatchInstruction({ record }) {
  const [document, setDocument] = useState({ File: "" });
  const [documentView, setDocumentView] = useState({ list: [], permissions: [0, 0, 0, 1] });
  const [formData, setFormData] = useState({
    sendOnApproval: "",
    goldRate: "",
    logistics: "",
    confirmation: "",
    finalQc: "",
    documentFile: "",
    dispatchInstruction: "",
  });
  const [logs, setLogs] = useState([]);
  const [instructions, setInstructions] = useState({});
  const { showMessage, user, loading, setLoading, permissonArr } = useContext(Context);
  const printRef = useRef(null);
  const handleLabelPrint = useReactToPrint({ content: () => printRef.current });

  async function getInstructions() {
    try {
      const data = await axios_.post("client/getDispatchInst", { clientId: record._id });
      const modifiedData = data?.data?.data[0];
      // delete modifiedData?._id;
      if (modifiedData) {
        setDocumentView((prev) => ({ permissions: [0, 0, 0, permissonArr[3] || 0], list: modifiedData?.documentFile || [] }));
        setInstructions(modifiedData);
      } else {
        setInstructions({});
        setDocumentView({ list: [], permissions: [0, 0, 0, 1] });
      }
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getInstructions();
    getLogs();
  }, [record]);
  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit() {
    try {
      setLoading(true);
      //make api call to save the data
      if (!record) return showMessage("Please select a client before uploading a document", false);

      let data = { ...instructions };
      delete data?._id;
      data.documentFile = documentView?.list;

      data.clientId = record._id;

      const res = await axios_.post("client/createDispatchInstruction", { data, userId: user?._id, recordId: record?._id, user: user?.name });
      if (res.status === 200) {
        await getInstructions();
        await getLogs();
        showMessage("Data submitted Successfully", true);
      }
    } catch (e) {
      console.log("Error while submitting Instructions", e);
    } finally {
      setLoading(false);
    }
  }
  async function getLogs() {
    try {
      const response = await axios_.post("client/getDisaptchLogs", { clientId: record?._id });
      setLogs(response?.data?.data);
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDelete(recordId, collection, action) {
    try {
      const response = await axios_.post("client/deleteInstrucion", { recordId, collection, action });
      if (response.status === 200) {
        showMessage("Log deleted successfully", true);
        await getLogs();
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleDocDelete(rec) {
    try {
      const response = await axios_.post("client/deleteDoc", { record: rec, id: instructions?._id, index: 2 });
      if (response?.status === 200) {
        showMessage("Deleted Successfully ", true);
        await getInstructions();
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div>
      <Buttons onPrint={handleLabelPrint} onSubmit={handleSubmit} />
      <Dispatch__Instruction instructions={instructions} setInstructions={setInstructions} setDocumentView={setDocumentView} />
      <DataTable data={documentView} showOptions={true} itemsPerPage={20} onRefresh={getInstructions} handleDelete={handleDocDelete} />
      <Mfg_Ins_Report data={instructions} ref={printRef} document={documentView} record={record} title="Dispatch Instruction" />
      <DispatchInsLogs logs={logs} handleDelete={handleDelete} />
    </div>
  );
}

export default DispatchInstruction;
