import InputRow from "@/component/InputRow/InputRow";
import styles from "./../style.module.css";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import DataTable from "@/component/DataTable/DataTable";
import { useContext, useEffect, useState } from "react";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import { hasPermission, uploadFile } from "@/util";
import DeleteModal from "@/component/DeleteModal/DeleteModal";

function ClientDocumentLibrary({ record }) {
  const { showMessage, permissonArr } = useContext(Context);
  const per = permissonArr.length > 0 ? permissonArr : [2, 2, 2, 2, 2];

  const [document, setDocument] = useState({ documentName: "", File: "" });
  const [documents, setDocuments] = useState({ list: [], permissions: per });
  const [showDelete, setShowDelete] = useState(false);
  useEffect(() => {
    getDocuments();
  }, [record]);
  let colRecord;
  let index;
  const [deleteIndex, setDeleteIndex] = useState(undefined);

  async function getDocuments() {
    try {
      if (!record) {
        const per = permissonArr.length > 0 ? permissonArr : [2, 2, 2, 2, 2];
        // per[2] = 0;
        // setDocuments({ list: [], permissions: [0, 1, 1, 1] });
        setDocuments({ list: [], permissions: per });
        return;
      }
      let res = await axios_.post("client/getClientDocuments", { clientId: record?._id });
      if (res.status === 200) {
        setDocuments((prev) => {
          let obj = { ...prev };
          obj.list = res.data.data;
          return obj;
        });
      }
      if (!res.data.data.length > 0) {
        const per = permissonArr.length > 0 ? permissonArr : [2, 2, 2, 2, 2];
        // per[2] = 0;
        // setDocuments({ list: [], permissions: [0, 1, 2, 1] });
        setDocuments({ list: [], permissions: per });
      }
    } catch (e) {
      console.trace(e);
    }
  }
  async function uploadDocument() {
    try {
      if (!record) return showMessage("Please select a client before uploading a document", false);
      let fileName = await uploadFile(document.File);
      if (!fileName) {
        return showMessage("Failed to upload document, Please try again", false);
      }
      let res = await axios_.post("/client/creatClientDocument", {
        clientId: record?._id,
        documentName: document.documentName,
        documentFile: fileName,
      });
      if (res.status === 200) {
        setDocuments((prev) => {
          let obj = { ...prev };
          obj.list = [{ documentName: document.documentName, documentFile: fileName }, ...obj.list];
          return obj;
        });
        showMessage("Success", true);
      }
    } catch (e) {
      console.log(e);
    }
  }

  // const [documents, setDocuments] = useState({ list: [], permissions: [0, 1, 1, 1] });
  //

  async function deleteRecord() {
    const { col, index } = arguments[0];

    try {
      const documentName = col.documentFile;
      const documentId = col._id;

      const deleteResponse = await axios_.post("/client/deletClientDoc", { documentId, documentName });
      if (deleteResponse.status === 200) {
        setDocuments((prev) => {
          const obj = { ...prev };
          const newList = obj.list.filter((_, ind) => ind != index);
          obj.list = newList;
          return obj;
        });
        showMessage("Document deleted", true);
      }
      setShowDelete(false);
      setDeleteIndex(undefined);
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDelete(col, index) {
    setDeleteIndex({ col, index });
    setShowDelete(true);
  }

  return (
    <div className={styles.customerForm}>
      <DeleteModal handleCancel={setShowDelete} handleDelete={deleteRecord.bind(this, deleteIndex)} visible={showDelete} />
      {hasPermission(permissonArr, "Create_Update") && <Button title={"Upload"} onClick={uploadDocument} />}

      <InputRow col={5}>
        <Input
          value={document.documentName}
          title="Document Name"
          onChange={(e) => {
            setDocument((prev) => {
              return { ...prev, documentName: e.target.value };
            });
          }}
        />

        <span style={{ marginTop: "3px" }}>
          <input
            type="file"
            onChange={(e) => {
              setDocument((prev) => {
                return { ...prev, File: e.target.files[0] };
              });
            }}
          />
        </span>
      </InputRow>
      {documents?.list?.length == 0 || documents.length == 0 ? (
        <p style={{ fontSize: "13px", marginBottom: "2rem" }}>{`No Document found.`}</p>
      ) : (
        <DataTable data={documents} showOptions={true} itemsPerPage={20} onRefresh={getDocuments} handleDelete={handleDelete} handleEdit={(record) => {}} />
      )}
    </div>
  );
}

export default ClientDocumentLibrary;
