import React, { useContext, useEffect, useRef, useState } from "react";
import { MdAdd, MdDelete } from "react-icons/md";
import Select from "../Select/Select";
import Button from "../Button/Button";
import InputRow from "../InputRow/InputRow";
import { axios_ } from "@/axios";
import { Context } from "@/store/store";
import Modal from "../Modal/Modal";
import Input from "../Input/Input";
import VendorMouLogs from "../VendorMouLogs/VendorMouLogs";
import styles from "./style.module.css";
import { BsPrinter, BsSave } from "react-icons/bs";
import { useReactToPrint } from "react-to-print";
import "./printStyle.css";
import PrintHeader from "../PrintHeader/PrintHeader";
import VendorMouPrintView from "../VendorMouPrintView/VendorMouPrintView";
import { hasBtnAccess, hasPermission } from "@/util";

// Replace with your own <Select> implementation or a proper dropdown

function VendorMouCom({ record }) {
  const [mouData, setMouData] = useState([]);
  const [allTerms, setAllTerms] = useState([]);
  const [showTermModal, setShowTermModal] = useState(false);
  const [term, setTerm] = useState("");
  const [logs, setLogs] = useState([]);
  const [mouRecord, setMouRecord] = useState({});

  const { showMessage, user, vendorPermissions } = useContext(Context);

  const printRef = useRef(null);

  useEffect(() => {
    getVendorMou();
  }, [record]);
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    // onAfterPrint: handleAfterPrint,
    documentTitle: `${record?.vendorName}Vendor_Mou`,
  });
  // use a fresh object each time
  async function getVendorMou() {
    try {
      const res = await axios_.post("vendor/getVendorMou", { vendorId: record?._id });
      console.log("REs", res);
      if (res.status === 200 && res.data.data) {
        const { terms, mouData, logs } = res?.data?.data;
        setMouRecord(res.data.data);

        mouData?.length > 0 ? setMouData(mouData) : setMouData([{ product: "", unit: "", rate: "" }]);
        terms?.length > 0 ? setAllTerms(terms) : setAllTerms([]);
        logs?.length > 0 ? setLogs(logs) : setLogs([]);
      } else {
        setMouData([{ product: "", unit: "", rate: "" }]);
        setAllTerms([]);
        setLogs([]);
      }
    } catch (e) {
      setLogs([]);
      setMouData([{ product: "", unit: "", rate: "" }]);
      setAllTerms([]);
      console.log(e);
    }
  }

  function handleAddVendor() {
    setMouData((prev) => [...prev, { product: "", unit: "", rate: "" }]);
  }

  function handleVendorChange(index, e) {
    const { name, value } = e.target;
    setMouData((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [name]: value,
      };
      return updated;
    });
  }

  function handleDelete(index, mou) {
    setMouData((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmitMou() {
    try {
      const obj = { terms: allTerms, mouData };
      const res = await axios_.post("vendor/createVendorMou", { data: obj, vendorId: record?._id, userId: user?._id });
      if (res.status === 200) {
        showMessage("Data saved successfully", true);
        getVendorMou();
      }
    } catch (e) {
      console.log(e);
    }
  }

  function handleTermDelete(index) {
    setAllTerms(allTerms.filter((term, ind) => ind !== index));
  }
  return (
    <div style={{ marginTop: "1rem", width: "100%" }}>
      <Modal visible={showTermModal} title="Add Terms" onClose={() => setShowTermModal(false)}>
        <InputRow col={1}>
          <Input title="Term" name="term" value={term} onChange={(e) => setTerm(e.target.value)} />
        </InputRow>
        <InputRow col={10} align="end">
          <Button
            title="submit"
            onClick={() => {
              setShowTermModal(false);
              setAllTerms((prev) => [...prev, term]);
              setTerm("");
            }}
          />
        </InputRow>
      </Modal>

      <div>
        <div className={styles.saveBtnContainer}>
          {hasBtnAccess("print", user?.btnPermissions) && <BsPrinter title="Print" size={20} onClick={() => handlePrint()} />}
          {hasPermission(vendorPermissions, "Create_Update") && <BsSave title="Save" onClick={handleSubmitMou} size={18} />}
        </div>
        <PrintHeader record={{ companyName: record?.vendorName, createdAt: new Date(Date.now()) }} />
        <div className={styles.mouTableContainer}>
          <span className={styles.addBtn} onClick={handleAddVendor}>
            Add <MdAdd />
          </span>
          <table className={styles.moutbl} border="1" cellPadding="6">
            <thead>
              <tr>
                <th className={styles.actions}>Action</th>
                <th>Product</th>
                <th>Unit</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {mouData?.map((mou, index) => (
                <tr key={index}>
                  <td className={styles.actions}>
                    <MdDelete style={{ cursor: "pointer" }} onClick={() => handleDelete(index, mou)} />
                  </td>
                  <td>
                    <input type="text" name="product" value={mou?.product} onChange={(e) => handleVendorChange(index, e)} />
                  </td>
                  <td>
                    <Select name="unit" value={mou?.unit} showTitle={false} onChange={(e) => handleVendorChange(index, e)} />
                  </td>
                  <td>
                    <input type="number" name="rate" value={mou?.rate} onChange={(e) => handleVendorChange(index, e)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <span className={styles.termAddBtn} onClick={() => setShowTermModal(true)}>
            Add <MdAdd />
          </span>
          <div style={{ marginTop: "0.5rem" }}>
            <span style={{ fontWeight: "bold" }}>Terms:</span>
            <div className={styles.termsContaier} style={{ marginLeft: "2rem", marginTop: "0.5rem" }}>
              {allTerms?.length ? (
                allTerms?.map((term, index) => {
                  return (
                    <p className={styles.terms}>
                      {index + 1} {term}{" "}
                      <span className={styles.deleteBtn}>
                        <MdDelete style={{ cursor: "pointer" }} onClick={() => handleTermDelete(index)} />
                      </span>
                    </p>
                  );
                })
              ) : (
                <p style={{ marginBottom: "2rem" }}>No terms... </p>
              )}
            </div>
          </div>
        </div>
        {/* LOGS */}
        <div className={styles.logContainer}>
          <VendorMouLogs logs={logs} />
        </div>
      </div>
      <div ref={printRef} className={styles.printMou}>
        <VendorMouPrintView record={record} mouData={mouData} terms={allTerms} />
      </div>
    </div>
  );
}

export default VendorMouCom;
