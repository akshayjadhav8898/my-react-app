import React, { useContext, useEffect, useRef, useState } from "react";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import { uploadFile } from "@/util";
import DataTable from "@/component/DataTable/DataTable";
import MfgLogs from "@/component/InstructionLogs/MfgLogs";
import { useReactToPrint } from "react-to-print";
import Mfg_Ins_Report from "@/app/Reports/Mfg_Ins_Report/Mfg_Ins_Report";
import Mfg__Instructions from "@/component/Mfg__Instructions/Mfg__Instructions";
import Buttons from "@/component/Icons/Icons";

function MftInstruction({ record }) {
  const [documentView, setDocumentView] = useState({ list: [], permissions: [0, 0, 0, 1] });
  const [logs, setLogs] = useState([]);
  const [instruction, setInstructions] = useState({});
  const { showMessage, user, loading, setLoading, permissonArr } = useContext(Context);

  useEffect(() => {
    getInstructions();
    getLogs();
  }, [record]);

  const printRef = useRef(null);
  const handleLabelPrint = useReactToPrint({ content: () => printRef.current });

  async function getInstructions() {
    try {
      const data = await axios_.post("client/get_MFG_Instructionss", { clientId: record?._id });
      const modifiedData = data?.data?.data[0];
      // delete modifiedData?._id;
      if (modifiedData) {
        setDocumentView((prev) => ({ permissions: [0, 0, 0, permissonArr[3] || 0], list: modifiedData?.documentFile || [] }));
        setInstructions(modifiedData);
      } else {
        setInstructions({});
        setDocumentView({ list: [], permissions: [] });
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleSubmit() {
    try {
      //make api call to save the data
      setLoading(true);
      if (!record) return showMessage("Please select a client before uploading a document", false);
      let data = { ...instruction };
      delete data?._id;
      data.documentFile = documentView?.list;
      data.clientId = record._id;
      const res = await axios_.post("client/createMFG_Instruction", { data, userId: user?._id, recordId: record?._id, user: user?.name });
      if (res.status === 200) {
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
      const response = await axios_.post("client/getMfgLogs", { clientId: record?._id });
      setLogs(response?.data?.data);
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDelete(recordId, collection, action) {
    try {
      const response = await axios_.post("client/deleteInstrucion", { recordId, collection, action });
      if (response?.status === 200) {
        showMessage("Log deleted successfully", true);
        await getLogs();
      }
    } catch (e) {
      console.log(e);
    }
  }
  async function handleDocDelete(rec) {
    try {
      const response = await axios_.post("client/deleteDoc", { record: rec, id: instruction?._id, index: 1 });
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
      <Mfg__Instructions instruction={instruction} setInstructions={setInstructions} setDocumentView={setDocumentView} />
      <DataTable data={documentView} showOptions={true} itemsPerPage={20} onRefresh={getInstructions} handleDelete={handleDocDelete} />
      <MfgLogs logs={logs} handleDelete={handleDelete} />
      <Mfg_Ins_Report ref={printRef} data={instruction} document={documentView} record={record} title="Manufacture Instruction" />
    </div>
  );
}

export default MftInstruction;
