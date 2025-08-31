import React, { useState } from "react";
import Select from "../Select/Select";
import SelecteOption from "../SelecteOption/SelecteOption";
import CheckBox from "../CheckBox/CheckBox";
import InputRow from "../InputRow/InputRow";
import Input from "../Input/Input";
import { uploadFile } from "@/util";

function NewOrderInstruction({ instructions, setInstrunctions, setDocumentView }) {
  async function handleChange(e) {
    const { name, value, files } = e.target;
    if (files) {
      const file = await uploadFile(files[0]);
      setDocumentView((prev) => {
        let obj = { ...prev };
        obj.list = [...obj.list, { documentName: files[0]?.name, documentFile: file }];
        return obj;
      });
      return;
    }
    setInstrunctions((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div>
      <InputRow col={4}>
        <Select title="Gold KT" name="goldKt" value={instructions?.goldKt || ""} onChange={handleChange} />
        <Select title="Certification" name="certification" value={instructions?.certification || ""} onChange={handleChange} />
        <Input title="Qc Instructions" name="qcInstructions" value={instructions?.qcInstructions || ""} onChange={handleChange} />
        <Select title="Specific Gold Tone" name="specificGoldTone" value={instructions?.specificGoldTone || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input title="Any Specific Production Instructions" name="specificIns" value={instructions?.specificIns || ""} onChange={handleChange} />
        <Input name="huidText" title="HUID" value={instructions?.huidText} onChange={handleChange} style={{ marginTop: "4rem" }} />
        <Select title="Qc Level" name="qcLevel" value={instructions?.qcLevel || ""} onChange={handleChange} />
        <Input title="Stamping Instruction" name="stampingIns" value={instructions?.stampingIns || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input title="Tolerance" name="tolerance" value={instructions?.tolerance || ""} onChange={handleChange} />
        <Input title="ColorStone Instructions" name="cInstructions" value={instructions?.cInstructions || ""} onChange={handleChange} />
        <Input title="Size Instructions" name="sInstructions" value={instructions?.sInstructions || ""} onChange={handleChange} />
        <Input title="Remark" name="remark" value={instructions?.remark || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input title="Diamond Instructions" name="diamondIns" value={instructions?.diamondIns || ""} onChange={handleChange} />
        <CheckBox title="Co-Branding" options={["Yes", "No"]} name="coBranding" onChange={handleChange} value={instructions?.coBranding || ""} />
        <CheckBox title="HUID" options={["Yes", "No"]} name="huid" value={instructions?.huid || ""} onChange={handleChange} />
        <span style={{ marginTop: "3px" }}>
          <input type="file" onChange={handleChange} />
        </span>
      </InputRow>

      <InputRow></InputRow>
    </div>
  );
}

export default NewOrderInstruction;
