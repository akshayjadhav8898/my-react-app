import { formToJSON } from "axios";
import React, { useContext, useEffect, useState } from "react";
import styles from "./style.module.css";
import { axios_ } from "@/axios";
import Modal from "@/component/Modal/Modal";
import Input from "@/component/Input/Input";
import Button from "@/component/Button/Button";
import InputRow from "@/component/InputRow/InputRow";
import { IoClose } from "react-icons/io5";
import { Context } from "@/store/store";

function ColourStone({ colourStoneRate, handleColurStone, record, mouRef, isPrintEnabled }) {
  const [colourStone, setcolourStone] = useState([
    { title: "SYNTHETIC COLORSTONES (ALL COLORS)", name: "syntheticColorStone" },
    { title: "SYNTHETIC BEADS & MALA", name: "syntheticBeadsL" },
    { title: "CERAMIC STONES", name: "ceramicStone" },
    { title: "CUSTOM CUT", name: "customCut" },
    { title: "SEMI PRECIOUS STONES", name: "semiPreciousStone" },
    { title: "LAB GROWN (NANO) (ALL COLORS)", name: "labGrown" },
    { title: "INLAY", name: "inlay" },
    { title: "NAVRATAN", name: "navratan" },
  ]);
  const [formData, setFormData] = useState("");
  const [colourStoneRecord, setColourStoneRecord] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const { showMessage } = useContext(Context);

  useEffect(() => {
    getColourStone();
  }, [record?._id]);
  async function handleAddColourSttone() {
    if (formData === "") {
      return;
    }
    setShowModal(false);
    const obj = [...colourStone, { title: formData, name: formatString(formData) }];
    const res = await axios_.post("client/addColourStone", { fields: obj, id: record?._id });
    if (res.status === 200) {
      setcolourStone((prev) => [...obj]);
      setFormData("");
    }
  }

  function formatString(input) {
    return input.replace(/\s+/g, "_");
  }
  async function getColourStone() {
    try {
      const res = await axios_.post("client/getColourStone", { id: record._id });
      if (res.status === 200 && res?.data?.data?.fields?.length > 0) {
        setcolourStone(res?.data?.data?.fields);
        setColourStoneRecord(res?.data?.data);
      } else {
        setcolourStone([
          { title: "SYNTHETIC COLORSTONES (ALL COLORS)", name: "syntheticColorStone" },
          { title: "SYNTHETIC BEADS & MALA", name: "syntheticBeadsL" },
          { title: "CERAMIC STONES", name: "ceramicStone" },
          { title: "CUSTOM CUT", name: "customCut" },
          { title: "SEMI PRECIOUS STONES", name: "semiPreciousStone" },
          { title: "LAB GROWN (NANO) (ALL COLORS)", name: "labGrown" },
          { title: "INLAY", name: "inlay" },
          { title: "NAVRATAN", name: "navratan" },
        ]);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleColoustoneDelete(colorStoneRecord) {
    try {
      const res = await axios_.post("client/deleteColourstone", { id: colourStoneRecord?._id, record: colorStoneRecord });
      if (res.status === 200) {
        console.log("res?.data?.data?.fields", res?.data?.data?.fields);
        setcolourStone(res?.data?.data?.fields);
        showMessage("ColourStone Rate deleted successfully", true);
      }
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      <Modal visible={showModal} onClose={() => setShowModal(false)} style={{ width: "100%" }}>
        <InputRow col={2}>
          <Input type="text" onChange={(e) => setFormData(e.target.value)} value={formData} title="Field Name" />
          <Button title="Add" onClick={handleAddColourSttone} />
        </InputRow>
      </Modal>
      <table style={{ fontSize: "10px", width: "40%" }} className={styles.diamondTbl}>
        <thead style={{ zIndex: 100000 }}>
          <tr key={"mou_t1_h1"} style={{ position: "sticky", top: "-1px" }} className={styles.trr}>
            <th colSpan={1} className={styles.colourHeading}>
              <span> COLOURSTONE RATES</span>
            </th>
            <th onClick={() => setShowModal(true)} className={styles.addBtn}>
              Add +
            </th>
          </tr>
          <tr key={"mou_t1_h2"} style={{ position: "sticky", top: "30px" }}>
            <th>QUALITY</th>
            <th>RATE RANGE</th>
          </tr>
        </thead>
        <tbody>
          {colourStone?.map((ele, rIndex) => {
            let { name, title } = ele;
            return (
              <tr key={rIndex} className={styles.rowss}>
                <td>{title}</td>
                <td>
                  <span style={{ width: "100%", padding: "5px" }} className={styles.tblSpan}>
                    <input
                      type="text"
                      value={colourStoneRate?.[name] || ""}
                      name={name}
                      style={{ width: "80%", margin: "0px", border: "none", borderRadius: "0px", textAlign: "right" }}
                      onChange={(e) => {
                        handleColurStone(name, e.target.value);
                      }}
                    />
                  </span>
                </td>
                <p style={{ cursor: "pointer" }} className={styles.delete} onClick={() => handleColoustoneDelete(ele)}>
                  <IoClose size={20} color="red" />
                </p>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default ColourStone;
