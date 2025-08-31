"use client";
import { axios_ } from "@/axios";

import React, { useEffect, useState } from "react";

import styles from "./style.module.css";
import DiamondTablee from "../DiamondTablee/DiamondTablee";
import InputRow from "../InputRow/InputRow";
import Select from "../Select/Select";
import Buttons from "../Icons/Icons";

function QualityReport() {
  const [diamondQuality, setDiamondQuality] = useState("IJ_SI");
  const [tableData, setTableData] = useState([]);
  const [client, setClient] = useState();

  useEffect(() => {
    getMou();
  }, [diamondQuality]);

  //
  function extractFilteredData(data = []) {
    let filterData = data?.filter((rec) => {
      let newobj = Object?.fromEntries(
        Object?.entries(rec)?.filter(([key, val]) => {
          return key?.includes(diamondQuality) || key.includes("clientId");
        })
      );
      let dataWith_Selected_D_Quality = Object.keys(newobj).filter((key, ind) => {
        return key.includes(diamondQuality);
      });
      if (dataWith_Selected_D_Quality?.length > 0) {
        return newobj;
      } else {
        return false;
      }
    });
    setTableData(filterData || []);
    // console.log("Filter DATA ---->", filterData);
  }

  async function getMou() {
    try {
      const res = await axios_.post("client/getAllMou");
      if (res.status === 200) {
        extractFilteredData(res?.data?.data);
      }
    } catch (e) {
      console.log(e);
    }
  }
  function handleDiamondChange(e) {
    const { value } = e.target;
    setDiamondQuality(value.replace("/", "_").trim());
  }
  function handleClientChange(e) {}
  console.log("tableDAta", tableData);

  return (
    <div className={styles.container}>
      <InputRow col={7}>
        <Select title="Diamond Quality" name="diamondquality" onChange={handleDiamondChange} value={diamondQuality} />
        <p>Download</p>
        {/* <Select title="Select Client" api="client/clients" value={client || ""} onChange={handleClientChange} /> */}
      </InputRow>
      <DiamondTablee tableData={tableData} diamondQuality={diamondQuality} />
    </div>
  );
}

export default QualityReport;
