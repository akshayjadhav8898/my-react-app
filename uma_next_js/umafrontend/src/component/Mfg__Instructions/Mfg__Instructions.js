import React from "react";
import InputRow from "../InputRow/InputRow";
import Select from "../Select/Select";
import Input from "../Input/Input";
import { uploadFile } from "@/util";

function Mfg__Instructions({ instruction, setInstructions, setDocumentView }) {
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
    setInstructions((prev) => ({ ...prev, [name]: value }));
  }
  return (
    <div>
      <InputRow col={3}>
        <Select title="Packing List Format" name="pckgListFormat" value={instruction?.pckgListFormat || ""} onChange={handleChange} />
        <Input title="Seprate Image Requirements" name="sep_Image_Req" value={instruction?.sep_Image_Req || ""} onChange={handleChange} />
        <Input title="Mode of Sharing" name="mod_Of_Sharing" value={instruction?.mod_Of_Sharing || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={3}>
        <Input title="Instructions" name="instruction" value={instruction?.instruction || ""} onChange={handleChange} />
        <Input title="Remark " name="remark" value={instruction?.remark || ""} onChange={handleChange} />
        <span style={{ marginTop: "3px" }}>
          <input type="file" onChange={handleChange} />
        </span>
      </InputRow>
    </div>
  );
}

export default Mfg__Instructions;
