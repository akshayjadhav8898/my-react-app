import React from "react";
import CheckBox from "../CheckBox/CheckBox";
import InputRow from "../InputRow/InputRow";
import Select from "../Select/Select";
import Input from "../Input/Input";
import { uploadFile } from "@/util";

function Dispatch__Instruction({ instructions, setInstructions, setDocumentView }) {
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
      <InputRow col={4}>
        <CheckBox title="Send For Approval (Before Billing)" name="send_for_Approval" value={instructions?.send_for_Approval || ""} options={["Yes", "No"]} onChange={handleChange} />
        <CheckBox title="Gold Rate Cut" name="gold_rate_cut" value={instructions?.gold_rate_cut || ""} options={["Yes", "No"]} onChange={handleChange} />
        <CheckBox title="Packing List Approval" name="packing_list_approval" value={instructions?.packing_list_approval || ""} options={["Yes", "No"]} onChange={handleChange} />
        <CheckBox title="Confirmation From Client Before Dispatch" name="client_Confirmation" value={instructions?.client_Confirmation || ""} options={["Yes", "No"]} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Select title="Logistics" name="logistics" value={instructions?.logistics || ""} onChange={handleChange} />
        <Select title="Billing Type" name="billingType" value={instructions?.billingType || ""} onChange={handleChange} />
        <Input title="3rd Party QC" name="third_Party" value={instructions?.third_Party || ""} onChange={handleChange} />
        <Select title="Packing List Format" name="packFormat" value={instructions?.packFormat || ""} onChange={handleChange} />
      </InputRow>
      <InputRow col={4}>
        <Input title="Remark" name="remark" value={instructions?.remark} onChange={handleChange} />
        <span style={{ marginTop: "3px" }}>
          <input type="file" onChange={handleChange} />
        </span>
      </InputRow>
    </div>
  );
}

export default Dispatch__Instruction;
