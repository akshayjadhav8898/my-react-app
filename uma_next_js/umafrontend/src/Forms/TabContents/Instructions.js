import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import { Context } from "@/store/store";
import { axios_ } from "@/axios";
import { BsSave } from "react-icons/bs";

const Instructions = ({ record }) => {
  const [formData, setFormData] = useState({
    baggingApproval: "",
    certification: "",
    qcLevel: "",
    HUID: "",
    sendOnApproval: "",
    goldRate: "",
    billing: "",
    logistics: "",
    confirmation: "",
    dispatchInstruction: "",
  });
  //   console.log("RECord from instruction", record);
  //   console.log("Formd Data", formData);

  const { showMessage, user } = useContext(Context);

  async function getInstructions() {
    try {
      const data = await axios_.post("client/getInstructionss", { clientId: record._id });
      const modifiedData = data?.data?.data[0];
      delete modifiedData?._id;
      setFormData(modifiedData);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    getInstructions();
  }, [record]);
  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit() {
    try {
      //make api call to save the data

      formData.clientId = record._id;

      const res = await axios_.post("client/createInstruction", { formData, userId: user?._id, recordId: record?._id });
      if (res.status === 200) {
        showMessage("Data submitted Successfully", true);
      }
    } catch (e) {
      console.log("Error while submitting Instructions", e);
    }
  }
  return (
    <div>
      {/* Save Icon */}
      <div
        style={{
          alignItems: "center",
          paddingBlock: "10px",
          margin: "0px",
          display: "inline-flex",
          justifyContent: "flex-end",
          width: "95%",
          gap: "5px",
          marginTop: "0.2rem",
          cursor: "pointer",
          color: "#556e9f",
          // color: "var(--gold)",
        }}
        onClick={() => handleSubmit()}
        className={styles.btn}
      >
        <BsSave title="Save" size={16} />
        <p>Save</p>
      </div>
      <div className={styles.container} style={{ display: "flex", flexWrap: "wrap", marginTop: "2rem", width: "50" }}>
        <div className={styles.subContainer}>
          <label> Bagging approval :-</label>
          <div className={styles.lablInp}>
            <input type="radio" id="baggingApproval" name="baggingApproval" checked={formData?.baggingApproval === "yes"} value="yes" onChange={handleChange} />
            <label htmlFor="baggingApproval">Yes</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="baggingApproval" id="baggingApproval1" checked={formData?.baggingApproval === "no"} value="no" onChange={handleChange} />
            <label htmlFor="baggingApproval1">No</label>
          </div>
        </div>
        <div className={styles.subContainer}>
          <label htmlFor="certification">Certification:-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="certification" id="certification" value="lql" checked={formData?.certification === "lql"} onChange={handleChange} />
            <label htmlFor="certification">LQL</label>
          </div>

          <div className={styles.lablInp}>
            <input type="radio" id="certification1" name="certification" value="sql" checked={formData?.certification === "sql"} onChange={handleChange} />
            <label htmlFor="certification1">SQl</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" id="certification2" name="certification" value="shc" checked={formData?.certification === "shc"} onChange={handleChange} />
            <label htmlFor="certification2">SHC</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" id="certification3" name="certification" value="qsi" checked={formData?.certification === "qsi"} onChange={handleChange} />
            <label htmlFor="certification3">QSI</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" id="certification4" name="certification" value="idt" checked={formData?.certification === "idt"} onChange={handleChange} />
            <label htmlFor="certification4">IDT</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" id="certification5" name="certification" value="nonCost" checked={formData?.certification === "nonCost"} onChange={handleChange} />
            <label htmlFor="certification5"> Non-Cost</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="HUID">HUID :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="HUID" id="HUID" value="yes" checked={formData?.HUID === "yes"} onChange={handleChange} />
            <label htmlFor="HUID">Yes</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="HUID" id="HUID1" value="no" checked={formData?.HUID === "no"} onChange={handleChange} />
            <label htmlFor="HUID1">No</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="qcLevel">QC Level :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="qcLevel" id="qcLevel" value="corporate" checked={formData?.qcLevel === "corporate"} onChange={handleChange} />
            <label htmlFor="qcLevel">Corporate</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="qcLevel" id="qcLevel1" value="A" checked={formData?.qcLevel === "A"} onChange={handleChange} />
            <label htmlFor="qcLevel1">A</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="qcLevel" id="qcLevel2" value="B" checked={formData?.qcLevel === "B"} onChange={handleChange} />
            <label htmlFor="qcLevel2">B</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="qcLevel" id="qcLevel3" value="C" checked={formData?.qcLevel === "C"} onChange={handleChange} />
            <label htmlFor="qcLevel3">C</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="sendOnApproval">Send on approval(Before Billing) :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="sendOnApproval" id="sendOnApproval" value="yes" checked={formData?.sendOnApproval === "yes"} onChange={handleChange} />
            <label htmlFor="sendOnApproval">Yes</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="sendOnApproval" id="sendOnApproval" value="no" checked={formData?.sendOnApproval === "no"} onChange={handleChange} />
            <label htmlFor="sendOnApproval1">No</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="goldRate">Gold Rate Cut :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="goldRate" id="goldRate" value="yes" checked={formData?.goldRate === "yes"} onChange={handleChange} />
            <label htmlFor="goldRate">Yes</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="goldRate" id="goldRate1" value="no" checked={formData?.goldRate === "no"} onChange={handleChange} />
            <label htmlFor="goldRate1">No</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="billing">Billing in :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="billing" value="kaccha" checked={formData?.billing === "kaccha"} id="billing" onChange={handleChange} />
            <label htmlFor="billing">Kaccha</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="billing" id="billing1" value="pakka" checked={formData?.billing === "pakka"} onChange={handleChange} />
            <label htmlFor="billing1">Pakka</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="logistics">Logistics :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="logistics" value="bvl" id="logistics" checked={formData?.logistics === "bvl"} onChange={handleChange} />
            <label htmlFor="logistics">Bvl</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="logistics" id="logistics1" value="sequel" checked={formData?.logistics === "sequel"} onChange={handleChange} />
            <label htmlFor="logistics1">Sequel</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="logistics" id="logistics2" value="angadiya" checked={formData?.logistics === "angadiya"} onChange={handleChange} />
            <label htmlFor="logistics2">Angadiya</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="logistics" id="logistics3" value="hand delivery" checked={formData?.logistics === "hand delivery"} onChange={handleChange} />
            <label htmlFor="logistics3">Hand delivery</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="confirmation">Confirmation from client before dispatch :-</label>
          <div className={styles.lablInp}>
            <input type="radio" name="confirmation" id="confirmation" value="yes" checked={formData?.confirmation === "yes"} onChange={handleChange} />
            <label htmlFor="confirmation">Yes</label>
          </div>
          <div className={styles.lablInp}>
            <input type="radio" name="confirmation" id="confirmation1" value="no" checked={formData?.confirmation === "no"} onChange={handleChange} />
            <label htmlFor="confirmation1">No</label>
          </div>
        </div>

        <div className={styles.subContainer}>
          <label htmlFor="dispatchInstruction">Dispatch Instructions :-</label>
          <input type="text" name="dispatchInstruction" id="dispatchInstruction" placeholder="Instruction..." value={formData?.dispatchInstruction} onChange={handleChange} />
        </div>
      </div>
    </div>
  );
};

export default Instructions;
