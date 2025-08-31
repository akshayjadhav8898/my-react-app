import React, { useContext, useEffect, useRef, useState } from "react";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import DataTable from "@/component/DataTable/DataTable";
import InstructionLogs from "@/component/InstructionLogs/InstructionLogs";
import Mfg_Ins_Report from "@/app/Reports/Mfg_Ins_Report/Mfg_Ins_Report";
import { useReactToPrint } from "react-to-print";
import NewOrderInstruction from "@/component/NewOrderInstruction/NewOrderInstruction";
import Buttons from "@/component/Icons/Icons";

function Order_QuatationInst({ record }) {
  const [documentView, setDocumentView] = useState({ list: [], permissions: [0, 0, 0, 1] });
  const [instructions, setInstrunctions] = useState({});
  const [logs, setLogs] = useState([]);
  const printRef = useRef(null);
  const handleLabelPrint = useReactToPrint({ content: () => printRef.current });
  const { showMessage, user, setLoading, permissonArr } = useContext(Context);

  useEffect(() => {
    getInstructions();
    getLogs();
  }, [record]);

  async function getInstructions() {
    try {
      const data = await axios_.post("client/getClientQuotaSchema", { clientId: record?._id });
      const modifiedData = data?.data?.data[0];
      // delete modifiedData?._id;
      if (modifiedData) {
        setInstrunctions(modifiedData);
        setDocumentView((prev) => ({ permissions: [0, 0, 0, permissonArr[3] || 0], list: modifiedData?.documentFile || [] }));
      } else {
        setInstrunctions({});
        setDocumentView({ list: [], permissions: [0, 0, 0, 1] });
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleSubmit() {
    try {
      setLoading(true);
      if (!record) return showMessage("Please select a client before uploading a document", false);
      let data = { ...instructions };
      delete data?._id;
      data.documentFile = documentView?.list;
      data.clientId = record._id;
      const res = await axios_.post("client/createClientQuotaIns", { data, userId: user?.name, recordId: record?._id });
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
      const response = await axios_.post("client/getOrderLogs", { clientId: record?._id });
      setLogs(response?.data?.data);
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDelete(recordId, action) {
    try {
      const response = await axios_.post("client/deleteInstrucion", { id: instructions?._id, recordId, collection: "Order_Q_Instr", action });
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
      console.log("instructions", instructions);
      console.log("rec", rec);
      const response = await axios_.post("client/deleteDoc", { record: rec, id: instructions?._id, index: 0 });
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
      <Buttons onSubmit={handleSubmit} onPrint={handleLabelPrint} />
      <NewOrderInstruction instructions={instructions} setInstrunctions={setInstrunctions} setDocumentView={setDocumentView} />
      <DataTable data={documentView} showOptions={true} itemsPerPage={20} onRefresh={getInstructions} handleDelete={handleDocDelete} />
      <InstructionLogs logs={logs} handleDelete={handleDelete} />
      <Mfg_Ins_Report ref={printRef} data={instructions} document={documentView} record={record} title="Order/Quotation Instruction" />
    </div>
  );
}

export default Order_QuatationInst;
