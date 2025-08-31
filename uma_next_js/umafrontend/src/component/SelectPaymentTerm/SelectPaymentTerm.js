import React, { useContext, useState } from "react";
import Select from "../Select/Select";
import styles from "./style.module.css";
import Form from "../Form/Form";
import InputRow from "../InputRow/InputRow";
import Button from "../Button/Button";
import axios from "axios";
import { axios_ } from "@/axios";
import * as XLSX from "xlsx";
import { Context } from "@/store/store";

function SelectPaymentTerm({ setShowPaymentTerm }) {
  const [paymentTermOptions, setPaymentTermOption] = useState({});
  const [paymentTerm, setPaymentTerm] = useState("goldPaymentTerms");
  const { showMessage } = useContext(Context);

  async function handleChange(e) {
    const { name, value, data } = e.target;
    setPaymentTermOption({ name, value: value });

    console.log("E", e.target.value);
  }
  async function handleSelectChange(e) {
    setPaymentTerm(e.target.value);
  }
  let opt = [
    { text: "Gold And labour", value: "goldPaymentTerms" },
    { text: "Diamond", value: "diamondPaymentTerms" },
  ];

  async function handleSubmit() {
    try {
      const res = await axios_.post("client/getPaymentTerm", { paymentTerm, paymentTermOptions });
      let csvPaymentTerm;
      if (res.status === 200) {
        csvPaymentTerm = res.data.data.map((record) => {
          const { clientId, diamondPaymentTerms, goldPaymentTerms } = record;
          return { Company_Name: clientId?.companyName, companyType: clientId?.companyType, DiamondPaymetTerm: diamondPaymentTerms, GoldPaymentTerm: goldPaymentTerms };
        });
        if (csvPaymentTerm?.length > 0) {
          const ws = XLSX.utils.json_to_sheet(csvPaymentTerm); // Convert form data to a worksheet
          const wb = XLSX.utils.book_new(); // Create a new workbook
          XLSX.utils.book_append_sheet(wb, ws, "Sheet1"); // Append the worksheet to the workbook
          // // Generate buffer and save as Excel file.
          XLSX.writeFile(wb, "Payment_Term_clients.xlsx");
        } else {
          showMessage("Noting to download for the given filter. Try different", false);
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setShowPaymentTerm(false);
    }
  }
  return (
    <div className={styles.container}>
      <InputRow col={1}>
        <Select options={opt} title="Select" onChange={handleSelectChange} value={paymentTerm} selectName={true} />
        <Select onChange={handleChange} value={paymentTermOptions?.value || ""} title="Select payment Term" name="paymentTerms" />
      </InputRow>
      <InputRow>
        <Button onClick={handleSubmit} title="Submit" />
      </InputRow>
    </div>
  );
}

export default SelectPaymentTerm;
